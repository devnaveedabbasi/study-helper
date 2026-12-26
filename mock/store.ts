import type { Book, Exam, Profile, Review, User } from "./types";

/** Demo storage. Everything lives in this browser only. */
export type Account = { user: User; profile: Profile; onboarded: boolean; books: Book[]; activity: string[]; reviews: Review[]; exam: Exam | null };
export type Db = { session: string | null; accounts: Record<string, Account> };

const KEY = "study-helper-demo";
const empty = (): Db => ({ session: null, accounts: {} });

export function readDb(): Db {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const db = JSON.parse(raw) as Db;
    // Accounts saved by an older version of the demo miss the newer fields.
    for (const account of Object.values(db.accounts)) {
      account.activity ??= [];
      account.reviews ??= [];
      account.exam ??= null;
    }
    return db;
  } catch {
    return empty();
  }
}

export function writeDb(db: Db) {
  window.localStorage.setItem(KEY, JSON.stringify(db));
}

export function clearDb() {
  window.localStorage.removeItem(KEY);
}
