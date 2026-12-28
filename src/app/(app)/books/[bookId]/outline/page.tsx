"use client";

import { useParams } from "next/navigation";
import { OutlineEditor } from "@/components/books/outline-editor";
import { Loading } from "@/components/ui";
import { getBook } from "@/lib/api-client";
import { bookPath } from "@/lib/lesson";
import { useApi } from "@/lib/use-api";
import { useRedirect } from "@/lib/use-redirect";

export default function OutlinePage() {
  const { bookId } = useParams<{ bookId: string }>();
  const book = useApi(`book/${bookId}`, () => getBook(bookId));
  const target = book === null ? "/books" : book?.status === "active" ? bookPath(book) : null;
  useRedirect(target);
  return book && !target ? <OutlineEditor book={book} /> : <Loading />;
}
