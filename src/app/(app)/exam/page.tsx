"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Field, Loading, Page, buttonClass, inputClass } from "@/components/ui";
import { refresh, useApi } from "@/lib/use-api";
import { getBooks, getExamPlan, saveExam } from "@/mock/api";
import { addDays, dayKey, daysBetween, fromKey } from "@/mock/dates";
import type { Book, ExamPlan } from "@/mock/types";

const MAX_DAYS = 90;
const showDate = (key: string) => fromKey(key).toLocaleDateString("en", { weekday: "short", day: "numeric", month: "short" });

function ExamForm({ books }: { books: Book[] }) {
  const [bookId, setBookId] = useState(books[0].id);
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [tomorrow] = useState(() => addDays(dayKey(), 1));

  async function submit() {
    const days = date ? daysBetween(dayKey(), date) : 0;
    if (days < 1 || days > MAX_DAYS) {
      setError(`Choose a date in the next ${MAX_DAYS} days.`);
      return;
    }
    await saveExam({ bookId, date });
    refresh();
  }

  return (
    <Page title="Exam plan" intro="Tell us the date. We spread your lessons over the days left.">
      <form
        noValidate
        className="max-w-sm space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <Field label="Book">
          <select value={bookId} onChange={(e) => setBookId(e.target.value)} className={inputClass}>
            {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
          </select>
        </Field>
        <Field label="Exam date">
          <input type="date" value={date} min={tomorrow} max={addDays(tomorrow, MAX_DAYS - 1)} onChange={(e) => setDate(e.target.value)} className={inputClass} />
        </Field>
        {error && <p role="alert" className="text-sm text-bad">{error}</p>}
        <Button type="submit">Make my plan</Button>
      </form>
    </Page>
  );
}

function Plan({ plan }: { plan: ExamPlan }) {
  const title =
    plan.daysLeft === 0 ? "Exam day has come" : plan.daysLeft === 1 ? "1 day to your exam" : `${plan.daysLeft} days to your exam`;
  return (
    <Page
      title={title}
      intro={`${plan.bookTitle}, ${showDate(plan.date)}`}
      action={
        <Button variant="outline" onClick={async () => {
          await saveExam(null);
          refresh();
        }}>
          Change exam
        </Button>
      }
    >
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

export default function ExamPage() {
  const plan = useApi("exam", getExamPlan);
  const books = useApi("books", getBooks);
  if (plan === undefined || !books) return <Loading />;
  if (plan) return <Plan plan={plan} />;
  const active = books.filter((b) => b.status === "active");
  if (active.length === 0) {
    return (
      <Page title="Exam plan" intro="Add a book and approve its outline first.">
        <Link href="/books" className={buttonClass()}>Go to my books</Link>
      </Page>
    );
  }
  return <ExamForm books={active} />;
}
