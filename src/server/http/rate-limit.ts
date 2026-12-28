import "server-only";
import { connectDb } from "../db/connect";
import { RateLimits } from "../db/models";
import { env } from "../env";
import { AppError } from "./errors";

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/** All limits live here. */
const LIMITS = {
  /** Also counts code requests and code tries. */
  login: { max: 10, window: 15 * MINUTE },
  signup: { max: 5, window: 60 * MINUTE },
  /** Emails with a code, for one address. */
  emails: { max: 5, window: 60 * MINUTE },
  api: { max: 120, window: MINUTE },
  uploads: { max: 10, window: DAY },
  books: { max: 5, window: DAY },
  lessons: { max: 20, window: DAY },
  chat: { max: 100, window: DAY },
} as const;

export type LimitName = keyof typeof LIMITS;

const slot = (name: LimitName, who: string, now: number) => `${name}:${who}:${Math.floor(now / LIMITS[name].window)}`;

/** Counts one request and throws when the limit is passed. The count is one atomic step, so parallel requests are safe. */
export async function hit(name: LimitName, who: string, now = Date.now()): Promise<void> {
  await connectDb();
  const { max, window } = LIMITS[name];
  const end = (Math.floor(now / window) + 1) * window;
  const count = () =>
    RateLimits.findOneAndUpdate(
      { _id: slot(name, who, now) },
      { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(end) } },
      { upsert: true, returnDocument: "after" },
    ).lean();
  // Two first requests at the same moment can collide on insert. The second try finds the new record.
  const record = await count().catch(count);
  if (record && record.count > max * env().RATE_LIMIT_SCALE) {
    const message = window === DAY ? "You reached today's limit. Try again tomorrow." : "Too many tries. Wait a little and try again.";
    throw new AppError(429, "rate_limited", message, Math.ceil((end - now) / 1000));
  }
}

/** Gives one request back, for example when the AI failed. */
export async function refund(name: LimitName, who: string): Promise<void> {
  await RateLimits.updateOne({ _id: slot(name, who, Date.now()), count: { $gt: 0 } }, { $inc: { count: -1 } });
}
