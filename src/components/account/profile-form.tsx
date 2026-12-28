"use client";

import { useState, type ReactNode } from "react";
import { useAction } from "@/lib/use-action";
import type { Interest, Language, Profile } from "@/shared/inputs";
import { Button, ErrorText } from "../ui";

const OCCUPATIONS: [NonNullable<Profile["occupation"]>, string][] = [
  ["student", "Student"], ["developer", "Developer"], ["teacher", "Teacher"], ["shopkeeper", "Shopkeeper"],
];
const INTERESTS: [Interest, string][] = [
  ["cricket", "Cricket"], ["gaming", "Gaming"], ["cooking", "Cooking"], ["business", "Business"],
];
const LEVELS: [Profile["level"], string][] = [["new", "Completely new"], ["some", "I know a little"]];
const LANGUAGES: [Language, string][] = [["en", "Simple English"], ["roman_ur", "Roman Urdu"], ["both", "Both"]];

function Question<T extends string>({ title, why, name, options, selected, onPick, many = false }: {
  title: string; why: string; name: string; options: [T, string][]; selected: T[]; onPick: (value: T) => void; many?: boolean;
}): ReactNode {
  return (
    <fieldset>
      <legend className="font-medium">{title}</legend>
      <p className="mt-1 text-sm text-soft">{why}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map(([value, label]) => (
          <label
            key={value}
            className="flex min-h-10 cursor-pointer items-center rounded-md border px-4 text-sm hover:bg-panel has-checked:border-brand has-checked:bg-tint has-checked:font-medium has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
          >
            <input
              type={many ? "checkbox" : "radio"}
              name={name}
              checked={selected.includes(value)}
              onChange={() => onPick(value)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ProfileForm({ initial, onSave, saveLabel, extra }: {
  initial: Profile; onSave: (profile: Profile) => Promise<void>; saveLabel: string; extra?: ReactNode;
}) {
  const [profile, setProfile] = useState(initial);
  const { run, busy, error } = useAction(onSave);
  const set = (change: Partial<Profile>) => setProfile((p) => ({ ...p, ...change }));

  return (
    <div className="space-y-8">
      <Question title="What do you do?" why="Lessons speak to you in the right way." name="occupation" options={OCCUPATIONS}
        selected={profile.occupation ? [profile.occupation] : []} onPick={(occupation) => set({ occupation })} />
      <Question title="What do you like?" why="Your first choice is used in lesson examples." name="interests" many options={INTERESTS}
        selected={profile.interests}
        onPick={(i) => set({ interests: profile.interests.includes(i) ? profile.interests.filter((x) => x !== i) : [...profile.interests, i] })} />
      <Question title="How much do you know?" why="We set how deep each lesson goes." name="level" options={LEVELS}
        selected={[profile.level]} onPick={(level) => set({ level })} />
      <Question title="Lesson language?" why="Both means Roman Urdu with a short English summary." name="language" options={LANGUAGES}
        selected={[profile.language]} onPick={(language) => set({ language })} />
      <ErrorText>{error}</ErrorText>
      <div className="flex flex-wrap gap-3">
        <Button busy={busy} onClick={() => run(profile)}>{saveLabel}</Button>
        {extra}
      </div>
    </div>
  );
}
