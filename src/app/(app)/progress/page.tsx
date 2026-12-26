"use client";

import clsx from "clsx";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Bar, Loading, Page, buttonClass } from "@/components/ui";
import { lessonPath } from "@/lib/lesson";
import { useApi } from "@/lib/use-api";
import { getProgress } from "@/mock/api";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-lg font-medium">{title}</h2>
      {children}
    </section>
  );
}

export default function ProgressPage() {
  const data = useApi("progress", getProgress);
  if (!data) return <Loading />;

  if (data.lessonsDone === 0) {
    return (
      <Page title="Progress">
        <p className="mb-6 text-soft">Finish your first lesson to see your progress here.</p>
        <Link href="/books" className={buttonClass()}>Go to my books</Link>
      </Page>
    );
  }

  const stats = [
    ["Lessons done", `${data.lessonsDone} of ${data.lessonsTotal}`],
    ["Average quiz score", `${data.averageScore}%`],
    ["Streak", data.streak === 1 ? "1 day" : `${data.streak} days`],
  ];

  return (
    <Page title="Progress">
      <dl className="grid gap-px overflow-hidden rounded-lg border bg-line sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-2 bg-bg p-5 sm:block">
            <dt className="text-sm text-soft">{label}</dt>
            <dd className="text-2xl font-semibold tabular-nums sm:mt-1">{value}</dd>
          </div>
        ))}
      </dl>

      <Block title="This week">
        <ol className="grid grid-cols-7 gap-1 text-center">
          {data.week.map((d, i) => (
            <li key={i} className="space-y-2">
              <span className={clsx("mx-auto flex size-9 items-center justify-center rounded-full border", d.done && "border-brand bg-brand text-brand-ink")}>
                {d.done && <Check className="size-4" aria-hidden />}
              </span>
              <span className="block text-sm text-soft">{d.day}<span className="sr-only">{d.done ? ", studied" : ", no study"}</span></span>
            </li>
          ))}
        </ol>
      </Block>

      <Block title="Revise today">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-tint p-5">
          <p>{data.dueToday === 0 ? "Nothing is due today." : data.dueToday === 1 ? "1 question is due." : `${data.dueToday} questions are due.`}</p>
          <Link href="/review" className={buttonClass(data.dueToday ? "primary" : "outline")}>Open Revise</Link>
        </div>
      </Block>

      {data.weakTopics.length > 0 && (
        <Block title="Weak topics">
          <ul className="divide-y border-y">
            {data.weakTopics.map((w) => (
              <li key={`${w.bookId}/${w.number}/${w.topic}`}>
                <Link href={lessonPath(w.bookId, w.number)} className="group flex items-center justify-between gap-4 py-4">
                  <span>
                    <span className="block font-medium group-hover:text-brand">{w.topic}</span>
                    <span className="mt-1 block text-sm text-soft">{w.lessonTitle}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-soft group-hover:text-brand" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Block>
      )}

      <Block title="Quiz scores">
        <ul className="space-y-5">
          {data.scores.map((s) => (
            <li key={`${s.bookId}/${s.number}`}>
              <div className="mb-2 flex justify-between gap-4 text-sm">
                <span>{s.title} <span className="text-soft">· {s.bookTitle}</span></span>
                <span className="tabular-nums">{s.percent}%</span>
              </div>
              <Bar value={s.percent} label={`${s.title} score`} />
            </li>
          ))}
        </ul>
      </Block>
    </Page>
  );
}
