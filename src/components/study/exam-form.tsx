"use client";

import { useState } from "react";
import { saveExam } from "@/lib/api-client";
import { useAction } from "@/lib/use-action";
import { MAX_EXAM_DAYS } from "@/shared/constants";
import { addDays, dayKey } from "@/shared/dates";
import type { Book } from "@/shared/types";
import { refresh } from "@/stores/data";
import { Button, ErrorText, Field, Page, inputClass } from "../ui";

export function ExamForm({ books }: { books: Book[] }) {
  const [bookId, setBookId] = useState(books[0].id);
  const [date, setDate] = useState("");
  const [today] = useState(() => dayKey());
  const { run, busy, error } = useAction(async () => {
    if (!date) throw new Error(`Choose a date in the next ${MAX_EXAM_DAYS} days.`);
    await saveExam(bookId, date);
    refresh();
  });

  return (
    <Page title="Exam plan" intro="Tell us the date. We spread your lessons over the days left.">
      <form
        noValidate
        className="max-w-sm space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <Field label="Book">
          <select value={bookId} onChange={(e) => setBookId(e.target.value)} className={inputClass}>
            {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
          </select>
        </Field>
        <Field label="Exam date">
          <input type="date" value={date} min={addDays(today, 1)} max={addDays(today, MAX_EXAM_DAYS)} onChange={(e) => setDate(e.target.value)} className={inputClass} />
        </Field>
        <ErrorText>{error}</ErrorText>
        <Button type="submit" busy={busy}>Make my plan</Button>
      </form>
    </Page>
  );
}
