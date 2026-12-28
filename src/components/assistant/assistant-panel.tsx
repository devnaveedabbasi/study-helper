"use client";

import clsx from "clsx";
import { SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "zustand";
import { CHAT_LABELS } from "@/shared/constants";
import type { QuizQuestion } from "@/shared/lesson-schema";
import type { AssistantStore } from "@/stores/assistant";
import { useLanguage } from "@/stores/session";
import { Button, ErrorText, IconButton, inputClass } from "../ui";
import { ChatMessage } from "./chat-message";

const quickClass = "min-h-9 rounded-md border px-2.5 text-sm hover:bg-panel disabled:opacity-50";

/** Side panel on wide screens, bottom sheet on smaller ones. */
export function AssistantPanel({ store, quiz }: { store: AssistantStore; quiz: QuizQuestion[] }) {
  const { open, messages, busy, error, quote, setOpen, setQuote, load, ask, quizMe, choose } = useStore(store);
  const language = useLanguage();
  const [draft, setDraft] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const question = useRef<HTMLInputElement>(null);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, busy]);

  useEffect(() => {
    if (quote) question.current?.focus();
  }, [quote, open]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open, setOpen]);

  return (
    <>
      {open && <div onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/40 xl:hidden" />}
      <aside
        aria-label="Assistant"
        className={clsx(
          "flex-col bg-bg xl:sticky xl:inset-auto xl:top-14 xl:z-0 xl:flex xl:h-[calc(100dvh-3.5rem)] xl:w-80 xl:rounded-none xl:border-y-0 xl:border-l",
          open ? "fixed inset-x-0 bottom-0 z-50 flex h-[75dvh] rounded-t-xl border-t md:left-auto md:w-96" : "hidden",
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b px-4">
          <h2 className="font-medium">Assistant</h2>
          <IconButton label="Close assistant" onClick={() => setOpen(false)} className="xl:hidden">
            <X className="size-5" aria-hidden />
          </IconButton>
        </div>

        <div ref={list} role="log" aria-label="Chat" aria-busy={busy} tabIndex={0} className="flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
          {messages.length === 0 && <p className="text-soft">Ask about this lesson, or select any line in it and press Ask to write a question about it.</p>}
          {messages.map((m) => <ChatMessage key={m.id} message={m} language={language} onChoose={(choice) => choose(m.id, choice)} />)}
          {busy && messages.at(-1)?.from === "me" && <p role="status" className="animate-pulse text-soft">Thinking…</p>}
          <ErrorText>{error}</ErrorText>
        </div>

        <div className="shrink-0 space-y-3 border-t p-4">
          {quote && (
            <div className="flex items-start gap-1 rounded-md bg-tint pl-3 text-sm">
              <p className="line-clamp-3 min-w-0 flex-1 break-words py-2">{quote}</p>
              <IconButton label="Remove selected text" onClick={() => setQuote("")}>
                <X className="size-4" aria-hidden />
              </IconButton>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {(["example", "again"] as const).map((action) => (
              <button key={action} type="button" disabled={busy} onClick={() => ask(action)} className={quickClass}>{CHAT_LABELS[action]}</button>
            ))}
            <button type="button" disabled={busy} onClick={() => quizMe(quiz)} className={quickClass}>Quiz me</button>
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const text = draft.trim();
              if (!text || busy) return;
              setDraft("");
              ask("ask", text);
            }}
          >
            <input ref={question} aria-label="Your question" value={draft} maxLength={600} onChange={(e) => setDraft(e.target.value)} placeholder={quote ? "Ask about this text" : "Ask a question"} className={inputClass} />
            <Button type="submit" aria-label="Send" title="Send" disabled={busy || !draft.trim()} className="shrink-0">
              <SendHorizontal className="size-4" aria-hidden />
            </Button>
          </form>
          <p className="text-xs text-soft">AI can make mistakes. Check important facts.</p>
        </div>
      </aside>
    </>
  );
}
