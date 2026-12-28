import "server-only";
import bcrypt from "bcryptjs";
import type { z } from "zod";
import { DEFAULT_PROFILE } from "@/shared/constants";
import type { loginInput, Profile, signupInput } from "@/shared/inputs";
import { connectDb } from "../db/connect";
import { Users } from "../db/models";
import { AppError, conflict } from "../http/errors";

const COST = 12;
// Compared when the email is unknown, so both cases take the same time.
let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= bcrypt.hash("no such user", COST));

export async function signup(input: z.infer<typeof signupInput>) {
  await connectDb();
  const passwordHash = await bcrypt.hash(input.password, COST);
  try {
    return await Users.create({ name: input.name, email: input.email, timezone: input.timezone, passwordHash, profile: DEFAULT_PROFILE });
  } catch (error) {
    if ((error as { code?: number }).code === 11000) throw conflict("This email already has an account. Log in instead.");
    throw error;
  }
}

export async function login({ email, password, timezone }: z.infer<typeof loginInput>) {
  await connectDb();
  const user = await Users.findOne({ email }).select("+passwordHash").lean();
  const matches = await bcrypt.compare(password, user?.passwordHash ?? (await getDummyHash()));
  if (!user || !matches) throw new AppError(401, "wrong_login", "Email or password is wrong.");
  if (user.timezone !== timezone) await Users.updateOne({ _id: user._id }, { timezone });
  return user;
}

/** Ends every login of this user, on all devices. */
export async function revokeSessions(userId: string) {
  await Users.updateOne({ _id: userId }, { $inc: { tokenVersion: 1 } });
}

export async function saveProfile(userId: string, profile: Profile | null) {
  await Users.updateOne({ _id: userId }, { $set: { onboardedAt: new Date(), ...(profile && { profile }) } });
}
