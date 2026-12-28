"use client";

import Link from "next/link";
import { useState } from "react";
import { checkExplanation } from "@/lib/api-client";
import { lessonPath, type WrittenView } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import { useAction } from "@/lib/use-action";
import type { ExplainFeedback, KeyIdea } from "@/shared/lesson-schema";
import { useLanguage } from "@/stores/session";
import { Button, ErrorText, Field, buttonClass, inputClass } from "../ui";
import { ExplainScore } from "./explain-score";
import { LeaveLinks } from "./leave-links";

function Ideas({ title, ideas }: { title: string; ideas: KeyIdea[] }) {
  const language = useLanguage();
  if (ideas.length === 0) return null;
  return (
    <section>
      <h2 className="font-medium">{title}</h2>
      <ul className="mt-2 space-y-3">
        {ideas.map((i) => (
          <li key={i.term}>
            <span className="font-medium">{i.term}</span>
            <p lang={langTag(language)} className="text-soft">{pick(i.meaning, language)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExplainForm({ view }: { view: WrittenView }) {
  const { book, number } = view;
  const quizPath = `${lessonPath(book.id, number)}/quiz`;
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<ExplainFeedback | null>(null);
  const { run, busy, error } = useAction(async () => setFeedback(await checkExplanation(book.id, number, answer)));

  const total = feedback ? feedback.right.length + feedback.missing.length : 0;

  return (
    <>
      <Field label="Explain this lesson in your own words" hint="Two or three lines are enough. English or Roman Urdu.">
        <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={6} maxLength={2000} className={inputClass} />
      </Field>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant={feedback ? "outline" : "primary"} busy={busy} disabled={answer.trim().length < 10} onClick={run}>
          {feedback ? "Check again" : "Check my answer"}
        </Button>
        {!feedback && <Link href={quizPath} className={buttonClass("ghost")}>Skip to quiz</Link>}
      </div>
      <div className="mt-3"><ErrorText>{error}</ErrorText></div>
      <div aria-live="polite">
        {feedback && (
          <div className="mt-8 space-y-6 border-t pt-6">
            {total > 0 && <ExplainScore right={feedback.right.length} total={total} />}
            <Ideas title="You covered" ideas={feedback.right} />
            <Ideas title="Still missing" ideas={feedback.missing} />
            <div className="flex flex-wrap gap-3 border-t pt-6">
              <Link href={quizPath} className={buttonClass()}>Take the quiz</Link>
              <LeaveLinks view={view} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
