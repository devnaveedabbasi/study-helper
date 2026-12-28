import clsx from "clsx";
import { langTag, pick } from "@/lib/text";
import type { Language } from "@/shared/inputs";
import type { QuizQuestion } from "@/shared/lesson-schema";
import type { Message } from "@/stores/assistant";

function QuizReply({ quiz, choice, language, onChoose }: { quiz: QuizQuestion; choice?: number; language: Language; onChoose: (choice: number) => void }) {
  const answered = choice !== undefined;
  return (
    <div className="space-y-2">
      <p>{pick(quiz.question, language)}</p>
      {quiz.options.map((option, i) => (
        <button
          key={i}
          type="button"
          disabled={answered}
          onClick={() => onChoose(i)}
          className={clsx(
            "block w-full rounded-md border bg-bg px-3 py-2 text-left",
            !answered && "hover:border-brand",
            answered && i === quiz.correct && "border-brand font-medium",
            answered && i === choice && i !== quiz.correct && "border-bad text-bad",
          )}
        >
          {pick(option, language)}
        </button>
      ))}
      {answered && <p><strong>{choice === quiz.correct ? "Correct. " : "Not quite. "}</strong>{pick(quiz.reason, language)}</p>}
    </div>
  );
}

export function ChatMessage({ message, language, onChoose }: { message: Message; language: Language; onChoose: (choice: number) => void }) {
  const { from, text, quiz, choice } = message;
  return (
    <div lang={from === "assistant" ? langTag(language) : undefined} className={clsx("whitespace-pre-line break-words", from === "me" ? "ml-8 rounded-lg bg-tint px-3 py-2" : "mr-2")}>
      {text}
      {quiz && <QuizReply quiz={quiz} choice={choice} language={language} onChoose={onChoose} />}
    </div>
  );
}
