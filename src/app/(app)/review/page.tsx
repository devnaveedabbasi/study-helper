"use client";

import { useState } from "react";
import { ReviewSession } from "@/components/study/review-session";
import { Button, Empty, Loading, Page, Stat } from "@/components/ui";
import { answerReview, getReviewDeck } from "@/lib/api-client";
import { useApi } from "@/lib/use-api";
import type { ReviewCard } from "@/shared/types";
import { refresh } from "@/stores/data";

export default function ReviewPage() {
  const deck = useApi("review", getReviewDeck);
  // Kept separately, so the cards do not change while answers are saved.
  const [session, setSession] = useState<{ cards: ReviewCard[]; save: boolean } | null>(null);
  if (!deck) return <Loading />;

  if (session) {
    return (
      <ReviewSession
        cards={session.cards}
        onAnswer={session.save ? answerReview : undefined}
        onDone={() => {
          setSession(null);
          refresh();
        }}
      />
    );
  }
  if (deck.all.length === 0) return <Empty title="Revise" intro="Finish a lesson first. Its cards will show up here." href="/books" label="Go to my books" />;

  const dueText = deck.later > 0 ? `${deck.later} more in the next few days.` : deck.due.length ? "Only questions you missed." : "Nothing to repeat today.";
  return (
    <Page title="Revise" intro="Questions you missed come back after 1, 3 and 7 days.">
      <div className="grid gap-5 sm:grid-cols-2">
        <Stat title="Due today" value={deck.due.length} text={dueText} strong>
          <Button disabled={deck.due.length === 0} onClick={() => setSession({ cards: deck.due, save: true })}>Start revision</Button>
        </Stat>
        <Stat title="All flashcards" value={deck.all.length} text="Key ideas from lessons you finished.">
          <Button variant="outline" onClick={() => setSession({ cards: deck.all, save: false })}>Practice all</Button>
        </Stat>
      </div>
    </Page>
  );
}
