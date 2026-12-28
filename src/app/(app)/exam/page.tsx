"use client";

import { ExamForm } from "@/components/study/exam-form";
import { ExamSchedule } from "@/components/study/exam-schedule";
import { Empty, Loading } from "@/components/ui";
import { getBooks, getExamPlan } from "@/lib/api-client";
import { useApi } from "@/lib/use-api";

export default function ExamPage() {
  const plan = useApi("exam", getExamPlan);
  const books = useApi("books", getBooks);
  if (plan === undefined || !books) return <Loading />;
  if (plan) return <ExamSchedule plan={plan} />;
  const active = books.filter((b) => b.status === "active");
  if (active.length === 0) return <Empty title="Exam plan" intro="Add a book and approve its outline first." href="/books" label="Go to my books" />;
  return <ExamForm books={active} />;
}
