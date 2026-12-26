"use client";

import Link from "next/link";
import { useState } from "react";
import { Bar, Button, Loading, Page, buttonClass } from "@/components/ui";
import { langTag, pick } from "@/lib/text";
import { refresh, useApi } from "@/lib/use-api";
import { answerReview, getReviewDeck } from "@/mock/api";
import type { Language, ReviewCard } from "@/mock/types";

function Session({ cards, language, onDone }: { cards: ReviewCard[]; language: Language; onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [known, setKnown] = useState(0);
  const card = cards[index];

  if (!card) {
    return (
      <Page title="Revision done" intro={`You knew ${known} of ${cards.length}.`}>
        <Button onClick={onDone}>Back to Revise</Button>
      </Page>
    );
  }

  async function answer(knew: boolean) {
    await answerReview(card.id, knew);
    if (knew) setKnown(known + 1);
    setOpen(false);
    setIndex(index + 1);
  }

  return (
    <Page title="Revise">
      <Bar value={(index / cards.length) * 100} label="Revision progress" />
      <p className="mt-3 text-sm text-soft">Card {index + 1} of {cards.length} · {card.lessonTitle}</p>
      <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-xl border bg-panel px-6 py-10 text-center" lang={langTag(language)} aria-live="polite">
        <p className="text-2xl font-medium">{pick(card.front, language)}</p>
        {open && <p className="mt-6 max-w-md border-t pt-6 text-lg leading-7">{pick(card.back, language)}</p>}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {open ? (
          <>
            <Button variant="outline" onClick={() => answer(false)}>Not yet</Button>
            <Button onClick={() => answer(true)}>I knew it</Button>
          </>
        ) : (
          <Button onClick={() => setOpen(true)}>Show answer</Button>
        )}
      </div>
    </Page>
  );
}

export default function ReviewPage() {
  const deck = useApi("review", getReviewDeck);
  // Kept separately, so the cards do not change while answers are saved.
  const [session, setSession] = useState<ReviewCard[] | null>(null);
  if (!deck) return <Loading />;

  if (session) {
    return (
      <Session
        cards={session}
        language={deck.language}
        onDone={() => {
          setSession(null);
          refresh();
        }}
      />
    );
  }

  if (deck.all.length === 0) {
    return (
      <Page title="Revise" intro="Finish a lesson first. Its cards will show up here.">
        <Link href="/books" className={buttonClass()}>Go to my books</Link>
      </Page>
    );
  }

  return (
    <Page title="Revise" intro="Questions you missed come back after 1, 3 and 7 days.">
      <div className="grid gap-5 sm:grid-cols-2">
        <section className="flex flex-col items-start rounded-lg border p-6">
          <h2 className="text-lg font-medium">Due today</h2>
          <p className="mt-3 text-4xl font-semibold tabular-nums text-brand">{deck.due.length}</p>
          <p className="mb-6 mt-2 text-sm text-soft">
            {deck.later > 0 ? `${deck.later} more in the next few days.` : deck.due.length ? "Only questions you missed." : "Nothing to repeat today."}
          </p>
          <Button className="mt-auto" disabled={deck.due.length === 0} onClick={() => setSession(deck.due)}>Start revision</Button>
        </section>
        <section className="flex flex-col items-start rounded-lg border p-6">
          <h2 className="text-lg font-medium">All flashcards</h2>
          <p className="mt-3 text-4xl font-semibold tabular-nums">{deck.all.length}</p>
          <p className="mb-6 mt-2 text-sm text-soft">Key ideas from lessons you finished.</p>
          <Button variant="outline" className="mt-auto" onClick={() => setSession(deck.all)}>Practice all</Button>
        </section>
      </div>
    </Page>
  );
}
