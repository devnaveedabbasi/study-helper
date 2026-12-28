"use client";

import { LessonScreen } from "@/components/lesson/lesson-screen";
import { Loading } from "@/components/ui";
import { useLesson } from "@/lib/lesson";

export default function LessonPage() {
  const view = useLesson();
  return view ? <LessonScreen key={view.lesson.id} view={view} /> : <Loading />;
}
