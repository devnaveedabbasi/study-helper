import "server-only";
import { extractText, getDocumentProxy } from "unpdf";
import { Pages, type BookDoc, type LessonDoc } from "../db/models";
import { badRequest } from "../http/errors";
import { deleteFile, readFile } from "../providers/storage";
import { asSource, type Source } from "./index";

const MAX_PAGES = 1000;
const OUTLINE_CHARS = 200_000;
const LESSON_CHARS = 100_000;
const PAGES_FOR_NEW_LESSON = 10;

type Page = { number: number; text: string };

/** Gives every page a fair part of the space. */
export function joinPages(pages: Page[], maxChars: number): string {
  const each = Math.floor(maxChars / Math.max(1, pages.length));
  return pages.map((p) => `[Page ${p.number}]\n${p.text.slice(0, each)}`).join("\n\n");
}

/** Pages that mention the words of a title most often. For lessons the user added by hand. */
export function pagesAbout(title: string, pages: Page[], count: number): Page[] {
  const words = [...new Set(title.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [])];
  const score = (text: string) => words.reduce((sum, w) => sum + Math.min(5, text.toLowerCase().split(w).length - 1), 0);
  return pages
    .map((page) => ({ page, score: score(page.text) }))
    .sort((a, b) => b.score - a.score || a.page.number - b.page.number)
    .slice(0, count)
    .map((x) => x.page)
    .sort((a, b) => a.number - b.number);
}

async function readPages(bytes: Uint8Array): Promise<string[]> {
  let result: { totalPages: number; text: string[] };
  try {
    result = await extractText(await getDocumentProxy(bytes), { mergePages: false });
  } catch {
    throw badRequest("We could not read this PDF. It may be damaged or locked with a password.");
  }
  if (result.totalPages > MAX_PAGES) throw badRequest(`Choose a book with at most ${MAX_PAGES} pages.`);
  const text = result.text.map((t) => t.replace(/\s+/g, " ").trim());
  const average = text.reduce((sum, t) => sum + t.length, 0) / Math.max(1, text.length);
  if (average < 40) throw badRequest("This PDF has no text we can read. It looks like a scan.");
  return text;
}

async function lessonPages(book: BookDoc, lesson: LessonDoc): Promise<Page[]> {
  const { range } = lesson;
  const filter = range ? { bookId: book._id, number: { $gte: range.start, $lte: range.end } } : { bookId: book._id };
  const pages = await Pages.find(filter).sort({ number: 1 }).select("number text -_id").lean();
  return range ? pages : pagesAbout(lesson.title, pages, PAGES_FOR_NEW_LESSON);
}

export const pdfSource: Source<"pdf"> = {
  async prepare(userId, { title, publicId }) {
    const bytes = await readFile(userId, publicId);
    const size = bytes.length;
    try {
      const pages = await readPages(bytes);
      return {
        title,
        parts: [{
          input: [asSource(joinPages(pages.map((text, i) => ({ number: i + 1, text })), OUTLINE_CHARS))],
          rangeHint: `start and end are page numbers from the [Page n] marks, from 1 to ${pages.length}. Skip covers, contents and index pages.`,
          span: { first: 1, last: pages.length, least: 0 },
        }],
        file: { publicId, bytes: size, pageCount: pages.length },
        pages,
      };
    } catch (error) {
      await deleteFile(publicId).catch(() => undefined);
      throw error;
    }
  },
  async lessonInput(book, lesson) {
    return [asSource(joinPages(await lessonPages(book, lesson), LESSON_CHARS))];
  },
  async cleanUp(file) {
    if (file.publicId) await deleteFile(file.publicId);
  },
};
