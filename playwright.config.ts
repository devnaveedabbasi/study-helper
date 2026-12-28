import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:3100";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 4,
  timeout: 90_000,
  expect: { timeout: 15_000 },
  use: { baseURL: url, actionTimeout: 10_000, trace: "retain-on-failure" },
  // The test server has its own database and a fake AI, so tests cost nothing.
  webServer: [{ command: "node tests/mail-server.mjs", url: "http://localhost:3101", reuseExistingServer: false }, {
    command: "npm start -- -p 3100", url: `${url}/login`, timeout: 60_000, reuseExistingServer: false,
    env: { MONGODB_DB: "study_helper_test", AI_PROVIDER: "fake", RATE_LIMIT_SCALE: "1000", RESEND_URL: "http://localhost:3101" },
  }],
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
});
