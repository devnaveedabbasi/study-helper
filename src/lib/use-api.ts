"use client";

import { useEffect, useEffectEvent, useState, useSyncExternalStore } from "react";

let version = 0;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Call after a change so every screen loads fresh data. */
export function refresh() {
  version += 1;
  listeners.forEach((listener) => listener());
}

/** Loads data and reloads it after refresh(). Returns undefined while loading. */
export function useApi<T>(key: string, load: () => Promise<T>): T | undefined {
  const [state, setState] = useState<{ key: string; data: T }>();
  const current = useSyncExternalStore(subscribe, () => version, () => 0);
  const run = useEffectEvent(load);

  useEffect(() => {
    let active = true;
    run().then((data) => {
      if (active) setState({ key, data });
    });
    return () => {
      active = false;
    };
  }, [key, current]);

  return state?.key === key ? state.data : undefined;
}
