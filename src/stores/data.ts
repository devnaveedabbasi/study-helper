import { create } from "zustand";

/** Goes up when screens must load again. */
export const useDataVersion = create(() => ({ version: 0 }));

/** Answers from the server, so going back to a screen shows it at once. */
let cache = new Map<string, unknown>();
export const dataCache = () => cache;

/** Called after every change. A slow answer from before the change can only write to the old map. */
export const forgetData = () => {
  cache = new Map();
};

/** Loads the data of the open screen again. */
export function refresh() {
  forgetData();
  useDataVersion.setState((s) => ({ version: s.version + 1 }));
}
