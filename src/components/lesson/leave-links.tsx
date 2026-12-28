import { House } from "lucide-react";
import Link from "next/link";
import { lessonPath } from "@/lib/lesson";
import type { LessonView } from "@/shared/types";
import { buttonClass } from "../ui";

/** The ways out after a practice is done. */
export function LeaveLinks({ view }: { view: LessonView }) {
  return (
    <>
      <Link href={lessonPath(view.book.id, view.number)} className={buttonClass("outline")}>Back to lesson</Link>
      <Link href="/books" className={buttonClass("outline")}>
        <House className="size-4" aria-hidden />
        My books
      </Link>
    </>
  );
}
