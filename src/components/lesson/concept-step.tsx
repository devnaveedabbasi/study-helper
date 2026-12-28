import type { Language } from "@/shared/inputs";
import type { ConceptStep as Step } from "@/shared/lesson-schema";
import { pick } from "@/lib/text";

export function ConceptStep({ step, language }: { step: Step; language: Language }) {
  return (
    <div>
      {step.title && <h3 lang="en" className="mb-1 font-semibold">{step.title}</h3>}
      <p>{pick(step, language)}</p>
      {step.code && (
        <pre lang="en" tabIndex={0} aria-label="Code" className="mt-3 overflow-x-auto rounded-lg border bg-panel px-4 py-3 text-sm leading-6"><code>{step.code}</code></pre>
      )}
    </div>
  );
}
