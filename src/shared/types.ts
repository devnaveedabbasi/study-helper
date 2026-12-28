import type { Interest, Profile } from "./inputs";
import type { LessonContent, Text } from "./lesson-schema";

/** What the API sends to the screens. */

export type User = { name: string; email: string; profile: Profile; onboarded: boolean };

export type SourceType = "pdf" | "topic" | "youtube";
/** Pages of a PDF or seconds of a video. */
export type Range = { start: number; end: number };
export type LessonStatus = "locked" | "open" | "finished";

export type LessonItem = { id: string; title: string; summary: string; range: Range | null; status: LessonStatus };
export type Book = {
  id: string;
  title: string;
  source: SourceType;
  youtubeId: string | null;
  status: "outline" | "active";
  lessons: LessonItem[];
};

export type Photo = { src: string; alt: string; credit: { title: string; author: string; license: string; licenseUrl: string; page: string } };

export type Answer = { topic: string; question: Text; answer: Text; correct: boolean };

export type LessonView = {
  book: Book;
  lesson: LessonItem & { versions: number; activeVersion: number; helpful: boolean | null; reported: boolean };
  number: number;
  /** null until the lesson is written. */
  content: LessonContent | null;
  photo: Photo | null;
  /** The interest used for the example. */
  interest: Interest | null;
  lastAttempt: Answer[] | null;
};

export type ChatMessage = { id: string; from: "me" | "assistant"; text: string };

type Place = { bookId: string; number: number };
export type Progress = {
  lessonsDone: number;
  lessonsTotal: number;
  averageScore: number | null;
  scores: (Place & { bookTitle: string; title: string; percent: number })[];
  weakTopics: (Place & { topic: string; lessonTitle: string })[];
  streak: number;
  week: { day: string; done: boolean }[];
  dueToday: number;
};

export type ReviewCard = { id: string; lessonTitle: string; front: Text; back: Text };
export type ReviewDeck = { due: ReviewCard[]; all: ReviewCard[]; later: number };

export type ExamPlan = {
  bookId: string;
  bookTitle: string;
  date: string;
  daysLeft: number;
  days: { date: string; lessons: { number: number; title: string }[]; final: boolean }[];
};
