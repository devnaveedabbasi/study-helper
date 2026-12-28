"use client";

import { ExplainForm } from "@/components/lesson/explain-form";
import { Practice } from "@/components/lesson/practice";
import { Loading } from "@/components/ui";
import { useWrittenLesson } from "@/lib/lesson";

export default function ExplainPage() {
  const view = useWrittenLesson();
  if (!view) return <Loading />;
  return <Practice view={view} title="Explain it to me"><ExplainForm view={view} /></Practice>;
}
