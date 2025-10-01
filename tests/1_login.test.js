import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import * as allure from "allure-js-commons";

import DataReader from "../utils/dataReader.js";

const testData = DataReader.getJSONData("loginData.json");

test.describe("Login Test Suite", () => {
  for (const data of testData) {
    test(`Login test for ${data.username}`, async ({ page }) => {
      //const allure = test.info().allure;
      // If this is undefined here → reporter not loaded
      if (!allure) {
        console.error("Allure object is undefined! Reporter not attached.");
        return;
      }
      // Allure metadata
      //allure.label("feature", "Login Feature");
      //allure.label("story", "Valid Login");
      allure.feature("Login Page");
      allure.story("Valid Login");
      allure.severity("critical");
      allure.description(
        `This test validates login functionality for username: ${data.username}`
      );
      allure.parameter("Env", process.env.ENV || "QA");
      allure.parameter("Browser", process.env.BROWSER || "chromium");
      allure.owner("RajKumar");

      const login = new LoginPage(page);
      await login.gotoLoginPage();
      await page.waitForTimeout(3000); // Wait for 3 seconds
      var logintxt = await login.getLogginPagetxt();
      console.log("Login Page Text:", logintxt);
      // Perform assertion
      await expect(logintxt).toContain("Log in");
      await page.waitForTimeout(3000); // Wait for 3 seconds
      await login.login(data.username, data.password);

      if (data.expected === "Dashboard") {
        // Validate successful login by checking for the presence of a logout button
        await page.waitForTimeout(3000); // Wait for 3 seconds
        await expect(login.getLoggedInUsername()).toContain(data.username);
      } else {
        page.once("dialog", async (dialog) => {
          expect(dialog.message()).toContain("User does not exist");
          await dialog.dismiss();
        });
      }
    });
  }
});
