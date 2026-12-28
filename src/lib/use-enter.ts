"use client";

import { useRouter } from "next/navigation";
import type { Entered } from "./api-client";

/** Opens the first screen after a login. */
export function useEnter() {
  const router = useRouter();
  return ({ onboarded }: Entered) => router.replace(onboarded ? "/books" : "/onboarding");
}
