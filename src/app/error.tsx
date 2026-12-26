"use client";

import { Button } from "@/components/ui";

export default function ErrorPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="mb-6 mt-2 text-soft">Your saved lessons are safe. Load the page again.</p>
      <Button onClick={() => window.location.reload()}>Reload</Button>
    </main>
  );
}
