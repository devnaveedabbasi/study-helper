"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { BookCard } from "@/components/books/book-card";
import { Empty, Loading, Page, buttonClass } from "@/components/ui";
import { getBooks } from "@/lib/api-client";
import { useApi } from "@/lib/use-api";

export default function BooksPage() {
  const books = useApi("books", getBooks);
  if (!books) return <Loading />;
  if (books.length === 0) return <Empty title="No books yet" intro="Add a book, a topic or a video to get your first lesson." href="/books/new" label="New book" />;
  return (
    <Page
      title="My books"
      action={
        <Link href="/books/new" className={buttonClass()}>
          <Plus className="size-4" aria-hidden />
          New book
        </Link>
      }
    >
      <ul className="grid gap-5 sm:grid-cols-2">{books.map((b) => <BookCard key={b.id} book={b} />)}</ul>
    </Page>
  );
}
