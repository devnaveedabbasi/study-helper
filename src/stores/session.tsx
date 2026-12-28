"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { createStore, useStore, type StoreApi } from "zustand";
import type { Profile } from "@/shared/inputs";
import type { User } from "@/shared/types";

type Session = User & { setProfile: (profile: Profile) => void };

const SessionContext = createContext<StoreApi<Session> | null>(null);

/** One store per page load, filled by the server. A shared store on the server could mix two users. */
export function SessionProvider({ user, children }: { user: User; children: ReactNode }) {
  const [store] = useState(() => createStore<Session>((set) => ({ ...user, setProfile: (profile) => set({ profile }) })));
  return <SessionContext value={store}>{children}</SessionContext>;
}

export function useSession<T>(select: (session: Session) => T): T {
  const store = useContext(SessionContext);
  if (!store) throw new Error("useSession needs SessionProvider.");
  return useStore(store, select);
}

export const useLanguage = () => useSession((s) => s.profile.language);
