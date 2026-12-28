import { addDays, daysBetween } from "./dates";
import type { ExamPlan } from "./types";

/** A missed question comes back after 1 day, then 3, then 7. */
const GAPS = [1, 3, 7];

/** The next review, or null when the question is learned. */
export function nextReview(step: number, knew: boolean, today: string): { step: number; due: string } | null {
  const next = knew ? step + 1 : 0;
  return next < GAPS.length ? { step: next, due: addDays(today, GAPS[next]) } : null;
}

/** Spreads the lessons over the days left. The last day before the exam is only for revision. */
export function planDays(today: string, examDate: string, lessons: { number: number; title: string }[]): Pick<ExamPlan, "daysLeft" | "days"> {
  const daysLeft = Math.max(0, daysBetween(today, examDate));
  const days: ExamPlan["days"] = Array.from({ length: daysLeft }, (_, i) => ({ date: addDays(today, i), lessons: [], final: i === daysLeft - 1 }));
  const studyDays = Math.max(1, daysLeft - 1);
  if (daysLeft) lessons.forEach((lesson, i) => days[Math.floor((i * studyDays) / Math.max(lessons.length, studyDays))].lessons.push(lesson));
  return { daysLeft, days };
}

/** Days in a row. Today counts once something is done, so an unfinished day does not break it. */
export function streakLength(days: Set<string>, today: string): number {
  let count = 0;
  for (let day = days.has(today) ? today : addDays(today, -1); days.has(day); day = addDays(day, -1)) count += 1;
  return count;
}
