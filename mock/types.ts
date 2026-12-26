/** Shapes shared by the screens and the mock API. The real backend should return the same shapes. */

export type Language = "en" | "roman_ur" | "both";
export type Interest = "cricket" | "gaming" | "cooking" | "business";
export type Occupation = "student" | "developer" | "teacher" | "shopkeeper";
export type Level = "new" | "some";

/** The same text in simple English and Roman Urdu. */
export type Text = { en: string; ur: string };

export type User = { name: string; email: string };

export type Profile = {
  occupation: Occupation | null;
  interests: Interest[];
  level: Level;
  language: Language;
};

export type Photo = {
  src: string;
  caption: Text;
  credit: { title: string; author: string; license: string; licenseUrl: string; page: string };
};

export type DiagramIcon = "user" | "stranger" | "internet" | "server" | "image" | "cpu" | "pause" | "trash" | "shield" | "file" | "lock";

/** A drawing on a 680-wide canvas. x and y are the center of each box. */
export type Diagram =
  | {
      type: "map";
      caption: Text;
      height: number;
      groups: { label: string; x: number; y: number; w: number; h: number }[];
      nodes: { id: string; icon: DiagramIcon; label: string; note?: Text; x: number; y: number }[];
      edges: { from: string; to: string; label?: string; blocked?: boolean; bothWays?: boolean }[];
    }
  | { type: "bars"; caption: Text; bars: { label: string; value: number; note: Text }[] };

export type InterviewQuestion = { question: Text; answer: Text };

export type QuizQuestion = {
  id: string;
  topic: string;
  question: Text;
  options: Text[];
  correct: number;
  reason: Text;
};

export type KeyIdea = { term: string; words: string[]; meaning: Text };

export type LessonContent = {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  pageStart: number;
  pageEnd: number;
  goal: Text;
  /** One entry per version. Regenerate moves to the next one. */
  concept: Text[][];
  think: Text;
  examples: Record<Interest, Text>;
  diagram: Diagram;
  trick: Text;
  notes: Text[];
  deeper: Text;
  ideas: KeyIdea[];
  quiz: QuizQuestion[];
};

export type Answer = { questionId: string; choice: number; correct: boolean };
export type Attempt = { at: string; answers: Answer[] };

export type LessonStatus = "locked" | "open" | "finished";

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  contentId: string;
  status: LessonStatus;
  /** 0 means the lesson has not been written yet. */
  versions: number;
  activeVersion: number;
  lastAttempt: Attempt | null;
  helpful?: boolean;
  report?: string;
};

export type Book = {
  id: string;
  title: string;
  source: "pdf" | "topic" | "youtube";
  prompt: string;
  status: "outline" | "active";
  /** True when the course reuses the sample lessons. */
  demo: boolean;
  lessons: Lesson[];
};

/** A book as shown in My books. */
export type BookCard = Book & { cover: Photo };

export type OutlineItem = Pick<Lesson, "id" | "title" | "summary" | "contentId">;

export type LessonView = {
  book: Book;
  lesson: Lesson;
  number: number;
  content: LessonContent;
  photo: Photo;
  examplePhoto: Photo;
  interview: InterviewQuestion[];
  profile: Profile;
};

export type AssistantAction = "ask" | "selection" | "example" | "again" | "quiz";
export type AssistantReply = { text: string; quiz?: QuizQuestion };

export type ExplainFeedback = { right: KeyIdea[]; missing: KeyIdea[] };

export type Progress = {
  lessonsDone: number;
  lessonsTotal: number;
  averageScore: number | null;
  scores: { bookId: string; bookTitle: string; number: number; title: string; percent: number }[];
  weakTopics: { topic: string; bookId: string; number: number; lessonTitle: string }[];
  /** Days in a row with a quiz or revision. */
  streak: number;
  week: { day: string; done: boolean }[];
  dueToday: number;
};

/** A question to repeat after 1, 3 and 7 days. */
export type Review = { id: string; bookId: string; lessonId: string; questionId: string; step: number; due: string };

export type ReviewCard = { id: string; topic: string; lessonTitle: string; front: Text; back: Text };
export type ReviewDeck = { due: ReviewCard[]; all: ReviewCard[]; later: number; language: Language };

export type Exam = { bookId: string; date: string };
export type ExamPlan = Exam & {
  bookTitle: string;
  daysLeft: number;
  days: { date: string; lessons: { number: number; title: string }[]; final: boolean }[];
};
