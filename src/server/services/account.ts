import "server-only";
import bcrypt from "bcryptjs";
import type { z } from "zod";
import { DEFAULT_PROFILE } from "@/shared/constants";
import type { loginInput, Profile, resetInput, signupInput, verifyInput } from "@/shared/inputs";
import { connectDb } from "../db/connect";
import { Users } from "../db/models";
import { AppError, conflict } from "../http/errors";
import { hit } from "../http/rate-limit";
import { deliverCode, spendCode, wrongCode } from "./email-codes";

const COST = 12;
// Compared when the email is unknown, so both cases take the same time.
let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= bcrypt.hash("no such user", COST));

async function sendVerifyCode(email: string) {
  await hit("emails", email);
  await deliverCode(email, "verify");
}

/** Makes the account and emails a code. Until the email is confirmed, signing up again replaces the name and password. */
export async function signup({ password, email, ...details }: z.infer<typeof signupInput>) {
  await connectDb();
  const passwordHash = await bcrypt.hash(password, COST);
  const waiting = await Users.updateOne({ email, emailVerified: false }, { ...details, passwordHash });
  if (waiting.matchedCount === 0) {
    try {
      await Users.create({ ...details, email, passwordHash, emailVerified: false, profile: DEFAULT_PROFILE });
    } catch (error) {
      if ((error as { code?: number }).code === 11000) throw conflict("This email already has an account. Log in instead.");
      throw error;
    }
  }
  await sendVerifyCode(email);
}

async function checkPassword(email: string, password: string) {
  await connectDb();
  const user = await Users.findOne({ email }).select("+passwordHash").lean();
  const matches = await bcrypt.compare(password, user?.passwordHash ?? (await getDummyHash()));
  if (!user || !matches) throw new AppError(401, "wrong_login", "Email or password is wrong.");
  return user;
}

/** Returns null when the email must be confirmed first. A new code is then on its way. */
export async function login({ email, password, timezone }: z.infer<typeof loginInput>) {
  const user = await checkPassword(email, password);
  if (user.emailVerified === false) {
    await sendVerifyCode(email);
    return null;
  }
  if (user.timezone !== timezone) await Users.updateOne({ _id: user._id }, { timezone });
  return user;
}

/** Needs the password too. Otherwise a stranger could sign up with your email, and your code would open their account. */
export async function verifyEmail({ email, password, code }: z.infer<typeof verifyInput>) {
  const user = await checkPassword(email, password);
  if (user.emailVerified !== false) return user;
  await spendCode(user._id, "verify", code);
  // The password may have been replaced a moment ago by another signup.
  const { matchedCount } = await Users.updateOne({ _id: user._id, passwordHash: user.passwordHash }, { emailVerified: true });
  if (matchedCount === 0) throw wrongCode();
  return user;
}

/** Sets a new password and ends every old login. The code also proves the email. */
export async function resetPassword({ email, code, password }: z.infer<typeof resetInput>) {
  await connectDb();
  const found = await Users.findOne({ email }).select("_id").lean();
  if (!found) throw wrongCode();
  await spendCode(found._id, "reset", code);
  const passwordHash = await bcrypt.hash(password, COST);
  const user = await Users.findOneAndUpdate({ _id: found._id }, { $set: { passwordHash, emailVerified: true }, $inc: { tokenVersion: 1 } }, { returnDocument: "after" }).lean();
  if (!user) throw wrongCode();
  return user;
}

/** Ends every login of this user, on all devices. */
export async function revokeSessions(userId: string) {
  await Users.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });
}

export async function saveProfile(userId: string, profile: Profile | null) {
  await Users.updateOne({ _id: userId }, { $set: { onboardedAt: new Date(), ...(profile && { profile }) } });
}
