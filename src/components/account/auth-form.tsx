"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { login, signup } from "@/mock/api";
import { Button, Field, inputClass } from "./ui";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const isSignup = mode === "signup";

  async function submit(form: FormData) {
    setBusy(true);
    const email = String(form.get("email"));
    // The password is never stored or used in this demo.
    const { onboarded } = isSignup ? await signup(String(form.get("name")), email) : await login(email);
    router.replace(onboarded ? "/books" : "/onboarding");
  }

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{isSignup ? "Create your account" : "Log in"}</h1>
      <p className="mt-2 text-soft">{isSignup ? "Turn any book into short, simple lessons." : "Continue your lessons."}</p>
      <form
        className="mt-8 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          submit(new FormData(e.currentTarget));
        }}
      >
        {isSignup && (
          <Field label="Name">
            <input name="name" required autoComplete="name" className={inputClass} />
          </Field>
        )}
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </Field>
        <Field label="Password" hint="This is a demo. Any password works, so don't use a real one.">
          <input name="password" type="password" required autoComplete="off" className={inputClass} />
        </Field>
        <Button type="submit" busy={busy} className="w-full">{isSignup ? "Sign up" : "Log in"}</Button>
      </form>
      <p className="mt-6 text-sm text-soft">
        {isSignup ? "Have an account? " : "New here? "}
        <Link href={isSignup ? "/login" : "/signup"} className="font-medium text-brand underline underline-offset-4">
          {isSignup ? "Log in" : "Sign up"}
        </Link>
      </p>
    </>
  );
}
