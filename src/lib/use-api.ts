"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { dataCache, useDataVersion } from "@/stores/data";

type Result<T> = { key: string; data?: T; error?: unknown };

/** Loads data and loads it again after refresh(). Undefined while loading. Errors go to the error page. */
export function useApi<T>(key: string, load: () => Promise<T>): T | undefined {
  const [result, setResult] = useState<Result<T>>();
  const version = useDataVersion((s) => s.version);
  const run = useEffectEvent(load);

  useEffect(() => {
    let active = true;
    const cache = dataCache();
    run().then(
      (data) => {
        cache.set(key, data);
        if (active) setResult({ key, data });
      },
      (error: unknown) => {
        if (active) setResult({ key, error });
      },
    );
    return () => {
      active = false;
    };
  }, [key, version]);

  if (result?.key !== key) return dataCache().get(key) as T | undefined;
  if (result.error) throw result.error;
  return result.data;
}
