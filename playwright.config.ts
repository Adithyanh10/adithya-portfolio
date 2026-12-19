import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  webServer: {
    command: "npm run dev:compat",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  fullyParallel: true,
  workers: 1,
  timeout: 60_000,
  forbidOnly: true,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      testMatch: "**/browser-compat.spec.ts",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "chrome",
      testMatch: "**/browser-compat.spec.ts",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    {
      name: "webkit-safari",
      testMatch: "**/browser-compat.spec.ts",
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "edge",
      testMatch: "**/browser-compat.spec.ts",
      use: { ...devices["Desktop Chrome"], channel: "msedge" },
    },
    {
      name: "mobile-chrome",
      testMatch: "**/browser-compat.spec.ts",
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "mobile-safari",
      testMatch: "**/browser-compat.spec.ts",
      use: { ...devices["iPhone 13"] },
    },
  ],
});
