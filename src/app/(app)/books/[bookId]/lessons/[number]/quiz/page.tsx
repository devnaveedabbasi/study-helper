"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Practice } from "@/components/practice";
import { Bar, Button, Loading } from "@/components/ui";
import { lessonPath, useLesson } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import { submitQuiz } from "@/mock/api";
import type { LessonView } from "@/mock/types";

function Quiz({ view }: { view: LessonView }) {
  const router = useRouter();
  const { quiz } = view.content;
  const { language } = view.profile;
  const [choices, setChoices] = useState<number[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const question = quiz[choices.length];
  const last = choices.length === quiz.length - 1;

  async function advance() {
    if (choice === null) return;
    const all = [...choices, choice];
    if (last) {
      setBusy(true);
      await submitQuiz(view.book.id, view.number, all);
      router.replace(`${lessonPath(view.book.id, view.number)}/result`);
      return;
    }
    setChoices(all);
    setChoice(null);
    setChecked(false);
  }

  return (
    <Practice view={view} title="Quiz">
      <Bar value={((choices.length + (checked ? 1 : 0)) / quiz.length) * 100} label="Quiz progress" />
      <p className="mt-3 text-sm text-soft">Question {choices.length + 1} of {quiz.length}</p>
      <fieldset key={question.id} lang={langTag(language)} disabled={checked} className="mt-6">
        <legend className="text-xl font-medium">{pick(question.question, language)}</legend>
        <div className="mt-5 space-y-3">
          {question.options.map((option, i) => (
            <label
              key={i}
              className={clsx(
                "flex min-h-12 items-center gap-3 rounded-lg border px-4 py-3 has-focus-visible:outline-2 has-focus-visible:outline-brand",
                !checked && "cursor-pointer hover:bg-panel has-checked:border-brand has-checked:bg-tint",
                checked && i === question.correct && "border-brand bg-tint",
                checked && i === choice && i !== question.correct && "border-bad bg-bad-tint",
              )}
            >
              <input type="radio" name={question.id} checked={choice === i} onChange={() => setChoice(i)} className="size-4 accent-brand" />
              {pick(option, language)}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="mt-5">
        {checked && (
          <p>
            <strong className={choice === question.correct ? "text-brand" : "text-bad"}>
              {choice === question.correct ? "Correct. " : "Not quite. "}
            </strong>
            <span lang={langTag(language)}>{pick(question.reason, language)}</span>
          </p>
        )}
      </div>
      <div className="mt-6">
        {checked ? (
          <Button busy={busy} onClick={advance}>{last ? "See result" : "Next question"}</Button>
        ) : (
          <Button disabled={choice === null} onClick={() => setChecked(true)}>Check</Button>
        )}
      </div>
    </Practice>
  );
}

export default function QuizPage() {
  const view = useLesson({ needsText: true });
  if (!view) return <Loading />;
  return <Quiz key={view.lesson.id} view={view} />;
}
