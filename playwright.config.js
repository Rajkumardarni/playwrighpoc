import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.test.js",
  timeout: 30 * 1000,
  retries: 0,
  fullyParallel: false, // Disable parallel execution
  workers: 1, // Single worker for serial execution
  // Run global setup before tests
  //globalSetup: "./global-setup.js",
  reporter: [
    ["list"], // default reporter
    ["html", { open: "always" }], // HTML report open by default
    ["allure-playwright", { outputFolder: "allure-results" }], // Allure report
  ],
  use: {
    headless: false, // Disable parallel execution
    //viewport: { width: 1280, height: 720 },

    viewport: null, // Disable default viewport size
    launchOptions: {
      args: ["--start-maximized"], // Maximize browser on launch
    },
    screenshot: "only-on-failure", // Capture screenshot on failure
    //storageState: "storageState.json", // // Reuse login session
    video: "retain-on-failure", // Record video on failure
    trace: "on", // ✅ Enable trace for all tests
  },
  projects: [
    {
      name: "E-commerce", // run tests in Chromium browser
      use: { ...devices["Desktop Chrome"] },
    },
    /*{
      name: "firefox", // run tests in Firefox browser
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit", // run tests in WebKit browser
      use: { ...devices["Desktop Safari"] },
    },*/
  ],
});
