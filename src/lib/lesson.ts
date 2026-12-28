"use client";

import { useParams } from "next/navigation";
import type { Book, LessonView } from "@/shared/types";
import { getLesson } from "./api-client";
import { useApi } from "./use-api";
import { useRedirect } from "./use-redirect";

export const lessonPath = (bookId: string, number: number) => `/books/${bookId}/lessons/${number}`;

/** The furthest unlocked lesson. */
export const currentLesson = (book: Book) => Math.max(1, book.lessons.filter((l) => l.status !== "locked").length);
export const finishedCount = (book: Book) => book.lessons.filter((l) => l.status === "finished").length;

export const bookPath = (book: Book) =>
  book.status === "outline" ? `/books/${book.id}/outline` : lessonPath(book.id, currentLesson(book));

/** A lesson that is already written. */
export type WrittenView = LessonView & { content: NonNullable<LessonView["content"]> };
export const isWritten = (view: LessonView): view is WrittenView => view.content !== null;

/** Loads the lesson in the URL. Locked or missing lessons send the user back to where they should be. */
export function useLesson(): LessonView | undefined {
  const params = useParams<{ bookId: string; number: string }>();
  const number = Number(params.number);
  const view = useApi(`lesson/${params.bookId}/${number}`, async () => {
    const found = await getLesson(params.bookId, number);
    // A wrong lesson number still tells us which book to go back to.
    return found ?? getLesson(params.bookId, 1).then((first) => first && { ...first, number: 0 });
  });

  const lost = view && (view.number === 0 || view.book.status === "outline" || view.lesson.status === "locked");
  const target = view === null ? "/books" : lost ? bookPath(view.book) : null;
  useRedirect(target);
  return view && !target ? view : undefined;
}

/** For Explain, Quiz and Result. They open only after the lesson is written. */
export function useWrittenLesson(): WrittenView | undefined {
  const view = useLesson();
  useRedirect(view && !isWritten(view) ? lessonPath(view.book.id, view.number) : null);
  return view && isWritten(view) ? view : undefined;
}
