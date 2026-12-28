"use client";

import { Flag, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { refresh } from "@/lib/use-api";
import { sendFeedback } from "@/mock/api";
import type { Lesson } from "@/mock/types";
import { Button, Field, inputClass } from "./ui";

export function LessonFeedback({ bookId, number, lesson }: { bookId: string; number: number; lesson: Lesson }) {
  const [reporting, setReporting] = useState(false);
  const [text, setText] = useState("");

  async function send(feedback: Pick<Lesson, "helpful" | "report">) {
    await sendFeedback(bookId, number, feedback);
    refresh();
  }

  return (
    <section aria-label="Feedback" className="mt-12">
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-2 text-sm">Was this lesson helpful?</p>
        <Button variant="outline" aria-pressed={lesson.helpful === true} className="aria-pressed:border-brand aria-pressed:bg-tint" onClick={() => send({ helpful: true })}>
          <ThumbsUp className="size-4" aria-hidden />Yes
        </Button>
        <Button variant="outline" aria-pressed={lesson.helpful === false} className="aria-pressed:border-brand aria-pressed:bg-tint" onClick={() => send({ helpful: false })}>
          <ThumbsDown className="size-4" aria-hidden />No
        </Button>
        <Button variant="ghost" aria-expanded={reporting} onClick={() => setReporting(!reporting)}>
          <Flag className="size-4" aria-hidden />Report a mistake
        </Button>
      </div>
      {reporting && (
        <form
          className="mt-4 space-y-3"
          onSubmit={async (e) => {
            e.preventDefault();
            await send({ report: text.trim() });
            setReporting(false);
            setText("");
          }}
        >
          <Field label="What is wrong?">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={500} className={inputClass} />
          </Field>
          <Button type="submit" variant="outline" disabled={!text.trim()}>Send report</Button>
        </form>
      )}
      <p role="status" className="mt-2 text-sm text-soft">{!reporting && lesson.report && "Report saved. In this demo it stays in your browser."}</p>
    </section>
  );
}
