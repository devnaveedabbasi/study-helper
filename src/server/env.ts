import "server-only";
import { z } from "zod";

const schema = z.object({
  GEMINI_API_KEY: z.string().min(1),
  MONGODB_URI: z.string().startsWith("mongodb"),
  MONGODB_DB: z.string().default("study_helper"),
  CLOUDINARY_CLOUD_NAME: z.string().min(1),
  CLOUDINARY_API_KEY: z.string().min(1),
  CLOUDINARY_API_SECRET: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  AI_LESSON_MODEL: z.string().default("gemini-helium"),
  AI_FAST_MODEL: z.string().default("gemini-3.5-flash-lite"),
  /** Tests use "fake", so they cost nothing. */
  AI_PROVIDER: z.enum(["gemini", "fake"]).default("gemini"),
  /** Tests raise this to run many requests. */
  RATE_LIMIT_SCALE: z.coerce.number().positive().default(1),
});

let cached: z.infer<typeof schema> | undefined;

/** Read on first use, so a build works without secrets. The error names the fields, never their values. */
export function env() {
  if (cached) return cached;
  const result = schema.safeParse(process.env);
  if (!result.success) throw new Error(`Missing or wrong in .env: ${result.error.issues.map((i) => i.path.join(".")).join(", ")}`);
  return (cached = result.data);
}
