import { defineConfig } from "@playwright/test";

const testPort = process.env.PORTFOLIO_TEST_PORT ?? "4187";
const baseURL = `http://127.0.0.1:${testPort}`;

export default defineConfig({
  testDir: "./tests/e2e",
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: "list",
  use: {
    baseURL,
    browserName: "chromium",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
    ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}),
  },
  webServer: {
    command: "node scripts/preview.mjs",
    env: { PORTFOLIO_PREVIEW_PORT: testPort },
    url: baseURL,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
