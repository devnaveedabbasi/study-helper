import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import type { Types } from "mongoose";
import { CODE_MINUTES } from "@/shared/constants";
import type { CodePurpose } from "@/shared/inputs";
import { connectDb } from "../db/connect";
import { EmailCodes, Users } from "../db/models";
import { env } from "../env";
import { badRequest } from "../http/errors";
import { sendMail } from "../providers/mail";

const MAX_TRIES = 5;
const MAILS = {
  verify: { subject: "Your Study Helper code", use: "confirm your email" },
  reset: { subject: "Reset your Study Helper password", use: "choose a new password" },
};

/** A six-digit code is easy to guess from a plain hash, so the hash needs our secret. */
const hash = (userId: Types.ObjectId, purpose: CodePurpose, code: string) =>
  createHmac("sha256", env().JWT_SECRET).update(`${purpose}:${userId}:${code}`).digest("hex");

/** Emails a new code, and the old one stops working. Does nothing when no account needs it. */
export async function deliverCode(email: string, purpose: CodePurpose): Promise<void> {
  await connectDb();
  const user = await Users.findOne({ email, ...(purpose === "verify" && { emailVerified: false }) }).select("_id").lean();
  if (!user) return;
  const code = randomInt(1_000_000).toString().padStart(6, "0");
  await EmailCodes.updateOne(
    { userId: user._id, purpose },
    { codeHash: hash(user._id, purpose, code), tries: 0, expiresAt: new Date(Date.now() + CODE_MINUTES * 60_000) },
    { upsert: true },
  );
  const { subject, use } = MAILS[purpose];
  await sendMail(email, subject, `Your code is ${code}\n\nUse it to ${use}. It works for ${CODE_MINUTES} minutes.\n\nIf you did not ask for this, ignore this email. Never share the code.`);
}

export const wrongCode = () => badRequest("This code is wrong or too old. Check it, or send a new one.");

/** Accepts a code once. Each try is counted before the check, so parallel guesses are counted too. */
export async function spendCode(userId: Types.ObjectId, purpose: CodePurpose, code: string): Promise<void> {
  const saved = await EmailCodes.findOneAndUpdate(
    { userId, purpose, tries: { $lt: MAX_TRIES }, expiresAt: { $gt: new Date() } },
    { $inc: { tries: 1 } },
  ).lean();
  const given = hash(userId, purpose, code);
  if (!saved || !timingSafeEqual(Buffer.from(saved.codeHash), Buffer.from(given))) throw wrongCode();
  const { deletedCount } = await EmailCodes.deleteOne({ _id: saved._id, codeHash: given });
  if (deletedCount !== 1) throw wrongCode();
}
