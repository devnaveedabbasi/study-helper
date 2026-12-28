import type { Language } from "@/shared/inputs";
import type { Text } from "@/shared/lesson-schema";

/** "both" shows Roman Urdu. The lesson page adds a short English summary. */
export const pick = (text: Text, language: Language) => (language === "en" ? text.en : text.ur);
export const langTag = (language: Language) => (language === "en" ? "en" : "ur-Latn");
