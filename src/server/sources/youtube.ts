import "server-only";
import { MAX_VIDEO_HOURS } from "@/shared/constants";
import { youtubeId } from "@/shared/youtube";
import { Lessons, type LessonDoc } from "../db/models";
import { badRequest } from "../http/errors";
import type { AiInput } from "../providers/ai";
import type { OutlinePart, Source } from "./index";

/** The AI loses its place in very long videos, so it watches one hour at a time. */
const PART = 3600;
/** A shorter rest at the end joins the part before it. */
const SMALL_REST = 600;

const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const clip = (id: string, start: number, end: number): AiInput => ({ type: "video", url: watchUrl(id), start, end });
const get = (url: string) => fetch(url, { signal: AbortSignal.timeout(10_000) }).catch(() => null);

async function videoTitle(id: string): Promise<string> {
  const response = await get(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(watchUrl(id))}`);
  if (!response?.ok) throw badRequest("We could not open this video. Check that it is public.");
  return ((await response.json()) as { title: string }).title.slice(0, 120);
}

/** YouTube has no simple way to ask for the length, so we read it from the video page. Without it, only the first hour is used. */
async function videoSeconds(id: string): Promise<number> {
  const page = await (await get(watchUrl(id)))?.text().catch(() => "");
  const seconds = Number(/"lengthSeconds":"(\d+)"/.exec(page ?? "")?.[1]);
  return Math.min(seconds || PART, MAX_VIDEO_HOURS * 3600);
}

export function videoParts(seconds: number): { first: number; last: number }[] {
  const count = Math.max(1, Math.ceil((seconds - SMALL_REST) / PART));
  return Array.from({ length: count }, (_, i) => ({ first: i * PART, last: i === count - 1 ? seconds : (i + 1) * PART }));
}

/** A lesson the user added has no place in the video, so it gets the part around its neighbours. */
async function aroundNeighbours(lesson: LessonDoc): Promise<{ start: number; end: number }> {
  const all = await Lessons.find({ bookId: lesson.bookId }).sort({ position: 1 }).select("position range").lean();
  const placed = all.filter((l) => l.range);
  const before = placed.findLast((l) => l.position < lesson.position) ?? placed[0];
  const after = placed.find((l) => l.position > lesson.position) ?? before;
  return { start: before?.range?.start ?? 0, end: after?.range?.end ?? PART };
}

export const youtubeSource: Source<"youtube"> = {
  async prepare(_userId, { url }) {
    const id = youtubeId(url)!;
    const [title, seconds] = await Promise.all([videoTitle(id), videoSeconds(id)]);
    const parts = videoParts(seconds);
    return {
      title,
      youtubeId: id,
      parts: parts.map(({ first, last }, i): OutlinePart => ({
        input: [clip(id, first, last)],
        rangeHint: `start and end are seconds. The lessons cover this video in order, without gaps, and each one is about 5 to 15 minutes of it. Join short topics that belong together into one lesson. Skip ads, greetings and requests to subscribe.${
          parts.length > 1 ? ` This is part ${i + 1} of ${parts.length} of a long video. It runs from second ${first} to ${last}. Plan only what is taught in this part.` : ""
        }`,
        span: { first, last, least: 1 },
      })),
    };
  },
  async lessonInput(book, lesson) {
    const { start, end } = lesson.range ? { start: lesson.range.start ?? 0, end: lesson.range.end ?? 0 } : await aroundNeighbours(lesson);
    if (end <= start) throw badRequest("We have no part of the video for this lesson. Make this book again to use the whole video.");
    return [clip(book.youtubeId!, start, end)];
  },
};
