import "server-only";
import { Types } from "mongoose";
import { MAX_VERSIONS } from "@/shared/constants";
import { dayKey } from "@/shared/dates";
import type { LessonPatch } from "@/shared/inputs";
import { explainSchema, lessonSchema, type AiLesson, type ExplainFeedback, type LessonContent } from "@/shared/lesson-schema";
import { nextReview } from "@/shared/plan";
import type { Answer, LessonView, Photo } from "@/shared/types";
import type { SessionUser } from "../auth/session";
import { ActivityDays, Lessons, LessonVersions, QuizAttempts, Reviews, type BookDoc, type LessonDoc, type VersionDoc } from "../db/models";
import { AppError, badRequest, conflict, notFound } from "../http/errors";
import { hit, refund } from "../http/rate-limit";
import { askJson } from "../providers/ai";
import { findPhoto } from "../providers/photos";
import { sourceOf } from "../sources";
import { findBook, findLessons, toBook, toLessonItem } from "./books";
import { explainPrompt, lessonPrompt, lessonTask, lessonText } from "./prompts";

/** A lock older than this belongs to a request that died. */
const LOCK_MS = 5 * 60_000;

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
export const contentOf = (version: Pick<VersionDoc, "content">) => version.content as LessonContent;

type Found = { book: BookDoc; lessons: LessonDoc[]; lesson: LessonDoc };

async function findLesson(userId: string, bookId: string, number: string): Promise<Found> {
  const book = await findBook(userId, bookId);
  const lessons = await findLessons(book._id);
  const lesson = lessons[Number(number) - 1];
  if (!lesson) throw notFound("Lesson");
  return { book, lessons, lesson };
}

async function findOpenLesson(userId: string, bookId: string, number: string): Promise<Found> {
  const found = await findLesson(userId, bookId, number);
  if (found.book.status !== "active" || found.lesson.status === "locked") throw conflict("This lesson is locked.");
  return found;
}

/** An open lesson that is already written. */
export async function findWrittenLesson(userId: string, bookId: string, number: string) {
  const found = await findOpenLesson(userId, bookId, number);
  const version = found.lesson.activeVersionId && (await LessonVersions.findById(found.lesson.activeVersionId).lean());
  if (!version) throw conflict("This lesson is not written yet.");
  return { ...found, version: version as VersionDoc, content: contentOf(version) };
}

async function lastAnswers(userId: string, lessonId: LessonDoc["_id"], active: VersionDoc | null): Promise<Answer[] | null> {
  const attempt = await QuizAttempts.findOne({ userId, lessonId }).sort({ createdAt: -1 }).lean();
  if (!attempt) return null;
  // After Regenerate, the last quiz can belong to an older version.
  const version = active?._id.equals(attempt.versionId) ? active : await LessonVersions.findById(attempt.versionId).lean();
  return attempt.answers.flatMap((a) => {
    const q = version && contentOf(version).quiz.find((x) => x.id === a.questionId);
    return q ? [{ topic: q.topic, question: q.question, answer: q.options[q.correct], correct: Boolean(a.correct) }] : [];
  });
}

export async function getLesson(userId: string, bookId: string, number: string): Promise<LessonView> {
  const { book, lessons, lesson } = await findLesson(userId, bookId, number);
  const version = lesson.activeVersionId ? ((await LessonVersions.findById(lesson.activeVersionId).lean()) as VersionDoc | null) : null;
  return {
    book: toBook(book, lessons),
    number: Number(number),
    lesson: {
      ...toLessonItem(lesson), versions: lesson.versionCount, activeVersion: version?.number ?? 0,
      helpful: lesson.helpful ?? null, reported: Boolean(lesson.report),
    },
    content: version && contentOf(version),
    photo: (version?.photo as Photo | undefined) ?? null,
    interest: (version?.interest as LessonView["interest"]) ?? null,
    lastAttempt: lesson.status === "finished" ? await lastAnswers(userId, lesson._id, version) : null,
  };
}

/** Gives questions an id and mixes the options, because AI models often put the right one in the same place. */
export function prepareQuiz(quiz: AiLesson["quiz"], random = Math.random): LessonContent["quiz"] {
  return quiz.map((q) => {
    const order = q.options.map((_, i) => ({ i, sort: random() })).sort((a, b) => a.sort - b.sort).map((x) => x.i);
    return { ...q, id: new Types.ObjectId().toString(), options: order.map((i) => q.options[i]), correct: order.indexOf(q.correct) };
  });
}

/** Another tab or a second click is already writing this lesson. Wait for it instead of paying twice. */
async function waitForOther(lessonId: LessonDoc["_id"], have: number): Promise<void> {
  for (const end = Date.now() + LOCK_MS; Date.now() < end; await wait(1500)) {
    const lesson = await Lessons.findById(lessonId).select("versionCount writingSince").lean();
    if (lesson && lesson.versionCount > have) return;
    if (!lesson?.writingSince) break;
  }
  throw new AppError(502, "ai_failed", "The lesson could not be written. Try again.");
}

