"use client";

import { useState } from "react";
import { langTag, pick } from "@/lib/text";
import { useAction } from "@/lib/use-action";
import type { ReviewCard } from "@/shared/types";
import { useLanguage } from "@/stores/session";
import { Bar, Button, ErrorText, Page } from "../ui";

/** Shows cards one by one. onAnswer saves the answer. Practice cards do not need it. */
export function ReviewSession({ cards, onAnswer, onDone }: { cards: ReviewCard[]; onAnswer?: (id: string, knew: boolean) => Promise<unknown>; onDone: () => void }) {
  const language = useLanguage();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [known, setKnown] = useState(0);
  const card = cards[index];
  const { run: answer, busy, error } = useAction(async (knew: boolean) => {
    await onAnswer?.(card.id, knew);
    if (knew) setKnown(known + 1);
    setOpen(false);
    setIndex(index + 1);
  });

  if (!card) {
    return (
      <Page title="Revision done" intro={`You knew ${known} of ${cards.length}.`}>
        <Button onClick={onDone}>Back to Revise</Button>
      </Page>
    );
  }
  return (
    <Page title="Revise">
      <Bar value={(index / cards.length) * 100} label="Revision progress" />
      <p className="mt-3 text-sm text-soft">Card {index + 1} of {cards.length} · {card.lessonTitle}</p>
      <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-xl border bg-panel px-6 py-10 text-center" lang={langTag(language)} aria-live="polite">
        <p className="text-2xl font-medium">{pick(card.front, language)}</p>
        {open && <p className="mt-6 max-w-md whitespace-pre-line border-t pt-6 text-lg leading-7">{pick(card.back, language)}</p>}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {open ? (
          <>
            <Button variant="outline" disabled={busy} onClick={() => answer(false)}>Not yet</Button>
            <Button disabled={busy} onClick={() => answer(true)}>I knew it</Button>
          </>
        ) : (
          <Button onClick={() => setOpen(true)}>Show answer</Button>
        )}
      </div>
      <div className="mt-4 text-center"><ErrorText>{error}</ErrorText></div>
    </Page>
  );
}
