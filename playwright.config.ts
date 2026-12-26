import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:3100";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 3,
  timeout: 90_000,
  use: { baseURL: url, actionTimeout: 10_000 },
  webServer: { command: "npm start -- -p 3100", url: `${url}/login`, timeout: 60_000, reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
});
