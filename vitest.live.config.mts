import { mergeConfig } from "vitest/config";
import base from "./vitest.config.mjs";

/** Calls the real Gemini and Cloudinary. Costs a few cents, so it never runs with npm test. */
const config = mergeConfig(base, { test: { testTimeout: 300_000, disableConsoleIntercept: true } });
config.test.include = ["tests/live/**/*.test.ts"];
export default config;