export async function generateLesson(user: SessionUser, bookId: string, number: string, have: number): Promise<void> {
  const { book, lessons, lesson } = await findOpenLesson(user.id, bookId, number);
  if (lesson.versionCount > have) return;
  if (lesson.versionCount >= MAX_VERSIONS) throw badRequest(`You can rewrite a lesson ${MAX_VERSIONS - 1} times.`);

  const locked = await Lessons.findOneAndUpdate(
    {
      _id: lesson._id, versionCount: lesson.versionCount,
      $or: [{ writingSince: { $exists: false } }, { writingSince: { $lt: new Date(Date.now() - LOCK_MS) } }],
    },
    { $set: { writingSince: new Date() } },
  ).lean();
  if (!locked) return waitForOther(lesson._id, have);

  let counted = false;
  try {
    await hit("lessons", user.id);
    counted = true;
    const earlier = lesson.activeVersionId ? await LessonVersions.findById(lesson.activeVersionId).lean() : null;
    const others = lessons.filter((l) => l !== lesson).map((l) => l.title);
    const { data, model } = await askJson(
      user.id,
      {
        purpose: "lesson",
        system: lessonPrompt(user.profile, book.prompt),
        input: [...(await sourceOf(book.source).lessonInput(book, lesson)), { type: "text", text: lessonTask(lesson.title, lesson.summary, others, earlier && contentOf(earlier).concept) }],
      },
      lessonSchema,
    );
    const { photoTitle, exampleUsesInterest, quiz, ...content } = data;
    const version = await LessonVersions.create({
      lessonId: lesson._id, number: lesson.versionCount + 1, model, interest: exampleUsesInterest ? user.profile.interests[0] : undefined,
      content: { ...content, quiz: prepareQuiz(quiz) } satisfies LessonContent,
      photo: (await findPhoto(photoTitle)) ?? undefined,
    });
    await Lessons.updateOne({ _id: lesson._id }, { $set: { activeVersionId: version._id, versionCount: version.number }, $unset: { writingSince: 1, helpful: 1 } });
  } catch (error) {
    await Lessons.updateOne({ _id: lesson._id }, { $unset: { writingSince: 1 } });
    if (counted) await refund("lessons", user.id);
    throw error;
  }
}

export async function updateLesson(userId: string, bookId: string, number: string, { version, helpful, report }: LessonPatch): Promise<void> {
  const { lesson } = await findOpenLesson(userId, bookId, number);
  const chosen = version ? await LessonVersions.findOne({ lessonId: lesson._id, number: version }).select("_id").lean() : null;
  if (version && !chosen) throw notFound("Version");
  await Lessons.updateOne(
    { _id: lesson._id },
    { $set: { ...(chosen && { activeVersionId: chosen._id }), ...(helpful !== undefined && { helpful }), ...(report && { report }) } },
  );
}

export async function markActive(user: SessionUser): Promise<string> {
  const day = dayKey(user.timezone);
  await ActivityDays.updateOne({ userId: user.id, day }, {}, { upsert: true });
  return day;
}

/** The server counts the score. Missed questions go to Revise. */
export async function submitQuiz(user: SessionUser, bookId: string, number: string, versionNumber: number, choices: number[]): Promise<void> {
  const { book, lesson } = await findOpenLesson(user.id, bookId, number);
  const version = await LessonVersions.findOne({ lessonId: lesson._id, number: versionNumber }).lean();
  if (!version) throw notFound("Version");
  const { quiz } = contentOf(version);
  if (choices.length !== quiz.length) throw badRequest("Answer every question.");
  const answers = quiz.map((q, i) => ({ questionId: q.id, topic: q.topic, choice: choices[i], correct: choices[i] === q.correct }));

  await QuizAttempts.create({ userId: user.id, lessonId: lesson._id, versionId: version._id, answers, score: answers.filter((a) => a.correct).length, total: quiz.length });
  await Lessons.updateOne({ _id: lesson._id }, { $set: { status: "finished", finishedAt: lesson.finishedAt ?? new Date() } });
  const today = await markActive(user);
  const missed = answers.filter((a) => !a.correct);
  if (missed.length) {
    await Reviews.bulkWrite(missed.map((a) => ({
      updateOne: {
        filter: { userId: new Types.ObjectId(user.id), versionId: version._id, questionId: a.questionId },
        update: { $set: nextReview(0, false, today)!, $setOnInsert: { bookId: book._id, lessonId: lesson._id } },
        upsert: true,
      },
    })));
  }
}

/** Opens the next lesson. Returns its number, or null after the last one. */
export async function openNextLesson(userId: string, bookId: string, number: string): Promise<number | null> {
  const { lessons, lesson } = await findOpenLesson(userId, bookId, number);
  if (lesson.status !== "finished") throw conflict("Finish the quiz first.");
  const next = lessons[Number(number)];
  if (!next) return null;
  await Lessons.updateOne({ _id: next._id, status: "locked" }, { $set: { status: "open" } });
  return Number(number) + 1;
}

export async function checkExplanation(user: SessionUser, bookId: string, number: string, answer: string): Promise<ExplainFeedback> {
  const { lesson, content } = await findWrittenLesson(user.id, bookId, number);
  await hit("chat", user.id);
  try {
    const input = [`<source>${lessonText(lesson.title, content)}</source>`, `<student>${answer.replace(/<\/?student>/gi, "")}</student>`];
    const { data } = await askJson(user.id, { purpose: "explain", system: explainPrompt, input: input.map((text) => ({ type: "text", text })) }, explainSchema);
    return data;
  } catch (error) {
    await refund("chat", user.id);
    throw error;
  }
}
