// global-setup.js
import { chromium } from "@playwright/test";
import fs from "fs";
import DataReader from "./utils/dataReader.js";

const loginData = DataReader.getJSONData("globalData.json");

export default async function globalSetup() {
  console.log("Logging in once globally...");

  //  Validate URL before proceeding
  if (!loginData.url) {
    throw new Error("URL is missing in globalData.json!");
  }

  //  Skip login if storageState already exists
  if (fs.existsSync("storageState.json")) {
    console.log(" Using existing storageState.json");
    return;
  }

  // Launch browser
  const browser = await chromium.launch({ headless: false });
  //const context = await browser.newContext();
  const context = await browser.newContext({
    viewport: null, // Use full screen
    deviceScaleFactor: undefined, // Prevents viewport conflicts
  });
  const page = await context.newPage();
  // Maimize window after launch

  await page.evaluate(() => {
    window.moveTo(0, 0);
    window.resizeTo(screen.width, screen.height);
  });

  // Navigate to URL
  await page.goto(loginData.url);

  await page.click("#login2");
  // Pick first user from JSON for login
  const user = loginData.loginData[0];
  await page.fill("#loginusername", user.username);
  await page.fill("#loginpassword", user.password);
  await page.click("//button[text()='Log in']");

  // Wait for login success
  await page.waitForSelector("#nameofuser");

  // Save session for reuse
  await context.storageState({ path: "storageState.json" });

  console.log("storageState.json generated successfully!");

  //  Close browser
  await browser.close();
}
