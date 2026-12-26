"use client";

import { ChevronDown, List, MessageCircle, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Assistant } from "@/components/assistant";
import { Diagram } from "@/components/diagram";
import { LessonFeedback } from "@/components/lesson-feedback";
import { LessonList } from "@/components/lesson-list";
import { NextLessonButton } from "@/components/next-lesson-button";
import { PhotoFigure } from "@/components/photo-figure";
import { SelectToAsk } from "@/components/select-to-ask";
import { Button, DemoNote, Loading, buttonClass } from "@/components/ui";
import { lessonPath, useLesson } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import { refresh } from "@/lib/use-api";
import { chooseVersion, generateLesson } from "@/mock/api";
import type { LessonView, Text } from "@/mock/types";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Writing({ number }: { number: number }) {
  return (
    <div role="status">
      <p className="font-medium">Writing lesson {number}…</p>
      <p className="mt-1 text-sm text-soft">This takes a few seconds.</p>
      <div aria-hidden className="mt-8 animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded bg-line" />
        {["w-full", "w-11/12", "w-4/5", "w-full", "w-3/5"].map((w, i) => (
          <div key={i} className={`h-4 rounded bg-line ${w}`} />
        ))}
        <div className="h-40 rounded-lg bg-line" />
      </div>
    </div>
  );
}

function Body({ view, onRegenerate }: { view: LessonView; onRegenerate: () => void }) {
  const { book, lesson, number, content, profile, photo, examplePhoto, interview } = view;
  const { language } = profile;
  const t = (text: Text) => pick(text, language);
  const lang = langTag(language);
  const path = lessonPath(book.id, number);
  const versionsLeft = lesson.versions < content.concept.length;

  return (
    <article>
      <p className="text-sm text-soft">
        Lesson {number} of {book.lessons.length} · {content.minutes} min
        {book.source === "pdf" && ` · Pages ${content.pageStart}–${content.pageEnd}`}
      </p>
      <h1 className="mt-2 break-words text-3xl font-semibold tracking-tight">{lesson.title}</h1>
      <p lang={lang} className="mt-3 text-lg text-soft">{t(content.goal)}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button variant="outline" disabled={!versionsLeft} onClick={onRegenerate}>
          <RefreshCw className="size-4" aria-hidden />
          Regenerate
        </Button>
        {lesson.versions > 1 && (
          <select
            aria-label="Lesson version"
            value={lesson.activeVersion}
            onChange={async (e) => {
              await chooseVersion(book.id, number, Number(e.target.value));
              refresh();
            }}
            className="min-h-10 rounded-md border bg-bg px-3 text-sm"
          >
            {Array.from({ length: lesson.versions }, (_, i) => <option key={i} value={i + 1}>Version {i + 1}</option>)}
          </select>
        )}
        {!versionsLeft && <span className="text-sm text-soft">The demo has {content.concept.length} versions.</span>}
      </div>
      {book.demo && <div className="mt-5"><DemoNote /></div>}
      <PhotoFigure photo={photo} language={language} preload className="mt-6" />

      <div lang={lang} className="text-[1.0625rem] leading-7">
        <Section title="Concept">
          <div className="space-y-4">
            {content.concept[lesson.activeVersion - 1].map((p) => <p key={p.en}>{t(p)}</p>)}
          </div>
        </Section>
        <Section title="Think first">
          <p className="rounded-lg bg-tint px-4 py-3">{t(content.think)}</p>
        </Section>
        <Section title="Example">
          <div className="grid items-start gap-5 sm:grid-cols-[2fr_3fr]">
            <PhotoFigure photo={examplePhoto} language={language} small />
            <p>{t(content.examples[profile.interests[0] ?? "business"])}</p>
          </div>
        </Section>
        <Section title="Diagram">
          <Diagram data={content.diagram} language={language} />
        </Section>
        <Section title="Remember it">
          <p className="text-xl font-medium text-brand">{t(content.trick)}</p>
        </Section>
        <Section title="Notes">
          <ul className="list-disc space-y-2 pl-5 marker:text-brand">
            {content.notes.map((n) => <li key={n.en}>{t(n)}</li>)}
          </ul>
        </Section>
        {profile.level === "some" && <Section title="Go deeper"><p>{t(content.deeper)}</p></Section>}
        {interview.length > 0 && (
          <Section title="Interview questions">
            <div className="divide-y border-y">
              {interview.map((q) => (
                <details key={q.question.en} className="group py-3">
                  <summary className="flex list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                    {t(q.question)}
                    <ChevronDown className="size-4 shrink-0 text-soft transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="mt-2 text-soft">{t(q.answer)}</p>
                </details>
              ))}
            </div>
          </Section>
        )}
        {language === "both" && (
          <div lang="en">
            <Section title="English summary">
              <p>{content.notes.map((n) => n.en).join(" ")}</p>
            </Section>
          </div>
        )}
      </div>

      <LessonFeedback bookId={book.id} number={number} lesson={lesson} />

      <div className="mt-8 border-t pt-6">
        <div className="flex flex-wrap gap-3">
          <Link href={`${path}/quiz`} className={buttonClass(lesson.status === "finished" ? "outline" : "primary")}>
            {lesson.status === "finished" ? "Retake quiz" : "Take the quiz"}
          </Link>
          <Link href={`${path}/explain`} className={buttonClass("outline")}>Explain it to me</Link>
          <NextLessonButton book={book} number={number} />
        </div>
        {lesson.status !== "finished" && (
          <p className="mt-3 text-sm text-soft">
            {number < book.lessons.length ? "Finish the quiz to open the next lesson." : "Finish the quiz to complete the course."}
          </p>
        )}
      </div>
    </article>
  );
}

