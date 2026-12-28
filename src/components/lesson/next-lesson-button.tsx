"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { goToNextLesson } from "@/lib/api-client";
import { lessonPath } from "@/lib/lesson";
import { useAction } from "@/lib/use-action";
import type { Book } from "@/shared/types";
import { Button, ErrorText, buttonClass } from "../ui";

/** Unlocks the next lesson. Stays off until this lesson's quiz is done. */
export function NextLessonButton({ book, number }: { book: Book; number: number }) {
  const router = useRouter();
  const finished = book.lessons[number - 1].status === "finished";
  const { run, busy, error } = useAction(async () => {
    const next = await goToNextLesson(book.id, number);
    if (next) router.push(lessonPath(book.id, next));
  });

  if (number === book.lessons.length) {
    return finished ? <Link href="/progress" className={buttonClass()}>See progress</Link> : null;
  }
  return (
    <>
      <Button variant={finished ? "primary" : "outline"} disabled={!finished} busy={busy} onClick={run}>
        Next lesson
        <ArrowRight className="size-4" aria-hidden />
      </Button>
      <ErrorText>{error}</ErrorText>
    </>
  );
}
