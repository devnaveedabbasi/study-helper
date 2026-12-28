import { CHAT_LABELS } from "./constants";
import type { MessageInput } from "./inputs";

/** How the student's message looks in the chat, now and after a reload. */
export const shownText = ({ action, text, quote }: MessageInput) =>
  `${quote && `“${quote}”\n\n`}${action === "ask" ? text : CHAT_LABELS[action]}`;
