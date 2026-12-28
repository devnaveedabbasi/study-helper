import "server-only";
import { z, type ZodType } from "zod";
import { AiUsage } from "../../db/models";
import { env } from "../../env";
import { AppError } from "../../http/errors";
import { fakeModel } from "./fake";
import { geminiModel } from "./gemini";

export type AiInput = { type: "text"; text: string } | { type: "video"; url: string; start: number; end: number };
export type Purpose = "outline" | "lesson" | "explain" | "chat";
export type AiRequest = { purpose: Purpose; system: string; input: AiInput[] };
export type Usage = { inputTokens: number; outputTokens: number };

/** What a model provider must offer. Another company's model only needs a new file with these two functions. */
export type AiModel = {
  json(model: string, request: AiRequest, schema: object, timeout: number): Promise<{ text: string } & Usage>;
  stream(model: string, request: AiRequest, onUsage: (usage: Usage) => void): AsyncIterable<string>;
};

const provider = (): AiModel => (env().AI_PROVIDER === "fake" ? fakeModel : geminiModel);
/** 429 means the Gemini plan has no requests left for this minute or this day. */
const isLimit = (error: unknown) => (error as { status?: number })?.status === 429;
const failed = (limited: boolean) =>
  new AppError(502, "ai_failed", limited ? "The AI limit is used up for now. Try again in a minute, or tomorrow." : "The AI is busy right now. Try again in a minute.");

type Attempt = { model: string; timeout: number };

/** Lessons use the better model first. If it is slow or busy, the fast one takes over. */
function plan(request: AiRequest): [Attempt, Attempt] {
  const fast = env().AI_FAST_MODEL;
  const best = env().AI_LESSON_MODEL;
  const video = request.input.some((i) => i.type === "video");
  if (request.purpose === "lesson") return [{ model: best, timeout: video ? 100_000 : 75_000 }, { model: fast, timeout: 60_000 }];
  if (video) return [{ model: fast, timeout: 80_000 }, { model: best, timeout: 80_000 }];
  return [{ model: fast, timeout: 60_000 }, { model: best, timeout: 60_000 }];
}

/** Both models can be busy for a moment, so the fast one gets one more try after a short wait. */
async function* attempts(request: AiRequest): AsyncGenerator<Attempt> {
  yield* plan(request);
  await new Promise((done) => setTimeout(done, 4000));
  yield { model: env().AI_FAST_MODEL, timeout: 60_000 };
}

/** The SDK stops waiting only until the answer begins. This also covers an answer that gets stuck halfway. */
async function within<T>(ms: number, work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`no answer in ${ms / 1000} s`)), ms);
  });
  return Promise.race([work, limit]).finally(() => clearTimeout(timer));
}

const record = (userId: string, purpose: Purpose, model: string, ok: boolean, usage?: Usage) =>
  AiUsage.create({ userId, purpose, model, ok, inputTokens: usage?.inputTokens ?? 0, outputTokens: usage?.outputTokens ?? 0 });

/** Gemini refuses big schemas with list limits, so the limits become words. Our own check stays strict. */
export function toAiSchema(schema: ZodType): object {
  const jsonSchema = z.toJSONSchema(schema, {
    override({ jsonSchema: part }) {
      if (part.type !== "array") return;
      const { minItems = 0, maxItems, description = "" } = part;
      part.description = `${minItems === maxItems ? `Exactly ${minItems}` : `${minItems} to ${maxItems}`} items. ${description}`.trim();
      delete part.minItems;
      delete part.maxItems;
    },
  });
  delete jsonSchema.$schema;
  return jsonSchema;
}

/** Reads the answer. One item too many in a list is cut off, so a good and paid answer is not lost. */
export function readAnswer<T>(schema: ZodType<T>, text: string): T {
  const value: unknown = JSON.parse(text);
  for (const issue of schema.safeParse(value).error?.issues ?? []) {
    if (issue.code !== "too_big" || issue.origin !== "array") continue;
    const list = issue.path.reduce<unknown>((part, key) => (part as Record<PropertyKey, unknown>)[key], value);
    (list as unknown[]).length = Number(issue.maximum);
  }
  return schema.parse(value);
}

/** Asks for JSON and checks its shape. Tries the next model when one fails. */
export async function askJson<T>(userId: string, request: AiRequest, schema: ZodType<T>): Promise<{ data: T; model: string }> {
  const jsonSchema = toAiSchema(schema);
  let limited = false;
  for await (const { model, timeout } of attempts(request)) {
    let usage: Usage | undefined;
    try {
      const answer = await within(timeout, provider().json(model, request, jsonSchema, timeout));
      usage = answer;
      const data = readAnswer(schema, answer.text);
      await record(userId, request.purpose, model, true, usage);
      return { data, model };
    } catch (error) {
      limited = isLimit(error); // The last try decides what we tell the student.
      const reason = error instanceof z.ZodError ? error.issues[0].path.join(".") + " " + error.issues[0].message : `${(error as Error).name} ${(error as Error).message}`.slice(0, 200);
      console.warn(`[ai] ${request.purpose} with ${model} failed: ${reason}`);
      await record(userId, request.purpose, model, false, usage);
    }
  }
  throw failed(limited);
}

/** Streams plain text. Waits for the first words, so a failure can still become a normal error. */
export async function askStream(userId: string, request: AiRequest): Promise<AsyncGenerator<string>> {
  let limited = false;
  for await (const { model, timeout } of attempts(request)) {
    let usage: Usage | undefined;
    const parts = provider().stream(model, request, (u) => (usage = u))[Symbol.asyncIterator]();
    const first = await within(timeout, parts.next()).catch((error: unknown) => {
      limited = isLimit(error); // The last try decides what we tell the student.
      return null;
    });
    if (!first || first.done) {
      await record(userId, request.purpose, model, false, usage);
      continue;
    }
    return (async function* () {
      let ok = false;
      try {
        for (let part: IteratorResult<string> = first; !part.done; part = await within(20_000, parts.next())) yield part.value;
        ok = true;
      } finally {
        await record(userId, request.purpose, model, ok, usage);
      }
    })();
  }
  throw failed(limited);
}
