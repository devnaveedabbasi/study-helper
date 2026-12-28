import "server-only";
import { shownText } from "@/shared/chat";
import type { MessageInput } from "@/shared/inputs";
import type { ChatMessage } from "@/shared/types";
import type { SessionUser } from "../auth/session";
import { Messages, type LessonDoc } from "../db/models";
import { hit, refund } from "../http/rate-limit";
import { askStream, type AiInput } from "../providers/ai";
import { asSource, sourceOf } from "../sources";
import { findWrittenLesson } from "./lessons";
import { chatPrompt, chatTask, lessonText } from "./prompts";

const SHOWN = 50;
/** Earlier messages the AI sees. */
const MEMORY = 8;

const latest = (userId: string, lessonId: LessonDoc["_id"], count: number) =>
  Messages.find({ userId, lessonId }).sort({ createdAt: -1, _id: -1 }).limit(count).lean().then((m) => m.reverse());

export async function listMessages(userId: string, bookId: string, number: string): Promise<ChatMessage[]> {
  const { lesson } = await findWrittenLesson(userId, bookId, number);
  return (await latest(userId, lesson._id, SHOWN)).map((m) => ({ id: m._id.toString(), from: m.role === "user" ? "me" : "assistant", text: m.text }));
}

/** Streams the answer. Both messages are saved once the answer is complete. */
export async function askTutor(user: SessionUser, bookId: string, number: string, message: MessageInput): Promise<ReadableStream<Uint8Array>> {
  const { book, lesson, content } = await findWrittenLesson(user.id, bookId, number);
  await hit("chat", user.id);
  try {
    const history = await latest(user.id, lesson._id, MEMORY);
    // A video is too expensive to send with every question, so its lesson text is enough.
    const source: AiInput[] = book.source === "pdf" ? await sourceOf("pdf").lessonInput(book, lesson) : [];
    const parts = await askStream(user.id, {
      purpose: "chat",
      system: chatPrompt(user.profile),
      input: [
        ...source,
        asSource(lessonText(lesson.title, content)),
        { type: "text", text: `${history.length ? `Earlier messages:\n${history.map((m) => `${m.role}: ${m.text}`).join("\n")}\n\n` : ""}${chatTask(message)}` },
      ],
    });
    const encoder = new TextEncoder();
    let answer = "";
    return new ReadableStream({
      async pull(controller) {
        try {
          const { done, value } = await parts.next();
          if (!done) {
            answer += value;
            controller.enqueue(encoder.encode(value));
            return;
          }
          await Messages.create([{ userId: user.id, lessonId: lesson._id, role: "user", text: shownText(message) }, { userId: user.id, lessonId: lesson._id, role: "assistant", text: answer }], { ordered: true });
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
      async cancel() {
        await parts.return(undefined);
      },
    });
  } catch (error) {
    await refund("chat", user.id);
    throw error;
  }
}
