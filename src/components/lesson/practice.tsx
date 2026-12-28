import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { lessonPath } from "@/lib/lesson";
import type { LessonView } from "@/shared/types";

/** Shared frame for Explain, Quiz and Result. */
export function Practice({ view, title, children }: { view: LessonView; title: string; children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 sm:py-10">
      <Link href={lessonPath(view.book.id, view.number)} className="inline-flex min-h-10 items-center gap-2 text-sm text-soft hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden />
        {view.lesson.title}
      </Link>
      <h1 className="mb-6 mt-4 text-2xl font-semibold tracking-tight">{title}</h1>
      {children}
    </main>
  );
}
