"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { getLesson } from "@/mock/api";
import type { Book, LessonView } from "@/mock/types";
import { useApi } from "./use-api";

export const lessonPath = (bookId: string, number: number) => `/books/${bookId}/lessons/${number}`;

/** The furthest unlocked lesson. */
export const currentLesson = (book: Book) => Math.max(1, book.lessons.filter((l) => l.status !== "locked").length);

export const bookPath = (book: Book) =>
  book.status === "outline" ? `/books/${book.id}/outline` : lessonPath(book.id, currentLesson(book));

/**
 * Loads the lesson in the URL. Locked or missing lessons send the user back to where they should be.
 * needsText is for the practice pages: they only open after the lesson is written.
 */
export function useLesson({ needsText = false } = {}): LessonView | undefined {
  const params = useParams<{ bookId: string; number: string }>();
  const router = useRouter();
  const number = Number(params.number);
  const view = useApi(`${params.bookId}/${number}`, async () => {
    const found = await getLesson(params.bookId, number);
    // A wrong lesson number still tells us which book to go back to.
    return found ?? getLesson(params.bookId, 1).then((first) => (first ? { ...first, number: 0 } : null));
  });

  let target: string | null = null;
  if (view === null) target = "/books";
  else if (view) {
    const { book, lesson } = view;
    if (view.number === 0 || book.status === "outline" || lesson.status === "locked") target = bookPath(book);
    else if (needsText && lesson.versions === 0) target = lessonPath(book.id, number);
  }

  useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);

  return view && !target ? view : undefined;
}
