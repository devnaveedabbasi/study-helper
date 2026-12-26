"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { lessonPath } from "@/lib/lesson";
import { goToNextLesson } from "@/mock/api";
import type { Book } from "@/mock/types";
import { Button, buttonClass } from "./ui";

/** Unlocks the next lesson. Stays off until this lesson's quiz is done. */
export function NextLessonButton({ book, number }: { book: Book; number: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const finished = book.lessons[number - 1].status === "finished";

  if (number === book.lessons.length) {
    return finished ? <Link href="/progress" className={buttonClass()}>See progress</Link> : null;
  }

  async function next() {
    setBusy(true);
    const to = await goToNextLesson(book.id, number);
    if (to) router.push(lessonPath(book.id, to));
  }

  return (
    <Button variant={finished ? "primary" : "outline"} disabled={!finished} busy={busy} onClick={next}>
      Next lesson
      <ArrowRight className="size-4" aria-hidden />
    </Button>
  );
}
