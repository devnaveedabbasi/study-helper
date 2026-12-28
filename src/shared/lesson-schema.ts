import { z } from "zod";

/** The shape Gemini must return. Also used to check its answer before saving. */

/** Arabic and Devanagari letters. Models sometimes mix them into Roman Urdu. */
const OTHER_SCRIPT = /[\u0600-\u06FF\u0900-\u097F]/;
const roman = z.string().trim().refine((t) => !OTHER_SCRIPT.test(t), "is not in Latin letters");

const text = z.object({
  en: z.string().trim().min(1).describe("Simple English"),
  ur: roman.min(1).describe("Roman Urdu in Latin letters, technical terms stay in English"),
});
/** A small note in a diagram may stay empty. */
const note = z.object({ en: z.string().trim(), ur: roman });

export const DIAGRAM_ICONS = [
  "user", "stranger", "internet", "server", "database", "image", "cpu", "pause", "trash", "shield", "file", "lock",
  "book", "idea", "money", "clock", "code", "message", "people", "place", "nature", "gear", "check", "box",
] as const;

const diagram = z.object({
  type: z.enum(["map", "bars"]).describe("map for a process or relation, bars only when the source has real numbers to compare"),
  caption: text,
  nodes: z.array(z.object({
    id: z.string(),
    icon: z.enum(DIAGRAM_ICONS),
    label: z.string().describe("At most 16 characters, English"),
    note: note.describe("At most 30 characters each"),
    column: z.number().int().min(0).max(2).describe("0 is left, 2 is right"),
    group: z.string().describe("Name of the box around related nodes in the same column, or empty"),
  })).max(9).describe("For map: 3 to 9 nodes, at most 3 in one column. For bars: empty"),
  edges: z.array(z.object({
    from: z.string(),
    to: z.string().describe("A node in a later column"),
    label: z.string().describe("At most 12 characters, or empty"),
    blocked: z.boolean().describe("True when this path is stopped or not allowed"),
    bothWays: z.boolean(),
  })).max(12),
  bars: z.array(z.object({ label: z.string(), value: z.number().min(0), unit: z.string(), note })).max(6)
    .describe("For bars: 2 to 6 items. For map: empty"),
});

const question = z.object({
  topic: z.string().describe("Short English topic name"),
  question: text,
  options: z.array(text).min(3).max(3),
  correct: z.number().int().min(0).max(2).describe("Index of the right option"),
  reason: text.describe("Why the right option is right"),
});

export const lessonSchema = z.object({
  minutes: z.number().int().min(1).max(30),
  goal: text.describe("One sentence"),
  concept: z.array(text.extend({
    title: z.string().describe("What this step answers, at most 6 simple English words"),
    code: z.string().describe("The exact command or code shown in the source for this step. Empty when there is none or an earlier step already has it"),
  })).min(2).max(6).describe("The explanation, step by step, best 3 to 5. Every step has 2 to 4 full sentences in each language: what it is, why it is needed, how it works"),
  think: text.describe("One question that makes the reader think"),
  example: text.describe("A real-life example"),
  exampleUsesInterest: z.boolean().describe("True only when the example is about the interest of the student"),
  diagram,
  trick: text.describe("One short line to remember the idea"),
  notes: z.array(text).min(2).max(5).describe("Best 3 to 5"),
  deeper: text.describe("One extra detail for readers who know a little"),
  ideas: z.array(z.object({ term: z.string(), meaning: text })).min(2).max(5).describe("Key terms"),
  interview: z.array(z.object({ question: text, answer: text })).max(3),
  quiz: z.array(question).min(3).max(5),
  photoTitle: z.string().describe("Title of an English Wikipedia article about one real object or place in this lesson, whose main photo would help. Never a person. Empty if none fits"),
});

export const outlineSchema = z.object({
  title: z.string().trim().min(1).describe("Short course title"),
  lessons: z.array(z.object({
    title: z.string().trim().min(1).describe("At most 60 characters"),
    summary: z.string().describe("One short sentence"),
    start: z.number().int().min(0).describe("First page, or first second of a video. 0 for a topic"),
    end: z.number().int().min(0).describe("Last page, or last second of a video. 0 for a topic"),
  })).min(1).max(25),
});

export const explainSchema = z.object({
  right: z.array(z.object({ term: z.string(), meaning: text })).max(6).describe("Ideas the student explained correctly"),
  missing: z.array(z.object({ term: z.string(), meaning: text })).max(6).describe("Ideas that are missing or wrong, with the correct meaning"),
});

export type Text = z.infer<typeof text>;
export type Diagram = z.infer<typeof diagram>;
export type AiLesson = z.infer<typeof lessonSchema>;
export type AiOutline = z.infer<typeof outlineSchema>;
export type KeyIdea = AiLesson["ideas"][number];
export type ExplainFeedback = z.infer<typeof explainSchema>;
/** Lessons written before December 28, 2026 have no title and code here. */
export type ConceptStep = AiLesson["concept"][number];
/** Saved questions get an id, so wrong answers can come back later. */
export type QuizQuestion = z.infer<typeof question> & { id: string };
export type LessonContent = Omit<AiLesson, "quiz" | "photoTitle" | "exampleUsesInterest"> & { quiz: QuizQuestion[] };
