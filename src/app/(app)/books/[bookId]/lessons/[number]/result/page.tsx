"use client";

import { QuizResult } from "@/components/lesson/quiz-result";
import { Loading } from "@/components/ui";
import { lessonPath, useWrittenLesson } from "@/lib/lesson";
import { useRedirect } from "@/lib/use-redirect";

export default function ResultPage() {
  const view = useWrittenLesson();
  useRedirect(view && !view.lastAttempt ? `${lessonPath(view.book.id, view.number)}/quiz` : null);
  return view?.lastAttempt ? <QuizResult view={view} answers={view.lastAttempt} /> : <Loading />;
}
