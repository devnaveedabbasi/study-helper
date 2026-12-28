import { createStore } from "zustand";
import { saveOutline } from "@/lib/api-client";
import type { Book } from "@/shared/types";

export type OutlineItem = Pick<Book["lessons"][number], "id" | "title" | "summary">;
type Outline = {
  items: OutlineItem[];
  status: "saved" | "waiting" | "saving" | "failed";
  rename: (id: string, title: string) => void;
  move: (from: number, to: number) => void;
  remove: (id: string) => void;
  add: () => void;
  /** Saves now if something is not saved yet. */
  flush: () => void;
  approve: () => Promise<void>;
};

const SAVE_AFTER = 800;

/** The same kind of id MongoDB makes. */
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");

/** Saves shortly after the last change. Saves run one after another, so an old one can never win. */
export const createOutline = (book: Book) =>
  createStore<Outline>((set, get) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let queue: Promise<unknown> = Promise.resolve();

    const save = (approve: boolean) => {
      clearTimeout(timer);
      const items = get().items.map(({ id, title }) => ({ id, title }));
      const run = queue.then(() => saveOutline(book.id, items, approve));
      queue = run.catch(() => undefined);
      return run;
    };
    const flush = () => {
      if (get().status !== "waiting") return;
      set({ status: "saving" });
      save(false).then(
        () => get().status === "saving" && set({ status: "saved" }),
        () => get().status === "saving" && set({ status: "failed" }),
      );
    };
    const change = (items: OutlineItem[]) => {
      set({ items, status: "waiting" });
      clearTimeout(timer);
      timer = setTimeout(flush, SAVE_AFTER);
    };

    return {
      items: book.lessons.map(({ id, title, summary }) => ({ id, title, summary })),
      status: "saved",
      rename: (id, title) => change(get().items.map((i) => (i.id === id ? { ...i, title } : i))),
      move(from, to) {
        const items = [...get().items];
        items.splice(to, 0, ...items.splice(from, 1));
        change(items);
      },
      remove: (id) => change(get().items.filter((i) => i.id !== id)),
      add: () => change([...get().items, { id: newId(), title: "", summary: "" }]),
      flush,
      async approve() {
        await save(true);
        set({ status: "saved" });
      },
    };
  });
