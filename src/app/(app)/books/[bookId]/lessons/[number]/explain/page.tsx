"use client";

import Link from "next/link";
import { useState } from "react";
import { Practice } from "@/components/practice";
import { Button, Field, Loading, buttonClass, inputClass } from "@/components/ui";
import { lessonPath, useLesson } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import { checkExplanation } from "@/mock/api";
import type { ExplainFeedback, KeyIdea } from "@/mock/types";

export default function ExplainPage() {
  const view = useLesson({ needsText: true });
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<ExplainFeedback | null>(null);
  const [busy, setBusy] = useState(false);
  if (!view) return <Loading />;
  const { language } = view.profile;

  async function check(contentId: string) {
    setBusy(true);
    setFeedback(await checkExplanation(contentId, answer));
    setBusy(false);
  }

  const group = (title: string, ideas: KeyIdea[]) =>
    ideas.length > 0 && (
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

  return (
    <Practice view={view} title="Explain it to me">
      <Field label="Explain this lesson in your own words" hint="Two or three lines are enough. English or Roman Urdu.">
        <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={6} className={inputClass} />
      </Field>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button variant={feedback ? "outline" : "primary"} busy={busy} disabled={answer.trim().length < 10} onClick={() => check(view.content.id)}>
          {feedback ? "Check again" : "Check my answer"}
        </Button>
        <Link href={`${lessonPath(view.book.id, view.number)}/quiz`} className={buttonClass(feedback ? "primary" : "ghost")}>
          {feedback ? "Take the quiz" : "Skip to quiz"}
        </Link>
      </div>
      <div aria-live="polite">
        {feedback && (
          <div className="mt-8 space-y-6 border-t pt-6">
            {group("You covered", feedback.right)}
            {group("Still missing", feedback.missing)}
            <p className="text-sm text-soft">Demo check: it only looks for key words.</p>
          </div>
        )}
      </div>
    </Practice>
  );
}
