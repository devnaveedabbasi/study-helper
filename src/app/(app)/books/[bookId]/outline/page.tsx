"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, DemoNote, IconButton, Loading, Page, inputClass } from "@/components/ui";
import { bookPath, lessonPath } from "@/lib/lesson";
import { useApi } from "@/lib/use-api";
import { approveOutline, getBook, newOutlineItem, saveOutline } from "@/mock/api";
import type { Book, OutlineItem } from "@/mock/types";

function Editor({ book }: { book: Book }) {
  const router = useRouter();
  const [items, setItems] = useState<OutlineItem[]>(book.lessons);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function change(next: OutlineItem[]) {
    setItems(next);
    setError("");
    saveOutline(book.id, next);
  }

  function move(from: number, to: number) {
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    change(next);
  }

  async function approve() {
    if (items.some((i) => !i.title.trim())) {
      setError("Give every lesson a name.");
      return;
    }
    setBusy(true);
    await approveOutline(book.id, items);
    router.replace(lessonPath(book.id, 1));
  }

  return (
    <Page title="Check your outline" intro={`${book.title}. Rename, move or remove lessons. The order is fixed after you approve.`}>
      {book.demo && <DemoNote />}
      <ol className="mt-6 divide-y border-y">
        {items.map((item, i) => (
          <li key={item.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 sm:flex-nowrap">
            <span className="w-6 text-sm tabular-nums text-soft">{i + 1}</span>
            <div className="min-w-0 grow basis-4/5 sm:basis-0">
              <input
                aria-label={`Lesson ${i + 1} name`}
                value={item.title}
                placeholder="Lesson name"
                maxLength={80}
                onChange={(e) => change(items.map((x) => (x.id === item.id ? { ...x, title: e.target.value } : x)))}
                className={inputClass}
              />
              {item.summary && <p className="mt-1 px-3 text-sm text-soft">{item.summary}</p>}
            </div>
            <div className="ml-auto flex">
              <IconButton label={`Move lesson ${i + 1} up`} disabled={i === 0} onClick={() => move(i, i - 1)}>
                <ArrowUp className="size-4" aria-hidden />
              </IconButton>
              <IconButton label={`Move lesson ${i + 1} down`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>
                <ArrowDown className="size-4" aria-hidden />
              </IconButton>
              <IconButton label={`Remove lesson ${i + 1}`} disabled={items.length === 1} onClick={() => change(items.filter((x) => x.id !== item.id))}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </div>
          </li>
        ))}
      </ol>
      <Button variant="ghost" className="mt-3" onClick={() => change([...items, newOutlineItem(items.length)])}>
        <Plus className="size-4" aria-hidden />
        Add lesson
      </Button>
      {error && <p role="alert" className="mt-4 text-sm text-bad">{error}</p>}
      <div className="mt-8">
        <Button busy={busy} onClick={approve}>Approve and write lesson 1</Button>
      </div>
    </Page>
  );
}

export default function OutlinePage() {
  const { bookId } = useParams<{ bookId: string }>();
  const router = useRouter();
  const book = useApi(`outline/${bookId}`, () => getBook(bookId));
  const target = book === null ? "/books" : book?.status === "active" ? bookPath(book) : null;

  useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);

  if (!book || target) return <Loading />;
  return <Editor book={book} />;
}
