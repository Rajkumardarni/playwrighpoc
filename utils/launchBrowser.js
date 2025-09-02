import { chromium, firefox, webkit } from "@playwright/test";

export async function launchBrowser(browserName) {
  let browser;

  if (browserName === "chromium") {
    browser = await chromium.launch({
      headless: false,
    });
  } else if (browserName === "firefox") {
    browser = await firefox.launch({ headless: false });
  } else if (browserName === "webkit") {
    browser = await webkit.launch({ headless: false });
  }

  // ✅ Fix: Remove deviceScaleFactor + Set viewport to null
  const context = await browser.newContext({
    viewport: null,
    deviceScaleFactor: undefined, // <-- Fixes the conflict
  });

  const page = await context.newPage();

  // ✅ Maximize window using JS after launch
  await page.evaluate(() => {
    window.moveTo(0, 0);
    window.resizeTo(screen.width, screen.height);
  });

  return { browser, context, page };
}
