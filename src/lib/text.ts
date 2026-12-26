import type { Language, Text } from "@/mock/types";

/** "both" shows Roman Urdu. The lesson page adds a short English summary. */
export const pick = (text: Text, language: Language) => (language === "en" ? text.en : text.ur);
export const langTag = (language: Language) => (language === "en" ? "en" : "ur-Latn");
