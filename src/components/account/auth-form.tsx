"use client";

import Link from "next/link";
import { useState } from "react";
import { login, signup, type Account } from "@/lib/api-client";
import { useEnter } from "@/lib/use-enter";
import { Field, inputClass } from "../ui";
import { PasswordInput } from "../ui/password-input";
import { AccountForm, accountLink } from "./account-form";
import { VerifyForm } from "./verify-form";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const enter = useEnter();
  const [unverified, setUnverified] = useState<Account | null>(null);
  const isSignup = mode === "signup";
  if (unverified) return <VerifyForm account={unverified} onBack={() => setUnverified(null)} />;

  return (
    <AccountForm
      title={isSignup ? "Create your account" : "Log in"}
      intro={isSignup ? "Turn any book into short, simple lessons." : "Continue your lessons."}
      button={isSignup ? "Sign up" : "Log in"}
      onSubmit={async (read) => {
        const account = { email: read("email").trim(), password: read("password") };
        const entered = await (isSignup ? signup({ ...account, name: read("name") }) : login(account));
        if (entered) enter(entered);
        else setUnverified(account);
      }}
      footer={
        <>
          {isSignup ? "Have an account? " : "New here? "}
          <Link href={isSignup ? "/login" : "/signup"} className={accountLink}>{isSignup ? "Log in" : "Sign up"}</Link>
        </>
      }
    >
      {isSignup && (
        <Field label="Name">
          <input name="name" required maxLength={60} autoComplete="name" className={inputClass} />
        </Field>
      )}
      <Field label="Email">
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <div>
        <Field label="Password" htmlFor="password" hint={isSignup ? "At least 8 characters." : undefined}>
          <PasswordInput id="password" name="password" required minLength={isSignup ? 8 : undefined} autoComplete={isSignup ? "new-password" : "current-password"} />
        </Field>
        {!isSignup && <Link href="/forgot" className={`mt-3 inline-block text-sm ${accountLink}`}>Forgot password?</Link>}
      </div>
    </AccountForm>
  );
}
