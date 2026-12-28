"use client";

import { ChevronDown } from "lucide-react";
import { INTEREST_PHOTOS } from "@/lib/interest-photos";
import type { WrittenView } from "@/lib/lesson";
import { langTag, pick } from "@/lib/text";
import type { Text } from "@/shared/lesson-schema";
import { useSession } from "@/stores/session";
import { ConceptStep } from "./concept-step";
import { Diagram } from "./diagram";
import { PhotoFigure } from "./photo-figure";
import { Section } from "./section";

/** The lesson itself, in the student's language. */
export function LessonBody({ content, interest }: Pick<WrittenView, "content" | "interest">) {
  const { language, level } = useSession((s) => s.profile);
  const t = (text: Text) => pick(text, language);

  return (
    <div lang={langTag(language)} className="text-[1.0625rem] leading-7">
      <Section title="Concept">
        <div className="space-y-6">{content.concept.map((step) => <ConceptStep key={step.en} step={step} language={language} />)}</div>
      </Section>
      <Section title="Think first">
        <p className="rounded-lg bg-tint px-4 py-3">{t(content.think)}</p>
      </Section>
      <Section title="Example">
        {interest ? (
          <div className="grid items-start gap-5 sm:grid-cols-[2fr_3fr]">
            <PhotoFigure photo={INTEREST_PHOTOS[interest]} small />
            <p>{t(content.example)}</p>
          </div>
        ) : (
          <p>{t(content.example)}</p>
        )}
      </Section>
      <Section title="Diagram"><Diagram data={content.diagram} language={language} /></Section>
      <Section title="Remember it">
        <p className="text-xl font-medium text-brand">{t(content.trick)}</p>
      </Section>
      <Section title="Notes">
        <ul className="list-disc space-y-2 pl-5 marker:text-brand">{content.notes.map((n) => <li key={n.en}>{t(n)}</li>)}</ul>
      </Section>
      {level === "some" && <Section title="Go deeper"><p>{t(content.deeper)}</p></Section>}
      {content.interview.length > 0 && (
        <Section title="Interview questions">
          <div className="divide-y border-y">
            {content.interview.map((q) => (
              <details key={q.question.en} className="group py-3">
                <summary className="flex list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                  {t(q.question)}
                  <ChevronDown className="size-4 shrink-0 text-soft transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-2 text-soft">{t(q.answer)}</p>
              </details>
            ))}
          </div>
        </Section>
      )}
      {language === "both" && (
        <div lang="en"><Section title="English summary"><p>{content.notes.map((n) => n.en).join(" ")}</p></Section></div>
      )}
    </div>
  );
}
