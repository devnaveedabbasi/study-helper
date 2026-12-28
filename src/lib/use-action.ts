"use client";

import { useState } from "react";

/** Runs something the user started. Keeps busy and error, so forms do not repeat this. */
export function useAction<Args extends unknown[]>(action: (...args: Args) => Promise<void>) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run(...args: Args) {
    setBusy(true);
    setError("");
    try {
      await action(...args);
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Something went wrong. Try again.");
    }
    setBusy(false);
  }

  return { run, busy, error, setError };
}
