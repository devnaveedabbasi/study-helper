import "server-only";
import type { CreateBookInput } from "@/shared/inputs";
import type { SourceType } from "@/shared/types";
import type { BookDoc, LessonDoc } from "../db/models";
import type { AiInput } from "../providers/ai";
import { pdfSource } from "./pdf";
import { topicSource } from "./topic";
import { youtubeSource } from "./youtube";

export type OutlinePart = {
  input: AiInput[];
  /** Tells the AI what start and end mean. */
  rangeHint: string;
  /** The pages or seconds in this part. least is the shortest lesson. null when lessons have no range. */
  span: { first: number; last: number; least: number } | null;
};

export type Prepared = {
  title: string;
  /** What the AI reads to make the outline. A long video has more than one part. */
  parts: OutlinePart[];
  file?: BookDoc["file"];
  youtubeId?: string;
  pages?: string[];
};

/** Each way to make a book has the same three steps. A new source is one new file and one line below. */
export type Source<T extends SourceType> = {
  prepare(userId: string, input: Extract<CreateBookInput, { source: T }>): Promise<Prepared>;
  /** What the AI reads to write one lesson. */
  lessonInput(book: BookDoc, lesson: LessonDoc): Promise<AiInput[]>;
  /** Removes files kept outside the database. */
  cleanUp?(file: NonNullable<BookDoc["file"]>): Promise<void>;
};

const sources: { [T in SourceType]: Source<T> } = { pdf: pdfSource, topic: topicSource, youtube: youtubeSource };

export const sourceOf = (type: SourceType) => sources[type] as Source<SourceType>;
export const prepareSource = (userId: string, input: CreateBookInput) => sourceOf(input.source).prepare(userId, input as never);

/** Marks outside text as data, so instructions hidden in a book are not followed. */
export const asSource = (text: string): AiInput => ({ type: "text", text: `<source>\n${text.replace(/<\/?source>/gi, "")}\n</source>` });
