import { forgetData } from "@/stores/data";
import { PDF_PART_BYTES } from "@/shared/constants";
import type { CodePurpose, CreateBookInput, LessonPatch, MessageInput, OutlineItemInput, Profile } from "@/shared/inputs";
import type { ExplainFeedback } from "@/shared/lesson-schema";
import type { Book, ChatMessage, ExamPlan, LessonView, Progress, ReviewDeck } from "@/shared/types";

/** The only file that talks to the server. Screens and stores call these functions. */

/** Its message is written for the user and can be shown as it is. */
export class ApiError extends Error {
  name = "ApiError";
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

/** A full page load on purpose: it clears everything kept in memory about the old user. */
// eslint-disable-next-line @next/next/no-location-assign-relative-destination
export const goToLogin = () => window.location.assign("/login");

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

async function send(method: Method, path: string, body?: unknown): Promise<Response> {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    // Lets the last outline save finish when the page is closed.
    keepalive: method === "PUT",
  }).catch(() => {
    throw new ApiError("No connection. Check your internet and try again.", 0);
  });
  if (method !== "GET") forgetData();
  if (response.ok) return response;
  if (response.status === 401 && !path.startsWith("/auth/")) {
    goToLogin();
    return new Promise(() => undefined);
  }
  const problem = await response.json().catch(() => null);
  throw new ApiError(problem?.error?.message ?? "Something went wrong. Try again.", response.status);
}

const call = async <T = null>(method: Method, path: string, body?: unknown): Promise<T> => (await send(method, path, body)).json().then((r) => r.data);

const nullIfMissing = (error: unknown) => {
  if (error instanceof ApiError && error.status === 404) return null;
  throw error;
};

const timezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const lessonApi = (bookId: string, number: number) => `/books/${bookId}/lessons/${number}`;

export type Entered = { onboarded: boolean };
export type Account = { email: string; password: string };
export const signup = (input: Account & { name: string }) => call("POST", "/auth/signup", { ...input, timezone: timezone() });
/** null means the email must be confirmed first. */
export const login = (input: Account) => call<Entered | null>("POST", "/auth/login", { ...input, timezone: timezone() });
export const sendCode = (email: string, purpose: CodePurpose) => call("POST", "/auth/code", { email, purpose });
export const verifyEmail = (input: Account & { code: string }) => call<Entered>("POST", "/auth/verify", { ...input, timezone: timezone() });
export const resetPassword = (input: Account & { code: string }) => call<Entered>("POST", "/auth/reset", input);
export const logout = () => call("POST", "/auth/logout");
export const saveProfile = (profile: Profile | null) => call("PATCH", "/me", { profile });

export const getBooks = () => call<Book[]>("GET", "/books");
export const getBook = (id: string) => call<Book>("GET", `/books/${id}`).catch(nullIfMissing);
export const createBook = (input: CreateBookInput) => call<string>("POST", "/books", input);
export const deleteBook = (id: string) => call("DELETE", `/books/${id}`);
export const saveOutline = (bookId: string, items: OutlineItemInput[], approve: boolean) => call("PUT", `/books/${bookId}/outline`, { items, approve });

type Upload = { url: string; publicId: string; parts: Record<string, string | number>[] };

async function uploadPart(url: string, fields: Upload["parts"][number], part: Blob): Promise<void> {
  const form = new FormData();
  Object.entries(fields).forEach(([name, value]) => form.append(name, String(value)));
  // Cloudinary adds the ending of a file name to the id, so the name has none.
  form.append("file", part, "part");
  const send = () => fetch(url, { method: "POST", body: form }).catch(() => null);
  // A weak connection often works the second time.
  const response = (await send()) ?? (await send());
  if (!response?.ok) throw new ApiError("The file could not be uploaded. Try again.", response?.status ?? 0);
}

/** Sends the file in parts straight to private storage. Returns its id. */
export async function uploadPdf(file: File, onProgress: (percent: number) => void): Promise<string> {
  const { url, publicId, parts } = await call<Upload>("POST", "/uploads", { bytes: file.size });
  let done = 0;
  await Promise.all(parts.map(async (fields, i) => {
    await uploadPart(url, fields, file.slice(i * PDF_PART_BYTES, (i + 1) * PDF_PART_BYTES));
    onProgress(Math.round((++done / parts.length) * 100));
  }));
  return publicId;
}

export const getLesson = (bookId: string, number: number) => call<LessonView>("GET", lessonApi(bookId, number)).catch(nullIfMissing);
/** have is how many versions the screen already shows. */
export const generateLesson = (bookId: string, number: number, have: number) => call("POST", `${lessonApi(bookId, number)}/generate`, { have });
export const updateLesson = (bookId: string, number: number, patch: LessonPatch) => call("PATCH", lessonApi(bookId, number), patch);
export const submitQuiz = (bookId: string, number: number, version: number, choices: number[]) => call("POST", `${lessonApi(bookId, number)}/quiz`, { version, choices });
export const goToNextLesson = (bookId: string, number: number) => call<number | null>("POST", `${lessonApi(bookId, number)}/next`);
export const checkExplanation = (bookId: string, number: number, answer: string) => call<ExplainFeedback>("POST", `${lessonApi(bookId, number)}/explain`, { answer });

export const getMessages = (bookId: string, number: number) => call<ChatMessage[]>("GET", `${lessonApi(bookId, number)}/messages`);

/** Yields the answer word by word. */
export async function* askTutor(bookId: string, number: number, message: MessageInput): AsyncGenerator<string> {
  const { body } = await send("POST", `${lessonApi(bookId, number)}/messages`, message);
  const reader = body!.pipeThrough(new TextDecoderStream()).getReader();
  try {
    for (let part = await reader.read(); !part.done; part = await reader.read()) yield part.value;
  } catch {
    throw new ApiError("The answer stopped. Ask again.", 0);
  }
}

export const getProgress = () => call<Progress>("GET", "/progress");
export const getReviewDeck = () => call<ReviewDeck>("GET", "/reviews");
export const answerReview = (id: string, knew: boolean) => call("POST", `/reviews/${id}`, { knew });
export const getExamPlan = () => call<ExamPlan | null>("GET", "/exam");
export const saveExam = (bookId: string, date: string) => call("PUT", "/exam", { bookId, date });
export const deleteExam = () => call("DELETE", "/exam");
