import { Check, X } from "lucide-react";
import Link from "next/link";
import { finishedCount, lessonPath } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import type { Answer, LessonView } from "@/shared/types";
import { useLanguage } from "@/stores/session";
import { buttonClass } from "../ui";
import { Confetti } from "./confetti";
import { LeaveLinks } from "./leave-links";
import { NextLessonButton } from "./next-lesson-button";
import { Practice } from "./practice";

export function QuizResult({ view, answers }: { view: LessonView; answers: Answer[] }) {
  const language = useLanguage();
  const { book, number } = view;
  const complete = finishedCount(book) === book.lessons.length;
  const weak = [...new Set(answers.filter((a) => !a.correct).map((a) => a.topic))];

  return (
    <Practice view={view} title={complete ? "Course complete" : "Lesson finished"}>
      {(complete || weak.length === 0) && <Confetti />}
      <p className="text-5xl font-semibold tabular-nums tracking-tight text-brand">{answers.filter((a) => a.correct).length}/{answers.length}</p>
      <p className="mt-3 text-soft">
        {complete && `You finished all ${book.lessons.length} lessons. `}
        {weak.length ? `Read again: ${weak.join(", ")}.` : "You got every answer right."}
      </p>
      {weak.length > 0 && <p className="mt-1 text-sm text-soft">We will ask these again tomorrow in Revise.</p>}
      <ul className="mt-8 divide-y border-y">
        {answers.map((a, i) => (
          <li key={i} className="flex gap-3 py-4">
            {a.correct
              ? <Check className="mt-1 size-4 shrink-0 text-brand" aria-label="Correct" />
              : <X className="mt-1 size-4 shrink-0 text-bad" aria-label="Wrong" />}
            <div lang={langTag(language)}>
              <p className="font-medium">{pick(a.question, language)}</p>
              <p className="mt-1 text-soft">{pick(a.answer, language)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <NextLessonButton book={book} number={number} />
        <Link href={`${lessonPath(book.id, number)}/quiz`} className={buttonClass("outline")}>Try again</Link>
        <LeaveLinks view={view} />
      </div>
    </Practice>
  );
}
