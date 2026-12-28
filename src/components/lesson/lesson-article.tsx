import Link from "next/link";
import { lessonPath, type WrittenView } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import type { LessonView } from "@/shared/types";
import { useLanguage } from "@/stores/session";
import { buttonClass } from "../ui";
import { LessonBody } from "./lesson-body";
import { LessonFeedback } from "./lesson-feedback";
import { NextLessonButton } from "./next-lesson-button";
import { PhotoFigure } from "./photo-figure";
import { VersionBar } from "./version-bar";

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Tells the student where the lesson comes from. */
function Origin({ view: { book, lesson } }: { view: LessonView }) {
  const { range } = lesson;
  if (book.source === "topic") return " · Written from general AI knowledge";
  if (!range) return null;
  if (book.source === "pdf") return ` · ${range.start === range.end ? `Page ${range.start}` : `Pages ${range.start}–${range.end}`}`;
  return (
    <>
      {" · "}
      <a href={`https://www.youtube.com/watch?v=${book.youtubeId}&t=${range.start}s`} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">
        Watch from {clock(range.start)}
      </a>
    </>
  );
}

export function LessonArticle({ view, onRegenerate }: { view: WrittenView; onRegenerate: () => void }) {
  const { book, lesson, number, content, photo } = view;
  const language = useLanguage();
  const path = lessonPath(book.id, number);
  const finished = lesson.status === "finished";

  return (
    <article>
      <p className="text-sm text-soft">
        Lesson {number} of {book.lessons.length} · {content.minutes} min
        <Origin view={view} />
      </p>
      <h1 className="mt-2 break-words text-3xl font-semibold tracking-tight">{lesson.title}</h1>
      <p lang={langTag(language)} className="mt-3 text-lg text-soft">{pick(content.goal, language)}</p>
      <VersionBar view={view} onRegenerate={onRegenerate} />
      {photo && <PhotoFigure photo={photo} preload className="mt-6" />}
      <LessonBody content={content} interest={view.interest} />
      <LessonFeedback view={view} />
      <div className="mt-8 border-t pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`${path}/quiz`} className={buttonClass(finished ? "outline" : "primary")}>{finished ? "Retake quiz" : "Take the quiz"}</Link>
          <Link href={`${path}/explain`} className={buttonClass("outline")}>Explain it to me</Link>
          <NextLessonButton book={book} number={number} />
        </div>
        {!finished && (
          <p className="mt-3 text-sm text-soft">
            {number < book.lessons.length ? "Finish the quiz to open the next lesson." : "Finish the quiz to complete the course."}
          </p>
        )}
      </div>
    </article>
  );
}
