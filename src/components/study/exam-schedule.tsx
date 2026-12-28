"use client";

import Link from "next/link";
import { deleteExam } from "@/lib/api-client";
import { useAction } from "@/lib/use-action";
import { formatDay } from "@/shared/dates";
import type { ExamPlan } from "@/shared/types";
import { refresh } from "@/stores/data";
import { Button, ErrorText, Page, buttonClass } from "../ui";

const showDate = (key: string) => formatDay(key, { weekday: "short", day: "numeric", month: "short" });

export function ExamSchedule({ plan }: { plan: ExamPlan }) {
  const { run: remove, busy, error } = useAction(async () => {
    await deleteExam();
    refresh();
  });
  const title = plan.daysLeft === 0 ? "Exam day has come" : plan.daysLeft === 1 ? "1 day to your exam" : `${plan.daysLeft} days to your exam`;
  return (
    <Page title={title} intro={`${plan.bookTitle}, ${showDate(plan.date)}`} action={<Button variant="outline" busy={busy} onClick={remove}>Change exam</Button>}>
      <ErrorText>{error}</ErrorText>
      <ol className="divide-y border-y">
        {plan.days.map((day, i) => (
          <li key={day.date} className="flex gap-5 py-4">
            <p className="w-28 shrink-0 text-sm leading-6 text-soft">{i === 0 ? "Today" : showDate(day.date)}</p>
            <div className="min-w-0 space-y-1">
              {day.lessons.map((l) => <p key={l.number} className="break-words font-medium">Lesson {l.number}: {l.title}</p>)}
              {day.final && <p>Revise all lessons</p>}
              {!day.final && day.lessons.length === 0 && <p className="text-soft">Practice flashcards</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/books" className={buttonClass()}>Continue learning</Link>
        <Link href="/review" className={buttonClass("outline")}>Practice flashcards</Link>
      </div>
    </Page>
  );
}
