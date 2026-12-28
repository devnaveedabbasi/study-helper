import "server-only";
import mongoose, { Types } from "mongoose";
import { MAX_LESSONS } from "@/shared/constants";
import type { CreateBookInput, OutlineItemInput } from "@/shared/inputs";
import { outlineSchema, type AiOutline } from "@/shared/lesson-schema";
import type { Book, LessonItem, Range } from "@/shared/types";
import {
  Books, Exams, isId, Lessons, LessonVersions, Messages, Pages, QuizAttempts, Reviews, type BookDoc, type LessonDoc,
} from "../db/models";
import { AppError, conflict, notFound } from "../http/errors";
import { hit, refund } from "../http/rate-limit";
import { askJson } from "../providers/ai";
import { prepareSource, sourceOf, type OutlinePart } from "../sources";
import { outlinePrompt } from "./prompts";

export const toLessonItem = (l: LessonDoc): LessonItem => ({
  id: l._id.toString(), title: l.title, summary: l.summary, status: l.status,
  range: l.range ? { start: l.range.start ?? 0, end: l.range.end ?? 0 } : null,
});

export const toBook = (b: BookDoc, lessons: LessonDoc[]): Book => ({
  id: b._id.toString(), title: b.title, source: b.source, youtubeId: b.youtubeId ?? null, status: b.status, lessons: lessons.map(toLessonItem),
});

/** Every read goes through here, so nobody can open another user's book. */
export async function findBook(userId: string, bookId: string): Promise<BookDoc> {
  const book = isId(bookId) ? await Books.findOne({ _id: bookId, userId }).lean() : null;
  if (!book) throw notFound("Book");
  return book;
}

export const findLessons = (bookId: BookDoc["_id"]) => Lessons.find({ bookId }).sort({ position: 1 }).lean();

export async function listBooks(userId: string): Promise<Book[]> {
  const [books, lessons] = await Promise.all([
    Books.find({ userId }).sort({ createdAt: -1 }).lean(),
    Lessons.find({ userId }).sort({ position: 1 }).lean(),
  ]);
  return books.map((b) => toBook(b, lessons.filter((l) => l.bookId.equals(b._id))));
}

export async function getBook(userId: string, bookId: string): Promise<Book> {
  const book = await findBook(userId, bookId);
  return toBook(book, await findLessons(book._id));
}

type PlannedLesson = AiOutline["lessons"][number];

/** Gives every lesson its pages or seconds, and drops lessons that are not in this part of the source. */
export function placeLessons(lessons: PlannedLesson[], span: OutlinePart["span"]): { title: string; summary: string; range?: Range }[] {
  if (!span) return lessons.map(({ title, summary }) => ({ title, summary }));
  // For a later hour of a video the AI sometimes counts from 0 again.
  const shift = span.first > 1 && lessons.some((l) => l.start < span.first) ? span.first : 0;
  return lessons.flatMap(({ title, summary, ...l }) => {
    const start = Math.max(l.start + shift, span.first);
    const end = Math.min(Math.max(l.end + shift, start), span.last);
    return end - start >= span.least ? [{ title, summary, range: { start, end } }] : [];
  });
}

/** A few parts at the same time, so a long video is quick but does not flood the AI. */
const AT_ONCE = 3;

async function planLessons(userId: string, parts: OutlinePart[], prompt: string) {
  const planned: ReturnType<typeof placeLessons> = [];
  for (let i = 0; i < parts.length; i += AT_ONCE) {
    const answers = await Promise.all(parts.slice(i, i + AT_ONCE).map(async ({ input, rangeHint, span }) => {
      const { data } = await askJson(userId, { purpose: "outline", system: outlinePrompt(rangeHint, prompt), input }, outlineSchema);
      return placeLessons(data.lessons, span);
    }));
    planned.push(...answers.flat());
  }
  if (planned.length === 0) throw new AppError(502, "ai_failed", "The outline could not be made. Try again.");
  return planned.slice(0, MAX_LESSONS);
}

export async function createBook(userId: string, input: CreateBookInput): Promise<string> {
  await hit("books", userId);
  let file: BookDoc["file"];
  try {
    const source = await prepareSource(userId, input);
    file = source.file;
    const lessons = await planLessons(userId, source.parts, input.prompt);
    const _id = new Types.ObjectId();
    // All or nothing, so a half-saved book never shows up.
    await mongoose.connection.transaction(async (session) => {
      await Books.create([{ _id, userId, title: source.title, prompt: input.prompt, source: input.source, file, youtubeId: source.youtubeId }], { session });
      if (source.pages) await Pages.insertMany(source.pages.map((text, i) => ({ bookId: _id, number: i + 1, text })), { session });
      await Lessons.insertMany(
        lessons.map((l, position) => ({ userId, bookId: _id, position, title: l.title.slice(0, 80), summary: l.summary.slice(0, 200), range: l.range })),
        { session },
      );
    });
    return _id.toString();
  } catch (error) {
    await refund("books", userId);
    if (file) await sourceOf(input.source).cleanUp?.(file).catch(() => undefined);
    throw error;
  }
}

/** Saves names and order. New lessons keep the id the screen gave them. Approving opens lesson 1 and locks the outline. */
export async function saveOutline(userId: string, bookId: string, items: OutlineItemInput[], approve: boolean): Promise<void> {
  const book = await findBook(userId, bookId);
  const ids = items.map((i) => i.id);
  if (await Lessons.exists({ _id: { $in: ids }, bookId: { $ne: book._id } })) throw notFound("Lesson");
  await mongoose.connection.transaction(async (session) => {
    // Changing the book inside the transaction stops two saves from mixing.
    const open = await Books.updateOne({ _id: book._id, status: "outline" }, { $set: { status: approve ? "active" : "outline", outlineSavedAt: new Date() } }, { session });
    if (open.matchedCount === 0) throw conflict("This outline is already approved.");
    await Lessons.deleteMany({ bookId: book._id, _id: { $nin: ids } }, { session });
    await Lessons.bulkWrite(
      items.map((item, position) => ({
        updateOne: {
          filter: { _id: new Types.ObjectId(item.id), bookId: book._id },
          update: { $set: { title: item.title, position, status: approve && position === 0 ? "open" : "locked" }, $setOnInsert: { userId: new Types.ObjectId(userId), summary: "", versionCount: 0 } },
          upsert: true,
        },
      })),
      { session },
    );
  });
}

/** MongoDB does not delete related records, so this does. */
export async function deleteBook(userId: string, bookId: string): Promise<void> {
  const book = await findBook(userId, bookId);
  if (book.file) await sourceOf(book.source).cleanUp?.(book.file);
  const lessons = await Lessons.find({ bookId: book._id }).select("_id").lean();
  const byLesson = { lessonId: { $in: lessons.map((l) => l._id) } };
  await mongoose.connection.transaction(async (session) => {
    await LessonVersions.deleteMany(byLesson, { session });
    await QuizAttempts.deleteMany(byLesson, { session });
    await Messages.deleteMany(byLesson, { session });
    await Reviews.deleteMany({ bookId: book._id }, { session });
    await Exams.deleteMany({ bookId: book._id }, { session });
    await Pages.deleteMany({ bookId: book._id }, { session });
    await Lessons.deleteMany({ bookId: book._id }, { session });
    await Books.deleteOne({ _id: book._id }, { session });
  });
}
