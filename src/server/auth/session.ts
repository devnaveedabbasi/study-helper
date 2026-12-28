import "server-only";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import type { Profile } from "@/shared/inputs";
import type { User } from "@/shared/types";
import { connectDb } from "../db/connect";
import { Users, type UserDoc } from "../db/models";
import { env } from "../env";
import { unauthorized } from "../http/errors";

const COOKIE = "session";
const WEEK = 7 * 24 * 60 * 60;
const key = () => new TextEncoder().encode(env().JWT_SECRET);

export type SessionUser = { id: string; name: string; email: string; timezone: string; profile: Profile; onboarded: boolean };

/** Sets the login cookie. The answer tells the screen where to go next. */
export async function startSession(user: Pick<UserDoc, "_id" | "tokenVersion" | "onboardedAt">) {
  const token = await new SignJWT({ v: user.tokenVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user._id.toString())
    .setIssuedAt()
    .setExpirationTime(`${WEEK}s`)
    .sign(key());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: WEEK,
    secure: process.env.NODE_ENV === "production",
  });
  return { onboarded: Boolean(user.onboardedAt) };
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const session = await jwtVerify(token, key(), { algorithms: ["HS256"] }).catch(() => null);
  if (!session?.payload.sub) return null;
  await connectDb();
  const user = await Users.findById(session.payload.sub).lean();
  if (!user || user.tokenVersion !== session.payload.v) return null;
  return {
    id: user._id.toString(), name: user.name, email: user.email, timezone: user.timezone,
    profile: user.profile as Profile, onboarded: Boolean(user.onboardedAt),
  };
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw unauthorized();
  return user;
}

/** The part of the user that the browser may see. */
export const publicUser = ({ name, email, profile, onboarded }: SessionUser): User => ({ name, email, profile, onboarded });
