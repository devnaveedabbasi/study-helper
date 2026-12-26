"use client";

import { Check, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Confetti } from "@/components/confetti";
import { NextLessonButton } from "@/components/next-lesson-button";
import { Practice } from "@/components/practice";
import { Loading, buttonClass } from "@/components/ui";
import { lessonPath, useLesson } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";

export default function ResultPage() {
  const router = useRouter();
  const view = useLesson({ needsText: true });
  const attempt = view?.lesson.lastAttempt;
  const quizPath = view && `${lessonPath(view.book.id, view.number)}/quiz`;
  const missing = view && !attempt ? quizPath : null;

  useEffect(() => {
    if (missing) router.replace(missing);
  }, [missing, router]);

  if (!view || !attempt || !quizPath) return <Loading />;
  const { book, content, profile } = view;
  const right = attempt.answers.filter((a) => a.correct).length;
  const total = attempt.answers.length;
  const complete = book.lessons.every((l) => l.status === "finished");
  const questionOf = (id: string) => content.quiz.find((q) => q.id === id)!;
  const weak = attempt.answers.filter((a) => !a.correct).map((a) => questionOf(a.questionId).topic);

  return (
    <Practice view={view} title={complete ? "Course complete" : "Lesson finished"}>
      {(complete || weak.length === 0) && <Confetti />}
      <p className="text-5xl font-semibold tabular-nums tracking-tight text-brand">{right}/{total}</p>
      <p className="mt-3 text-soft">
        {complete && `You finished all ${book.lessons.length} lessons. `}
        {weak.length ? `Read again: ${weak.join(", ")}.` : "You got every answer right."}
      </p>
      {weak.length > 0 && <p className="mt-1 text-sm text-soft">We will ask these again tomorrow in Revise.</p>}
      <ul className="mt-8 divide-y border-y">
        {attempt.answers.map((a) => {
          const q = questionOf(a.questionId);
          return (
            <li key={a.questionId} className="flex gap-3 py-4">
              {a.correct
                ? <Check className="mt-1 size-4 shrink-0 text-brand" aria-label="Correct" />
                : <X className="mt-1 size-4 shrink-0 text-bad" aria-label="Wrong" />}
              <div lang={langTag(profile.language)}>
                <p className="font-medium">{pick(q.question, profile.language)}</p>
                <p className="mt-1 text-soft">{pick(q.options[q.correct], profile.language)}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <NextLessonButton book={book} number={view.number} />
        <Link href={quizPath} className={buttonClass("outline")}>Try again</Link>
      </div>
    </Practice>
  );
}
