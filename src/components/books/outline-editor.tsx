"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "zustand";
import { lessonPath } from "@/lib/lesson";
import { useAction } from "@/lib/use-action";
import { MAX_LESSONS } from "@/shared/constants";
import type { Book } from "@/shared/types";
import { createOutline } from "@/stores/outline";
import { Button, ErrorText, IconButton, Page, inputClass } from "../ui";

const STATUS = { saved: "Saved", waiting: "Saving…", saving: "Saving…", failed: "Not saved. Change something to try again." };

export function OutlineEditor({ book }: { book: Book }) {
  const router = useRouter();
  const [store] = useState(() => createOutline(book));
  const { items, status, rename, move, remove, add, flush, approve } = useStore(store);
  const { run, busy, error } = useAction(async () => {
    if (items.some((i) => !i.title.trim())) throw new Error("Give every lesson a name.");
    await approve();
    router.replace(lessonPath(book.id, 1));
  });

  useEffect(() => {
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [flush]);

  return (
    <Page title="Check your outline" intro={`${book.title}. Rename, move or remove lessons. The order is fixed after you approve.`}>
      <ol className="divide-y border-y">
        {items.map((item, i) => (
          <li key={item.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 sm:flex-nowrap">
            <span className="w-6 text-sm tabular-nums text-soft">{i + 1}</span>
            <div className="min-w-0 grow basis-4/5 sm:basis-0">
              <input aria-label={`Lesson ${i + 1} name`} value={item.title} placeholder="Lesson name" maxLength={80}
                onChange={(e) => rename(item.id, e.target.value)} className={inputClass} />
              {item.summary && <p className="mt-1 px-3 text-sm text-soft">{item.summary}</p>}
            </div>
            <div className="ml-auto flex">
              <IconButton label={`Move lesson ${i + 1} up`} disabled={i === 0} onClick={() => move(i, i - 1)}>
                <ArrowUp className="size-4" aria-hidden />
              </IconButton>
              <IconButton label={`Move lesson ${i + 1} down`} disabled={i === items.length - 1} onClick={() => move(i, i + 1)}>
                <ArrowDown className="size-4" aria-hidden />
              </IconButton>
              <IconButton label={`Remove lesson ${i + 1}`} disabled={items.length === 1} onClick={() => remove(item.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex items-center justify-between gap-4">
        <Button variant="ghost" disabled={items.length >= MAX_LESSONS} onClick={add}>
          <Plus className="size-4" aria-hidden />
          Add lesson
        </Button>
        <p role="status" className="text-sm text-soft">{STATUS[status]}</p>
      </div>
      <div className="mt-6 space-y-4">
        <ErrorText>{error}</ErrorText>
        <Button busy={busy} onClick={run}>Approve and write lesson 1</Button>
      </div>
    </Page>
  );
}
