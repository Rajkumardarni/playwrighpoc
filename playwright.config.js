import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30 * 1000,
  retries: 0,
  reporter: [
    ["list"],
    ["allure-playwright", { outputFolder: "my-allure-results" }],
  ],
  use: {
    headless: false,
    viewport: null, // Disable default viewport size
    launchOptions: {
      args: ["--start-maximized"], // Maximize browser on launch
      screenshot: "only-on-failure",
    },
    video: "retain-on-failure",
    trace: "on", // ✅ Enable trace for all tests
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
