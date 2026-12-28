import "server-only";
import { Types } from "mongoose";
import { addDays, dayKey, daysBetween, formatDay } from "@/shared/dates";
import { MAX_EXAM_DAYS } from "@/shared/constants";
import { nextReview, planDays, streakLength } from "@/shared/plan";
import type { ExamPlan, Progress, ReviewDeck } from "@/shared/types";
import type { SessionUser } from "../auth/session";
import { ActivityDays, Exams, isId, Lessons, LessonVersions, QuizAttempts, Reviews } from "../db/models";
import { badRequest, notFound } from "../http/errors";
import { findBook, listBooks } from "./books";
import { contentOf, markActive } from "./lessons";

type LastAttempt = { _id: Types.ObjectId; score: number; total: number; answers: { topic: string; correct: boolean }[] };

export async function getProgress(user: SessionUser): Promise<Progress> {
  const today = dayKey(user.timezone);
  const [books, attempts, days, dueToday] = await Promise.all([
    listBooks(user.id),
    QuizAttempts.aggregate<LastAttempt>([
      { $match: { userId: new Types.ObjectId(user.id) } },
      { $sort: { lessonId: 1, createdAt: -1 } },
      { $group: { _id: "$lessonId", score: { $first: "$score" }, total: { $first: "$total" }, answers: { $first: "$answers" } } },
    ]),
    ActivityDays.distinct("day", { userId: user.id }),
    Reviews.countDocuments({ userId: user.id, due: { $lte: today } }),
  ]);
  const byLesson = new Map(attempts.map((a) => [a._id.toString(), a]));
  const active = new Set<string>(days);
  const scores: Progress["scores"] = [];
  const weakTopics: Progress["weakTopics"] = [];
  const started = books.filter((b) => b.status === "active");
  for (const book of started) {
    book.lessons.forEach((lesson, i) => {
      const last = byLesson.get(lesson.id);
      if (!last) return;
      const place = { bookId: book.id, number: i + 1 };
      scores.push({ ...place, bookTitle: book.title, title: lesson.title, percent: Math.round((last.score / last.total) * 100) });
      const topics = new Set(last.answers.filter((a) => !a.correct).map((a) => a.topic));
      topics.forEach((topic) => weakTopics.push({ ...place, topic, lessonTitle: lesson.title }));
    });
  }
  return {
    lessonsDone: started.flatMap((b) => b.lessons).filter((l) => l.status === "finished").length,
    lessonsTotal: started.reduce((sum, b) => sum + b.lessons.length, 0),
    averageScore: scores.length ? Math.round(scores.reduce((sum, s) => sum + s.percent, 0) / scores.length) : null,
    scores,
    weakTopics,
    streak: streakLength(active, today),
    week: Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)).map((key) => ({ day: formatDay(key, { weekday: "short" }), done: active.has(key) })),
    dueToday,
  };
}

export async function getReviewDeck(user: SessionUser): Promise<ReviewDeck> {
  const today = dayKey(user.timezone);
  const [due, later, finished] = await Promise.all([
    Reviews.find({ userId: user.id, due: { $lte: today } }).sort({ due: 1 }).limit(50).lean(),
    Reviews.countDocuments({ userId: user.id, due: { $gt: today } }),
    Lessons.find({ userId: user.id, status: "finished" }).sort({ finishedAt: -1 }).select("title activeVersionId").lean(),
  ]);
  const ids = [...due.map((r) => r.versionId), ...finished.flatMap((l) => l.activeVersionId ?? [])];
  const [versions, titles] = await Promise.all([
    LessonVersions.find({ _id: { $in: ids } }).select("content.quiz content.ideas").lean(),
    Lessons.find({ _id: { $in: due.map((r) => r.lessonId) } }).select("title").lean(),
  ]);
  const byId = new Map(versions.map((v) => [v._id.toString(), contentOf(v)]));
  return {
    later,
    due: due.flatMap((review) => {
      const q = byId.get(review.versionId.toString())?.quiz.find((x) => x.id === review.questionId);
      if (!q) return [];
      const right = q.options[q.correct];
      return [{
        id: review._id.toString(), front: q.question, back: { en: `${right.en}\n${q.reason.en}`, ur: `${right.ur}\n${q.reason.ur}` },
        lessonTitle: titles.find((l) => l._id.equals(review.lessonId))?.title ?? "",
      }];
    }),
    all: finished.flatMap((lesson) =>
      (byId.get(lesson.activeVersionId?.toString() ?? "")?.ideas ?? []).map((idea, i) => ({
        id: `${lesson._id}-${i}`, lessonTitle: lesson.title, front: { en: idea.term, ur: idea.term }, back: idea.meaning,
      })),
    ),
  };
}

export async function answerReview(user: SessionUser, reviewId: string, knew: boolean): Promise<void> {
  const review = isId(reviewId) ? await Reviews.findOne({ _id: reviewId, userId: user.id }).lean() : null;
  if (!review) throw notFound("Question");
  const next = nextReview(review.step, knew, await markActive(user));
  if (next) await Reviews.updateOne({ _id: review._id }, { $set: next });
  else await Reviews.deleteOne({ _id: review._id });
}

export async function getExamPlan(user: SessionUser): Promise<ExamPlan | null> {
  const [exam, books] = await Promise.all([Exams.findOne({ userId: user.id }).lean(), listBooks(user.id)]);
  const book = books.find((b) => b.id === exam?.bookId.toString());
  if (!exam || !book) return null;
  const left = book.lessons.map((l, i) => ({ number: i + 1, title: l.title, status: l.status })).filter((l) => l.status !== "finished");
  return { bookId: book.id, bookTitle: book.title, date: exam.date, ...planDays(dayKey(user.timezone), exam.date, left.map(({ number, title }) => ({ number, title }))) };
}

export async function saveExam(user: SessionUser, bookId: string, date: string): Promise<void> {
  const days = daysBetween(dayKey(user.timezone), date);
  if (days < 1 || days > MAX_EXAM_DAYS) throw badRequest(`Choose a date in the next ${MAX_EXAM_DAYS} days.`);
  const book = await findBook(user.id, bookId);
  await Exams.updateOne({ userId: user.id }, { $set: { bookId: book._id, date } }, { upsert: true });
}

export const deleteExam = (userId: string) => Exams.deleteOne({ userId });
