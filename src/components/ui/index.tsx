import clsx from "clsx";
import { LoaderCircle } from "lucide-react";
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

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="block text-sm text-soft">{hint}</span>}
    </label>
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

export function DemoNote() {
  return <p className="rounded-md bg-panel px-3 py-2 text-sm text-soft">Demo content: new courses use our sample AWS lessons.</p>;
}
