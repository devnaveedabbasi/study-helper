"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Leaves the page when a target is given. */
export function useRedirect(target: string | null | undefined) {
  const router = useRouter();
  useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);
}
