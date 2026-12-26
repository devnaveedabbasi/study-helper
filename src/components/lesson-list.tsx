"use client";

import clsx from "clsx";
import { Check, Circle, Lock, X } from "lucide-react";
import Link from "next/link";
import { lessonPath } from "@/lib/lesson";
import type { Book } from "@/mock/types";
import { Bar, IconButton } from "./ui";

/** Fixed column on desktop, slide-in panel on smaller screens. */
export function LessonList({ book, number, open, onClose }: { book: Book; number: number; open: boolean; onClose: () => void }) {
  const done = book.lessons.filter((l) => l.status === "finished").length;
  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}
      <nav
        aria-label="Lessons"
        className={clsx(
          "bg-bg p-4 lg:sticky lg:top-14 lg:z-0 lg:block lg:h-[calc(100dvh-3.5rem)] lg:w-64 lg:overflow-y-auto lg:border-r",
          open ? "fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] overflow-y-auto border-r" : "hidden",
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-2">
          <h2 className="break-words px-2 pt-2 font-medium">{book.title}</h2>
          <IconButton label="Close lessons" onClick={onClose} className="lg:hidden">
            <X className="size-5" aria-hidden />
          </IconButton>
        </div>
        <div className="mb-5 space-y-2 px-2">
          <Bar value={(done / book.lessons.length) * 100} label="Course progress" />
          <p className="text-sm text-soft">{done} of {book.lessons.length} done</p>
        </div>
        <ol className="space-y-1">
          {book.lessons.map((lesson, i) => {
            const row = "flex min-h-10 items-start gap-2.5 rounded-md px-2 py-2.5 text-sm";
            if (lesson.status === "locked") {
              return (
                <li key={lesson.id} className={clsx(row, "text-soft")}>
                  <Lock className="mt-0.5 size-4 shrink-0" aria-hidden />
                  <span>{lesson.title}<span className="sr-only"> (locked)</span></span>
                </li>
              );
            }
            const Icon = lesson.status === "finished" ? Check : Circle;
            return (
              <li key={lesson.id}>
                <Link
                  href={lessonPath(book.id, i + 1)}
                  onClick={onClose}
                  aria-current={number === i + 1 ? "page" : undefined}
                  className={clsx(row, number === i + 1 ? "bg-tint font-medium" : "hover:bg-panel")}
                >
                  <Icon className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  <span>{lesson.title}{lesson.status === "finished" && <span className="sr-only"> (finished)</span>}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
