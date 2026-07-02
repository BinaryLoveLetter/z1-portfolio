import { defineConfig, devices } from "@playwright/test";

const port = process.env.PORT ?? "3000";
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${port}`;
const serverCommand = process.env.PLAYWRIGHT_SERVER_COMMAND ?? `npm run dev -- -p ${port}`;
const configuredWebServerTimeout = Number(process.env.PLAYWRIGHT_WEB_SERVER_TIMEOUT_MS);
const webServerTimeout =
  Number.isFinite(configuredWebServerTimeout) && configuredWebServerTimeout > 0
    ? configuredWebServerTimeout
    : 180_000;
const showcaseVisualTest = /showcase\.visual\.spec\.ts/;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 2,
  reporter: process.env.CI
    ? [
        ["github"],
        ["html", { outputFolder: "playwright-report", open: "never" }],
      ]
    : [
        ["list"],
        ["html", { outputFolder: "playwright-report", open: "never" }],
      ],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-chromium",
      testMatch: showcaseVisualTest,
      use: { ...devices["Pixel 5"] },
    },
    {
      name: "chromium-reduced-motion",
      testMatch: showcaseVisualTest,
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: serverCommand,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: webServerTimeout,
      },
});
