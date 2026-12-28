"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { useAction } from "@/lib/use-action";
import { Button, ErrorText } from "../ui";

const never = () => () => undefined;
/** false until the page can react. A form sent before that would only reload the page and lose what was typed. */
const useReady = () => useSyncExternalStore(never, () => true, () => false);

/** The shared frame of the login, signup, code and password forms. */
export function AccountForm({ title, intro, button, onSubmit, children, footer }: {
  title: string; intro: ReactNode; button: string; onSubmit: (read: (name: string) => string) => Promise<void>; children: ReactNode; footer: ReactNode;
}) {
  const ready = useReady();
  const { run, busy, error } = useAction(async (form: FormData) => onSubmit((name) => String(form.get(name) ?? "")));
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 break-words text-soft">{intro}</p>
      <form
        method="post"
        className="mt-8 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          run(new FormData(e.currentTarget));
        }}
      >
        {children}
        <ErrorText>{error}</ErrorText>
        <Button type="submit" busy={busy} disabled={!ready} className="w-full">{button}</Button>
      </form>
      <div className="mt-6 text-sm text-soft">{footer}</div>
    </>
  );
}

export const accountLink = "font-medium text-brand underline underline-offset-4";
