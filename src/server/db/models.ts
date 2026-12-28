import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model, type Types } from "mongoose";

/** Fields and indexes. Relations are drawn in docs/db-diagram.html. */

const { ObjectId, Mixed } = Schema.Types;
const ref = (name: string) => ({ type: ObjectId, ref: name, required: true as const });
const created = { timestamps: { createdAt: true, updatedAt: false }, versionKey: false } as const;
const plain = { versionKey: false } as const;

/** Reuses the model after a code reload in development. */
function define<S extends Schema>(name: string, collection: string, schema: S) {
  return (mongoose.models[name] ?? mongoose.model(name, schema, collection)) as Model<InferSchemaType<S>>;
}

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true, select: false },
  /** false until the emailed code is entered. Accounts made before December 28, 2026 do not have it and count as verified. */
  emailVerified: Boolean,
  tokenVersion: { type: Number, required: true, default: 0 },
  timezone: { type: String, required: true },
  profile: { type: Mixed, required: true },
  onboardedAt: Date,
}, created);

const emailCodeSchema = new Schema({
  userId: ref("User"),
  purpose: { type: String, enum: ["verify", "reset"], required: true },
  codeHash: { type: String, required: true },
  tries: { type: Number, required: true, default: 0 },
  expiresAt: { type: Date, required: true, expires: 0 },
}, plain);
emailCodeSchema.index({ userId: 1, purpose: 1 }, { unique: true });

const bookSchema = new Schema({
  userId: ref("User"),
  title: { type: String, required: true },
  prompt: { type: String, default: "" },
  source: { type: String, enum: ["pdf", "topic", "youtube"], required: true },
  file: { type: new Schema({ publicId: String, bytes: Number, pageCount: Number }, { _id: false }) },
  youtubeId: String,
  status: { type: String, enum: ["outline", "active"], required: true, default: "outline" },
  outlineSavedAt: Date,
}, created);
bookSchema.index({ userId: 1, createdAt: -1 });

const pageSchema = new Schema({ bookId: ref("Book"), number: { type: Number, required: true }, text: { type: String, default: "" } }, plain);
pageSchema.index({ bookId: 1, number: 1 }, { unique: true });

const lessonSchema = new Schema({
  userId: ref("User"),
  bookId: ref("Book"),
  activeVersionId: { type: ObjectId, ref: "LessonVersion" },
  position: { type: Number, required: true },
  title: { type: String, default: "" },
  summary: { type: String, default: "" },
  range: { type: new Schema({ start: Number, end: Number }, { _id: false }) },
  status: { type: String, enum: ["locked", "open", "finished"], required: true, default: "locked" },
  versionCount: { type: Number, required: true, default: 0 },
  writingSince: Date,
  finishedAt: Date,
  helpful: Boolean,
  report: String,
}, plain);
lessonSchema.index({ bookId: 1, position: 1 });
lessonSchema.index({ userId: 1, status: 1 });

const versionSchema = new Schema({
  lessonId: ref("Lesson"),
  number: { type: Number, required: true },
  content: { type: Mixed, required: true },
  photo: Mixed,
  interest: String,
  model: String,
}, { ...created, suppressReservedKeysWarning: true });
versionSchema.index({ lessonId: 1, number: 1 }, { unique: true });

const attemptSchema = new Schema({
  userId: ref("User"),
  lessonId: ref("Lesson"),
  versionId: ref("LessonVersion"),
  answers: { type: [new Schema({ questionId: String, topic: String, choice: Number, correct: Boolean }, { _id: false })], required: true },
  score: { type: Number, required: true },
  total: { type: Number, required: true },
}, created);
attemptSchema.index({ userId: 1, lessonId: 1, createdAt: -1 });

const reviewSchema = new Schema({
  userId: ref("User"),
  bookId: ref("Book"),
  lessonId: ref("Lesson"),
  versionId: ref("LessonVersion"),
  questionId: { type: String, required: true },
  step: { type: Number, required: true },
  due: { type: String, required: true },
}, plain);
reviewSchema.index({ userId: 1, due: 1 });
reviewSchema.index({ userId: 1, versionId: 1, questionId: 1 }, { unique: true });

const messageSchema = new Schema({
  userId: ref("User"),
  lessonId: ref("Lesson"),
  role: { type: String, enum: ["user", "assistant"], required: true },
  text: { type: String, required: true },
}, created);
messageSchema.index({ userId: 1, lessonId: 1, createdAt: -1 });

const examSchema = new Schema({ userId: { ...ref("User"), unique: true }, bookId: ref("Book"), date: { type: String, required: true } }, plain);

const daySchema = new Schema({ userId: ref("User"), day: { type: String, required: true } }, plain);
daySchema.index({ userId: 1, day: 1 }, { unique: true });

const usageSchema = new Schema({ userId: ref("User"), purpose: String, model: String, inputTokens: Number, outputTokens: Number, ok: Boolean },
  { ...created, suppressReservedKeysWarning: true });
usageSchema.index({ userId: 1, createdAt: -1 });

const limitSchema = new Schema({ _id: { type: String, required: true }, count: { type: Number, default: 0 }, expiresAt: Date }, plain);
limitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Users = define("User", "users", userSchema);
export const Books = define("Book", "books", bookSchema);
export const Pages = define("Page", "pages", pageSchema);
export const Lessons = define("Lesson", "lessons", lessonSchema);
export const LessonVersions = define("LessonVersion", "lessonVersions", versionSchema);
export const QuizAttempts = define("QuizAttempt", "quizAttempts", attemptSchema);
export const Reviews = define("Review", "reviews", reviewSchema);
export const EmailCodes = define("EmailCode", "emailCodes", emailCodeSchema);
export const Messages = define("Message", "messages", messageSchema);
export const Exams = define("Exam", "exams", examSchema);
export const ActivityDays = define("ActivityDay", "activityDays", daySchema);
export const AiUsage = define("AiUsage", "aiUsage", usageSchema);
export const RateLimits = define("RateLimit", "rateLimits", limitSchema);

type Doc<S extends Schema> = InferSchemaType<S> & { _id: Types.ObjectId };
export type UserDoc = Doc<typeof userSchema>;
export type BookDoc = Doc<typeof bookSchema>;
export type LessonDoc = Doc<typeof lessonSchema>;
export type VersionDoc = Doc<typeof versionSchema>;

export const isId = (value: string) => /^[a-f\d]{24}$/.test(value);
