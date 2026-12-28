"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { login, signup } from "@/lib/api-client";
import { useAction } from "@/lib/use-action";
import { Button, ErrorText, Field, inputClass } from "../ui";
import { PasswordInput } from "../ui/password-input";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const isSignup = mode === "signup";
  const { run, busy, error } = useAction(async (form: FormData) => {
    const text = (name: string) => String(form.get(name) ?? "");
    const account = { email: text("email"), password: text("password") };
    const { onboarded } = await (isSignup ? signup({ ...account, name: text("name") }) : login(account));
    router.replace(onboarded ? "/books" : "/onboarding");
  });

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{isSignup ? "Create your account" : "Log in"}</h1>
      <p className="mt-2 text-soft">{isSignup ? "Turn any book into short, simple lessons." : "Continue your lessons."}</p>
      <form
        method="post"
        className="mt-8 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          run(new FormData(e.currentTarget));
        }}
      >
        {isSignup && (
          <Field label="Name">
            <input name="name" required maxLength={60} autoComplete="name" className={inputClass} />
          </Field>
        )}
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </Field>
        <Field label="Password" htmlFor="password" hint={isSignup ? "At least 8 characters." : undefined}>
          <PasswordInput id="password" name="password" required minLength={isSignup ? 8 : undefined} autoComplete={isSignup ? "new-password" : "current-password"} />
        </Field>
        <ErrorText>{error}</ErrorText>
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
