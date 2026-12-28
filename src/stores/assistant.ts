import { createStore } from "zustand";
import { askTutor, getMessages } from "@/lib/api-client";
import { shownText } from "@/shared/chat";
import type { MessageInput } from "@/shared/inputs";
import type { QuizQuestion } from "@/shared/lesson-schema";
import type { ChatMessage } from "@/shared/types";

/** Quiz questions in the chat come from the lesson. They are not saved and cost nothing. */
export type Message = ChatMessage & { quiz?: QuizQuestion; choice?: number };

type Assistant = {
  open: boolean;
  messages: Message[];
  busy: boolean;
  error: string;
  /** The part of the lesson the next question is about. */
  quote: string;
  setOpen: (open: boolean) => void;
  load: () => Promise<void>;
  setQuote: (quote: string) => void;
  ask: (action: MessageInput["action"], text?: string) => Promise<void>;
  quizMe: (quiz: QuizQuestion[]) => void;
  choose: (id: string, choice: number) => void;
};

/** One store per lesson, so an answer can never land in another lesson's chat. */
export const createAssistant = (bookId: string, number: number) =>
  createStore<Assistant>((set, get) => {
    let count = 0;
    let quizTurn = 0;
    const add = (message: Omit<Message, "id">) => {
      const id = `new-${++count}`;
      set((s) => ({ messages: [...s.messages, { id, ...message }] }));
      return id;
    };
    const change = (id: string, update: (message: Message) => Partial<Message>) =>
      set((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, ...update(m) } : m)) }));

    return {
      open: false,
      messages: [],
      busy: false,
      error: "",
      quote: "",
      setOpen: (open) => set({ open }),
      setQuote: (quote) => set({ quote }),

      async load() {
        const old = await getMessages(bookId, number).catch(() => []);
        set((s) => ({ messages: [...old, ...s.messages.filter((m) => m.id.startsWith("new-"))] }));
      },

      async ask(action, text = "") {
        const { busy, quote } = get();
        if (busy) return;
        const message = { action, text, quote };
        set({ busy: true, error: "", quote: "" });
        add({ from: "me", text: shownText(message) });
        try {
          let answer: string | undefined;
          for await (const part of askTutor(bookId, number, message)) {
            if (answer) change(answer, (m) => ({ text: m.text + part }));
            else answer = add({ from: "assistant", text: part });
          }
        } catch (error) {
          set({ error: (error as Error).message });
        }
        set({ busy: false });
      },

      quizMe(quiz) {
        add({ from: "me", text: "Quiz me" });
        add({ from: "assistant", text: "", quiz: quiz[quizTurn++ % quiz.length] });
      },
      choose: (id, choice) => change(id, () => ({ choice })),
    };
  });

export type AssistantStore = ReturnType<typeof createAssistant>;