function LessonScreen({ view }: { view: LessonView }) {
  const { book, lesson, number, content, profile } = view;
  const [listOpen, setListOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [selection, setSelection] = useState<{ id: number; text: string } | null>(null);
  const [rewriting, setRewriting] = useState(false);
  const closeChat = useCallback(() => setChatOpen(false), []);
  const unwritten = lesson.versions === 0;

  useEffect(() => {
    if (unwritten) generateLesson(book.id, number).then(refresh);
  }, [unwritten, book.id, number]);

  async function regenerate() {
    setRewriting(true);
    window.scrollTo({ top: 0 });
    await generateLesson(book.id, number);
    refresh();
    setRewriting(false);
  }

  const writing = unwritten || rewriting;
  return (
    <div className="lg:flex">
      <LessonList book={book} number={number} open={listOpen} onClose={() => setListOpen(false)} />
      <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:pt-10">
        <div className="mx-auto max-w-2xl">
          <Button variant="ghost" className="-ml-4 mb-4 lg:hidden" onClick={() => setListOpen(true)}>
            <List className="size-4" aria-hidden />
            Lessons
          </Button>
          {writing ? (
            <Writing number={number} />
          ) : (
            <SelectToAsk
              onAsk={(text) => {
                setSelection((s) => ({ id: (s?.id ?? 0) + 1, text }));
                setChatOpen(true);
              }}
            >
              <Body view={view} onRegenerate={regenerate} />
            </SelectToAsk>
          )}
        </div>
      </main>
      {!unwritten && (
        <>
          <Assistant contentId={content.id} language={profile.language} open={chatOpen} onClose={closeChat} selection={selection} />
          <Button className="fixed bottom-4 right-4 z-20 shadow-lg xl:hidden" onClick={() => setChatOpen(true)}>
            <MessageCircle className="size-4" aria-hidden />
            Assistant
          </Button>
        </>
      )}
    </div>
  );
}

export default function LessonPage() {
  const view = useLesson();
  if (!view) return <Loading />;
  return <LessonScreen key={view.lesson.id} view={view} />;
}
