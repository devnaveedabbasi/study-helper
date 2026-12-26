"use client";

import { Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Bar, IconButton, Loading, Page, buttonClass } from "@/components/ui";
import { bookPath, currentLesson } from "@/lib/lesson";
import { refresh, useApi } from "@/lib/use-api";
import { deleteBook, getBooks } from "@/mock/api";
import type { BookCard } from "@/mock/types";

function Card({ book }: { book: BookCard }) {
  const done = book.lessons.filter((l) => l.status === "finished").length;
  const total = book.lessons.length;
  const status =
    book.status === "outline" ? "Outline needs your OK"
    : done === total ? "Course complete"
    : `Next: ${book.lessons[currentLesson(book) - 1].title}`;

  async function remove() {
    if (!window.confirm(`Delete “${book.title}” and its progress?`)) return;
    await deleteBook(book.id);
    refresh();
  }

  return (
    <li className="group relative flex flex-col overflow-hidden rounded-lg border hover:border-brand">
      <div className="relative aspect-[5/2] bg-panel">
        <Image src={book.cover.src} alt="" fill sizes="(min-width: 640px) 360px, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h2 className="min-w-0 break-words text-lg font-medium">
            {/* The link covers the whole card. */}
            <Link href={bookPath(book)} className="after:absolute after:inset-0">{book.title}</Link>
          </h2>
          <IconButton label={`Delete ${book.title}`} onClick={remove} className="relative z-10 -mr-2 -mt-2">
            <Trash2 className="size-4" aria-hidden />
          </IconButton>
        </div>
        <p className="mb-5 mt-1 text-sm text-soft">{status}</p>
        {book.status === "active" && (
          <div className="mt-auto space-y-2">
            <Bar value={(done / total) * 100} label={`${book.title} progress`} />
            <p className="text-sm text-soft">{done} of {total} lessons</p>
          </div>
        )}
      </div>
    </li>
  );
}

export default function BooksPage() {
  const books = useApi("books", getBooks);
  if (!books) return <Loading />;

  const create = (
    <Link href="/books/new" className={buttonClass()}>
      <Plus className="size-4" aria-hidden />
      New book
    </Link>
  );

  if (books.length === 0) {
    return (
      <Page title="My books">
        <div className="overflow-hidden rounded-lg border text-center">
          <div className="relative aspect-[3/1] bg-panel">
            <Image src="/images/library.jpg" alt="" fill preload sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
          </div>
          <div className="px-6 py-10">
            <h2 className="text-lg font-medium">No books yet</h2>
            <p className="mb-6 mt-2 text-soft">Add a book or a topic to get your first lesson.</p>
            {create}
          </div>
        </div>
      </Page>
    );
  }
  return (
    <Page title="My books" action={create}>
      <ul className="grid gap-5 sm:grid-cols-2">{books.map((b) => <Card key={b.id} book={b} />)}</ul>
    </Page>
  );
}
