import { chromium, firefox, webkit } from "@playwright/test";

let browser; // Global variable

// ✅ Function to launch browser
export async function launchBrowser(browserName = "chromium") {
  // Launch browser based on name
  if (browserName === "chromium") {
    browser = await chromium.launch({ headless: false });
  } else if (browserName === "firefox") {
    browser = await firefox.launch({ headless: false });
  } else if (browserName === "webkit") {
    browser = await webkit.launch({ headless: false });
  } else {
    throw new Error(`❌ Invalid browser name: ${browserName}`);
  }

  // Create new browser context
  const context = await browser.newContext({
    viewport: null, // Use full screen
    deviceScaleFactor: undefined, // Prevents viewport conflicts
  });

  // Create a new page
  const page = await context.newPage();

  // ✅ Maximize window after launch
  await page.evaluate(() => {
    window.moveTo(0, 0);
    window.resizeTo(screen.width, screen.height);
  });

  console.log(`🚀 Browser launched: ${browserName}`);

  return { browser, context, page };
}

// ✅ Function to close browser
export async function teardown() {
  if (browser) {
    await browser.close();
    console.log("🛑 Browser closed after all tests");
  } else {
    console.log("⚠ No browser instance found to close");
  }
}
