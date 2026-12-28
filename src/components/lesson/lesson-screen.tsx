"use client";

import { List, MessageCircle } from "lucide-react";
import { useEffect, useEffectEvent, useState } from "react";
import { generateLesson } from "@/lib/api-client";
import { isWritten } from "@/lib/lesson";
import { useAction } from "@/lib/use-action";
import type { LessonView } from "@/shared/types";
import { createAssistant } from "@/stores/assistant";
import { refresh } from "@/stores/data";
import { AssistantPanel } from "../assistant/assistant-panel";
import { Button, ErrorText } from "../ui";
import { LessonArticle } from "./lesson-article";
import { LessonList } from "./lesson-list";
import { SelectToAsk } from "./select-to-ask";
import { Writing } from "./writing";

export function LessonScreen({ view }: { view: LessonView }) {
  const { book, number, lesson } = view;
  const [assistant] = useState(() => createAssistant(book.id, number));
  const [listOpen, setListOpen] = useState(false);
  const written = isWritten(view);

  const { run: write, busy, error } = useAction(async () => {
    window.scrollTo({ top: 0 });
    await generateLesson(book.id, number, lesson.versions);
    refresh();
  });
  // The first version is written when the lesson is opened.
  const writeFirst = useEffectEvent(() => void write());
  useEffect(() => {
    if (!written) writeFirst();
  }, [written]);

  return (
    <div className="lg:flex">
      <LessonList book={book} number={number} open={listOpen} onClose={() => setListOpen(false)} />
      <main className="min-w-0 flex-1 px-4 pb-24 pt-4 sm:px-6 lg:pt-10">
        <div className="mx-auto max-w-2xl">
          <Button variant="ghost" className="-ml-4 mb-4 lg:hidden" onClick={() => setListOpen(true)}>
            <List className="size-4" aria-hidden />
            Lessons
          </Button>
          {error && (
            <div className="mb-6 space-y-3">
              <ErrorText>{error}</ErrorText>
              <Button variant="outline" onClick={write}>Try again</Button>
            </div>
          )}
          {busy || (!written && !error) ? (
            <Writing number={number} />
          ) : written && (
            <SelectToAsk
              onAsk={(text) => {
                assistant.getState().setOpen(true);
                assistant.getState().setQuote(text);
              }}
            >
              <LessonArticle view={view} onRegenerate={write} />
            </SelectToAsk>
          )}
        </div>
      </main>
      {written && (
        <>
          <AssistantPanel store={assistant} quiz={view.content.quiz} />
          <Button className="fixed bottom-4 right-4 z-20 shadow-lg xl:hidden" onClick={() => assistant.getState().setOpen(true)}>
            <MessageCircle className="size-4" aria-hidden />
            Assistant
          </Button>
        </>
      )}
    </div>
  );
}
