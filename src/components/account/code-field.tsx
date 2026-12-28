"use client";

import { useEffect, useState } from "react";
import { sendCode } from "@/lib/api-client";
import { useAction } from "@/lib/use-action";
import { CODE_MINUTES } from "@/shared/constants";
import type { CodePurpose } from "@/shared/inputs";
import { Button, ErrorText, Field, inputClass } from "../ui";

const WAIT_SECONDS = 60;

/** The box for the emailed code, with a button to send a new one. */
export function CodeField({ email, purpose }: { email: string; purpose: CodePurpose }) {
  const [wait, setWait] = useState(WAIT_SECONDS);
  const { run, busy, error } = useAction(async () => {
    await sendCode(email, purpose);
    setWait(WAIT_SECONDS);
  });

  useEffect(() => {
    if (wait === 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  return (
    <div>
      <Field label="6-digit code" hint={`It works for ${CODE_MINUTES} minutes. No email? Check your spam folder.`}>
        <input name="code" required autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} title="6 digits" className={`${inputClass} text-lg tracking-[0.3em] tabular-nums`} />
      </Field>
      <Button variant="ghost" className="-ml-4 mt-1" busy={busy} disabled={wait > 0} onClick={run}>
        {wait > 0 ? `Send a new code in ${wait} s` : "Send a new code"}
      </Button>
      <ErrorText>{error}</ErrorText>
    </div>
  );
}
