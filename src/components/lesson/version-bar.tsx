"use client";

import { RefreshCw } from "lucide-react";
import { updateLesson } from "@/lib/api-client";
import { useAction } from "@/lib/use-action";
import { MAX_VERSIONS } from "@/shared/constants";
import type { LessonView } from "@/shared/types";
import { refresh } from "@/stores/data";
import { Button, ErrorText } from "../ui";

/** Write the lesson again, or go back to an older version. */
export function VersionBar({ view: { book, number, lesson }, onRegenerate }: { view: LessonView; onRegenerate: () => void }) {
  const { run, busy, error } = useAction(async (version: number) => {
    await updateLesson(book.id, number, { version });
    refresh();
  });
  const left = Math.max(0, MAX_VERSIONS - lesson.versions);
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <Button variant="outline" disabled={left === 0 || busy} onClick={onRegenerate}>
        <RefreshCw className="size-4" aria-hidden />
        Regenerate ({left} left)
      </Button>
      {lesson.versions > 1 && (
        <select aria-label="Lesson version" value={lesson.activeVersion} disabled={busy} onChange={(e) => run(Number(e.target.value))}
          className="min-h-10 rounded-md border bg-bg px-3 text-sm">
          {Array.from({ length: lesson.versions }, (_, i) => <option key={i} value={i + 1}>Version {i + 1}</option>)}
        </select>
      )}
      <ErrorText>{error}</ErrorText>
    </div>
  );
}
