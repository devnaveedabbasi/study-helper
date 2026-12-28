import { z } from "zod";
import { MAX_LESSONS, MAX_PDF_BYTES, MAX_PDF_MB } from "./constants";
import { youtubeId } from "./youtube";

/** Every request body the API accepts. Forms use the same limits. */

const id = z.string().regex(/^[a-f\d]{24}$/);
const email = z.string().trim().toLowerCase().pipe(z.email("Write a correct email."));
const timezone = z.string().max(60).refine((zone) => {
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}, "Unknown time zone.");

// bcrypt reads only the first 72 bytes.
const newPassword = z.string().min(8, "Use at least 8 characters.").refine((p) => new TextEncoder().encode(p).length <= 72, "Use a shorter password.");
const code = z.string().trim().regex(/^\d{6}$/, "Write the 6 digits from the email.");

export const signupInput = z.object({ name: z.string().trim().min(1, "Write your name.").max(60), email, password: newPassword, timezone });
export const loginInput = z.object({ email, password: z.string().min(1).max(200), timezone });
export const codeInput = z.object({ email, purpose: z.enum(["verify", "reset"]) });
export const verifyInput = loginInput.extend({ code });
export const resetInput = z.object({ email, code, password: newPassword });
export type CodePurpose = z.infer<typeof codeInput>["purpose"];

export const profileInput = z.object({
  occupation: z.enum(["student", "developer", "teacher", "shopkeeper"]).nullable(),
  interests: z.array(z.enum(["cricket", "gaming", "cooking", "business"])).max(4),
  level: z.enum(["new", "some"]),
  language: z.enum(["en", "roman_ur", "both"]),
});
/** profile is null when the user skips the questions. */
export const saveProfileInput = z.object({ profile: profileInput.nullable() });

const prompt = z.string().trim().max(500);
export const uploadInput = z.object({ bytes: z.number().int().positive().max(MAX_PDF_BYTES, `Choose a file under ${MAX_PDF_MB} MB.`) });
export const createBookInput = z.discriminatedUnion("source", [
  z.object({ source: z.literal("pdf"), title: z.string().trim().min(1).max(120), publicId: z.string().max(200), prompt }),
  z.object({ source: z.literal("topic"), title: z.string().trim().min(2, "Write a topic first.").max(80), prompt }),
  z.object({ source: z.literal("youtube"), url: z.string().max(300).refine((u) => youtubeId(u) !== null, "Paste a full YouTube link."), prompt }),
]);

export const outlineInput = z.object({
  approve: z.boolean(),
  items: z.array(z.object({ id, title: z.string().trim().max(80) })).min(1).max(MAX_LESSONS)
    .refine((items) => new Set(items.map((i) => i.id)).size === items.length, "Lessons must be different."),
}).refine((o) => !o.approve || o.items.every((i) => i.title), "Give every lesson a name.");

/** have is how many versions the screen already shows, so a repeated request does not write twice. */
export const generateInput = z.object({ have: z.number().int().min(0) });
export const lessonPatchInput = z.object({
  version: z.number().int().positive(),
  helpful: z.boolean(),
  report: z.string().trim().min(1).max(500),
}).partial();
export const quizInput = z.object({ version: z.number().int().positive(), choices: z.array(z.number().int().min(0).max(2)).min(1).max(10) });
export const explainInput = z.object({ answer: z.string().trim().min(10, "Write a little more.").max(2000) });
export const messageInput = z.object({
  action: z.enum(["ask", "example", "again"]),
  text: z.string().trim().max(600),
  /** The part of the lesson the student selected. */
  quote: z.string().trim().max(600).default(""),
}).refine((m) => m.text || m.action !== "ask", "Write a question first.");
export const reviewInput = z.object({ knew: z.boolean() });
export const examInput = z.object({ bookId: id, date: z.iso.date() });

export type Profile = z.infer<typeof profileInput>;
export type Language = Profile["language"];
export type Interest = Profile["interests"][number];
export type CreateBookInput = z.infer<typeof createBookInput>;
export type OutlineItemInput = z.infer<typeof outlineInput>["items"][number];
export type LessonPatch = z.infer<typeof lessonPatchInput>;
export type MessageInput = z.infer<typeof messageInput>;
