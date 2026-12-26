"use client";

import clsx from "clsx";
import { SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { langTag, pick } from "@/lib/text";
import { askAssistant } from "@/mock/api";
import type { AssistantAction, Language, QuizQuestion } from "@/mock/types";
import { Button, IconButton, inputClass } from "./ui";

type Message = { id: number; from: "me" | "assistant"; text: string; quiz?: QuizQuestion; choice?: number };

const QUICK: { action: AssistantAction; label: string }[] = [
  { action: "example", label: "Give an example" },
  { action: "again", label: "Explain again" },
  { action: "quiz", label: "Quiz me" },
];

function QuizReply({ message, language, onPick }: { message: Message; language: Language; onPick: (choice: number) => void }) {
  const { quiz, choice } = message;
  if (!quiz) return null;
  const answered = choice !== undefined;
  return (
    <div className="mt-3 space-y-2">
      {quiz.options.map((option, i) => (
        <button
          key={i}
          type="button"
          disabled={answered}
          onClick={() => onPick(i)}
          className={clsx(
            "block w-full rounded-md border bg-bg px-3 py-2 text-left",
            !answered && "hover:border-brand",
            answered && i === quiz.correct && "border-brand font-medium",
            answered && i === choice && i !== quiz.correct && "border-bad text-bad",
          )}
        >
          {pick(option, language)}
        </button>
      ))}
      {answered && <p><strong>{choice === quiz.correct ? "Correct. " : "Not quite. "}</strong>{pick(quiz.reason, language)}</p>}
    </div>
  );
}

/** Side panel on wide screens, bottom sheet on smaller ones. */
export function Assistant({ contentId, language, open, onClose, selection }: {
  contentId: string;
  language: Language;
  open: boolean;
  onClose: () => void;
  /** Text the reader picked in the lesson. A new id asks a new question. */
  selection: { id: number; text: string } | null;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");
  const turns = useRef<Partial<Record<AssistantAction, number>>>({});
  const nextId = useRef(0);
  const asked = useRef(0);
  const list = useRef<HTMLDivElement>(null);

  async function send(action: AssistantAction, shown: string, text?: string) {
    const turn = turns.current[action] ?? 0;
    turns.current[action] = turn + 1;
    setMessages((m) => [...m, { id: ++nextId.current, from: "me", text: shown }]);
    setBusy(true);
    const reply = await askAssistant({ contentId, action, text, turn });
    setMessages((m) => [...m, { id: ++nextId.current, from: "assistant", ...reply }]);
    setBusy(false);
  }

  useEffect(() => {
    if (!selection || asked.current === selection.id) return;
    asked.current = selection.id;
    send("selection", `“${selection.text}”`, selection.text);
  });

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, busy]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open, onClose]);

  return (
    <>
      {open && <div onClick={onClose} className="fixed inset-0 z-40 bg-black/40 xl:hidden" />}
      <aside
        aria-label="Assistant"
        className={clsx(
          "flex-col bg-bg xl:sticky xl:inset-auto xl:top-14 xl:z-0 xl:flex xl:h-[calc(100dvh-3.5rem)] xl:w-80 xl:rounded-none xl:border-y-0 xl:border-l",
          open
            ? "fixed inset-x-0 bottom-0 z-50 flex h-[75dvh] rounded-t-xl border-t md:left-auto md:w-96"
            : "hidden",
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b px-4">
          <h2 className="font-medium">Assistant</h2>
          <IconButton label="Close assistant" onClick={onClose} className="xl:hidden">
            <X className="size-5" aria-hidden />
          </IconButton>
        </div>

        <div ref={list} role="log" aria-label="Chat" className="flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed">
          {messages.length === 0 && <p className="text-soft">Ask about this lesson, or select any line in it and press Ask.</p>}
          {messages.map((m) => (
            <div
              key={m.id}
              lang={m.from === "assistant" ? langTag(language) : undefined}
              className={clsx("whitespace-pre-line break-words", m.from === "me" ? "ml-8 rounded-lg bg-tint px-3 py-2" : "mr-2")}
            >
              {m.text}
              <QuizReply
                message={m}
                language={language}
                onPick={(choice) => setMessages((all) => all.map((x) => (x.id === m.id ? { ...x, choice } : x)))}
              />
            </div>
          ))}
          {busy && <p role="status" className="animate-pulse text-soft">Thinking…</p>}
        </div>

        <div className="shrink-0 space-y-3 border-t p-4">
          <div className="flex flex-wrap gap-2">
            {QUICK.map((q) => (
              <button key={q.action} type="button" disabled={busy} onClick={() => send(q.action, q.label)}
                className="min-h-9 rounded-md border px-2.5 text-sm hover:bg-panel disabled:opacity-50">
                {q.label}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const text = draft.trim();
              if (!text || busy) return;
              setDraft("");
              send("ask", text, text);
            }}
          >
            <input aria-label="Your question" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask a question" className={inputClass} />
            <Button type="submit" aria-label="Send" title="Send" disabled={busy || !draft.trim()} className="shrink-0">
              <SendHorizontal className="size-4" aria-hidden />
            </Button>
          </form>
          <p className="text-xs text-soft">Demo replies, not real AI.</p>
        </div>
      </aside>
    </>
  );
}
