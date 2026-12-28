"use client";

import { FileText, Lightbulb, SquarePlay, Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteBook } from "@/lib/api-client";
import { bookPath, currentLesson, finishedCount } from "@/lib/lesson";
import { useAction } from "@/lib/use-action";
import type { Book } from "@/shared/types";
import { refresh } from "@/stores/data";
import { Bar, ErrorText, IconButton } from "../ui";

const ICONS = { pdf: FileText, topic: Lightbulb, youtube: SquarePlay };

export function BookCard({ book }: { book: Book }) {
  const { run: remove, busy, error } = useAction(async () => {
    if (!window.confirm(`Delete “${book.title}” and its progress?`)) return;
    await deleteBook(book.id);
    refresh();
  });
  const Icon = ICONS[book.source];
  const done = finishedCount(book);
  const total = book.lessons.length;
  const status =
    book.status === "outline" ? "Outline needs your OK"
    : done === total ? "Course complete"
    : `Next: ${book.lessons[currentLesson(book) - 1].title}`;

  return (
    <li className="relative flex flex-col rounded-lg border p-5 hover:border-brand">
      <div className="flex items-start gap-3">
        <Icon className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
        <h2 className="min-w-0 flex-1 break-words text-lg font-medium">
          {/* The link covers the whole card. */}
          <Link href={bookPath(book)} className="after:absolute after:inset-0">{book.title}</Link>
        </h2>
        <IconButton label={`Delete ${book.title}`} disabled={busy} onClick={remove} className="relative z-10 -mr-2 -mt-2">
          <Trash2 className="size-4" aria-hidden />
        </IconButton>
      </div>
      <p className="mb-5 mt-1 break-words text-sm text-soft">{status}</p>
      {book.status === "active" && (
        <div className="mt-auto space-y-2">
          <Bar value={(done / total) * 100} label={`${book.title} progress`} />
          <p className="text-sm text-soft">{done} of {total} lessons</p>
        </div>
      )}
      <ErrorText>{error}</ErrorText>
    </li>
  );
}
