import { defineConfig } from "@playwright/test";

const baseURL = process.env.DOCS_TEST_URL || "http://localhost:3300";
export default defineConfig({
  testDir: "./tests",
  use: { baseURL, channel: process.env.PLAYWRIGHT_CHANNEL || undefined },
  webServer: process.env.DOCS_TEST_URL
    ? undefined
    : {
        command: "pnpm dev",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
