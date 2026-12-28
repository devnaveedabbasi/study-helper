"use client";

import Link from "next/link";
import { useState } from "react";
import { resetPassword, sendCode } from "@/lib/api-client";
import { useEnter } from "@/lib/use-enter";
import { Field, inputClass } from "../ui";
import { PasswordInput } from "../ui/password-input";
import { AccountForm, accountLink } from "./account-form";
import { CodeField } from "./code-field";

/** First the email, then the code with a new password. */
export function ResetForm() {
  const enter = useEnter();
  const [email, setEmail] = useState("");

  if (!email) {
    return (
      <AccountForm
        key="email"
        title="Forgot password?"
        intro="Write your email. We will send you a code."
        button="Send code"
        onSubmit={async (read) => {
          const typed = read("email").trim();
          await sendCode(typed, "reset");
          setEmail(typed);
        }}
        footer={<Link href="/login" className={accountLink}>Back to log in</Link>}
      >
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </Field>
      </AccountForm>
    );
  }
  return (
    <AccountForm
      key="code"
      title="Choose a new password"
      intro={<>If <strong>{email}</strong> has an account, we sent a code to it.</>}
      button="Save and log in"
      onSubmit={async (read) => enter(await resetPassword({ email, code: read("code"), password: read("password") }))}
      footer={<button type="button" onClick={() => setEmail("")} className={accountLink}>Use another email</button>}
    >
      <CodeField email={email} purpose="reset" />
      <Field label="New password" htmlFor="password" hint="At least 8 characters. You will be logged out on other devices.">
        <PasswordInput id="password" name="password" required minLength={8} autoComplete="new-password" />
      </Field>
    </AccountForm>
  );
}
