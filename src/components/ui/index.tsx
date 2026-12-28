import clsx from "clsx";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";

/** Shared by buttons and links that look like buttons. */
export function buttonClass(variant: Variant = "primary", className?: string) {
  return clsx(
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors",
    "disabled:cursor-not-allowed disabled:opacity-50",
    variant === "primary" && "bg-brand text-brand-ink hover:opacity-90",
    variant === "outline" && "border bg-bg hover:bg-panel",
    variant === "ghost" && "text-soft hover:bg-panel hover:text-ink",
    className,
  );
}

export function Button({
  variant, busy, className, children, disabled, ...props
}: ComponentProps<"button"> & { variant?: Variant; busy?: boolean }) {
  return (
    <button type="button" {...props} disabled={disabled || busy} className={buttonClass(variant, className)}>
      {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export function IconButton({ label, className, ...props }: ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...props}
      className={clsx(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-md text-soft hover:bg-panel hover:text-ink",
        "disabled:cursor-not-allowed disabled:opacity-30",
        className,
      )}
    />
  );
}

export const inputClass =
  "w-full rounded-md border bg-bg px-3 py-2 text-base placeholder:text-soft focus-visible:outline-offset-0";

/** The label wraps the input. When there is also a button inside, give htmlFor, so the label names only the input. */
export function Field({ label, hint, htmlFor, children }: { label: string; hint?: string; htmlFor?: string; children: ReactNode }) {
  const Wrapper = htmlFor ? "div" : "label";
  const Label = htmlFor ? "label" : "span";
  return (
    <Wrapper className="block space-y-1.5">
      <Label htmlFor={htmlFor} className="block text-sm font-medium">{label}</Label>
      {children}
      {hint && <span className="block text-sm text-soft">{hint}</span>}
    </Wrapper>
  );
}

export function Page({ title, intro, action, children }: { title: string; intro?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
          {intro && <p className="mt-2 text-soft">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </main>
  );
}

export function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-line">
      <div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export function Loading({ text = "Loading…" }: { text?: string }) {
  return (
    <div role="status" className="flex min-h-60 items-center justify-center gap-2 text-sm text-soft">
      <LoaderCircle className="size-4 animate-spin" aria-hidden />
      {text}
    </div>
  );
}

/** Shows what went wrong. Empty text shows nothing. */
export function ErrorText({ children }: { children: string }) {
  return children ? <p role="alert" className="text-sm text-bad">{children}</p> : null;
}

/** A small filled state with one next step. */
export function Empty({ title, intro, href, label }: { title: string; intro: string; href: string; label: string }) {
  return (
    <Page title={title} intro={intro}>
      <Link href={href} className={buttonClass()}>{label}</Link>
    </Page>
  );
}

export function Stat({ title, value, text, strong, children }: { title: string; value: number; text: string; strong?: boolean; children: ReactNode }) {
  return (
    <section className="flex flex-col items-start rounded-lg border p-6">
      <h2 className="text-lg font-medium">{title}</h2>
      <p className={clsx("mt-3 text-4xl font-semibold tabular-nums", strong && "text-brand")}>{value}</p>
      <p className="mb-6 mt-2 text-sm text-soft">{text}</p>
      <div className="mt-auto">{children}</div>
    </section>
  );
}
