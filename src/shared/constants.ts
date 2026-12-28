import type { Profile } from "./inputs";

/** Kept apart from the Zod schemas, so the browser does not load Zod. */

const MB = 1024 * 1024;
export const MAX_PDF_MB = 50;
export const MAX_PDF_BYTES = MAX_PDF_MB * MB;
/** Cloudinary's free plan takes files up to 10 MB, so a bigger book is stored in parts. */
export const PDF_PART_BYTES = 9 * MB;
export const MAX_EXAM_DAYS = 90;
export const MAX_LESSONS = 60;
/** How long an emailed code works. */
export const CODE_MINUTES = 10;
/** The first version and 3 rewrites. */
export const MAX_VERSIONS = 4;
/** Longer videos are used up to here. */
export const MAX_VIDEO_HOURS = 8;

export const DEFAULT_PROFILE: Profile = { occupation: null, interests: [], level: "new", language: "both" };

/** Button labels, also shown in the chat history. */
export const CHAT_LABELS = { example: "Give an example", again: "Explain again" } as const;
