"use client";

import { Practice } from "@/components/lesson/practice";
import { QuizCard } from "@/components/lesson/quiz-card";
import { Loading } from "@/components/ui";
import { useWrittenLesson } from "@/lib/lesson";

export default function QuizPage() {
  const view = useWrittenLesson();
  if (!view) return <Loading />;
  return <Practice view={view} title="Quiz"><QuizCard key={view.lesson.id} view={view} /></Practice>;
}
