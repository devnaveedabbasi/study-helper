"use client";

import clsx from "clsx";
import { CircleUser } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logout, resetDemo } from "@/mock/api";
import type { User } from "@/mock/types";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { IconButton } from "./ui";

const LINKS = [
  { href: "/books", label: "My books" },
  { href: "/review", label: "Revise" },
  { href: "/exam", label: "Exam plan" },
  { href: "/progress", label: "Progress" },
];

const itemClass = "block w-full rounded px-3 py-2.5 text-left text-sm hover:bg-panel";

export function Header({ user }: { user: User }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      const outside = e instanceof PointerEvent && !menu.current?.contains(e.target as Node);
      const escape = e instanceof KeyboardEvent && e.key === "Escape";
      if (outside || escape) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  async function leave(action: () => Promise<void>) {
    await action();
    router.replace("/login");
  }

  function reset() {
    if (window.confirm("Reset the demo? This clears all books and progress in this browser.")) leave(resetDemo);
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-6 border-b bg-bg px-4 sm:px-6">
      <Logo />
      <nav aria-label="Main" className="hidden gap-1 sm:flex">
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={path.startsWith(l.href) ? "page" : undefined}
            className={clsx("rounded-md px-3 py-2 text-sm", path.startsWith(l.href) ? "font-medium" : "text-soft hover:text-ink")}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center">
        <ThemeToggle />
        <div ref={menu} className="relative">
          <IconButton label="Account menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <CircleUser className="size-5" aria-hidden />
          </IconButton>
          {open && (
            <div className="absolute right-0 top-11 w-60 rounded-lg border bg-bg p-1.5 shadow-lg">
              <p className="truncate px-3 py-2 text-sm text-soft">{user.email}</p>
              {LINKS.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={clsx(itemClass, "sm:hidden")}>
                  {l.label}
                </Link>
              ))}
              <Link href="/profile" onClick={() => setOpen(false)} className={itemClass}>Profile</Link>
              <Link href="/credits" onClick={() => setOpen(false)} className={itemClass}>Photo credits</Link>
              <button type="button" onClick={reset} className={itemClass}>Reset demo</button>
              <button type="button" onClick={() => leave(logout)} className={itemClass}>Log out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
