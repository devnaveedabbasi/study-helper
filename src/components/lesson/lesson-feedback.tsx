"use client";

import { Flag, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { updateLesson } from "@/lib/api-client";
import { useAction } from "@/lib/use-action";
import type { LessonPatch } from "@/shared/inputs";
import type { LessonView } from "@/shared/types";
import { refresh } from "@/stores/data";
import { Button, ErrorText, Field, inputClass } from "../ui";

const VOTES = [{ helpful: true, label: "Yes", Icon: ThumbsUp }, { helpful: false, label: "No", Icon: ThumbsDown }];

export function LessonFeedback({ view: { book, number, lesson } }: { view: LessonView }) {
  const [reporting, setReporting] = useState(false);
  const [text, setText] = useState("");
  const { run, busy, error } = useAction(async (patch: LessonPatch) => {
    await updateLesson(book.id, number, patch);
    if (patch.report) {
      setReporting(false);
      setText("");
    }
    refresh();
  });

  return (
    <section aria-label="Feedback" className="mt-12">
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-2 text-sm">Was this lesson helpful?</p>
        {VOTES.map(({ helpful, label, Icon }) => (
          <Button key={label} variant="outline" aria-pressed={lesson.helpful === helpful} disabled={busy} onClick={() => run({ helpful })}
            className="aria-pressed:border-brand aria-pressed:bg-tint">
            <Icon className="size-4" aria-hidden />{label}
          </Button>
        ))}
        <Button variant="ghost" aria-expanded={reporting} onClick={() => setReporting(!reporting)}>
          <Flag className="size-4" aria-hidden />Report a mistake
        </Button>
      </div>
      {reporting && (
        <form
          className="mt-4 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            run({ report: text.trim() });
          }}
        >
          <Field label="What is wrong?">
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={500} className={inputClass} />
          </Field>
          <Button type="submit" variant="outline" busy={busy} disabled={!text.trim()}>Send report</Button>
        </form>
      )}
      <ErrorText>{error}</ErrorText>
      <p role="status" className="mt-2 text-sm text-soft">{!reporting && lesson.reported && "Report saved. Thank you."}</p>
    </section>
  );
}
