"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitQuiz } from "@/lib/api-client";
import { lessonPath, type WrittenView } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import { useAction } from "@/lib/use-action";
import { useLanguage } from "@/stores/session";
import { Bar, Button, ErrorText } from "../ui";

/** One question at a time. The server counts the score at the end. */
export function QuizCard({ view }: { view: WrittenView }) {
  const router = useRouter();
  const language = useLanguage();
  // Kept from the start, so a reload in another tab cannot change the questions.
  const [{ quiz, version }] = useState({ quiz: view.content.quiz, version: view.lesson.activeVersion });
  const [choices, setChoices] = useState<number[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const { run: finish, busy, error } = useAction(async (all: number[]) => {
    await submitQuiz(view.book.id, view.number, version, all);
    router.replace(`${lessonPath(view.book.id, view.number)}/result`);
  });
  const question = quiz[choices.length];
  const last = choices.length === quiz.length - 1;
  const right = choice === question.correct;

  function advance() {
    if (choice === null) return;
    const all = [...choices, choice];
    if (last) return finish(all);
    setChoices(all);
    setChoice(null);
    setChecked(false);
  }

  return (
    <>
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
                checked && i === choice && !right && "border-bad bg-bad-tint",
              )}
            >
              <input type="radio" name={question.id} checked={choice === i} onChange={() => setChoice(i)} className="size-4 shrink-0 accent-brand" />
              {pick(option, language)}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="mt-5">
        {checked && (
          <p>
            <strong className={right ? "text-brand" : "text-bad"}>{right ? "Correct. " : "Not quite. "}</strong>
            <span lang={langTag(language)}>{pick(question.reason, language)}</span>
          </p>
        )}
      </div>
      <div className="mt-6 space-y-3">
        {checked ? (
          <Button busy={busy} onClick={advance}>{last ? "See result" : "Next question"}</Button>
        ) : (
          <Button disabled={choice === null} onClick={() => setChecked(true)}>Check</Button>
        )}
        <ErrorText>{error}</ErrorText>
      </div>
    </>
  );
}
