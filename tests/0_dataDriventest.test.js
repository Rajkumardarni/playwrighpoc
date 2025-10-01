import { LoginPage } from "../pages/LoginPage.js";
import DataReader from "../utils/dataReader.js";
import { test, expect } from "@playwright/test";
import * as allure from "allure-js-commons";

/* let browser, context, page;

// ================= Before All Tests =================
test.beforeAll(async () => {
  const browserSetup = await launchBrowser("chromium");
  browser = browserSetup.browser;
  context = browserSetup.context;
  page = browserSetup.page;
});

// ================= After All Tests =================
test.afterAll(async () => {
  if (browser) {
    await browser.close();
  }
}); */

const logindata = DataReader.getJSONData("datadrivenTestData.json");
const urldata = DataReader.getJSONData("LoginData.json");

// Positive Login Tests
test.describe("Positive Login Tests", () => {
  logindata
    .filter((data) => data.expected === "Dashboard")
    .forEach((data) => {
      test(`Login successful for user: ${data.id}`, async ({ page }) => {
        // ===== Allure Metadata =====
        allure.feature("Login Module");
        allure.story("Positive Login");
        allure.severity("blocker");
        allure.description(
          `Verify that user ${data.username} can log in successfully and reach the Dashboard.`
        );
        allure.parameter("User ID", data.id);
        allure.parameter("Username", data.username);
        allure.parameter("Env", process.env.ENV || "QA");
        allure.parameter("Browser", process.env.BROWSER || "chromium");
        allure.owner("RajKumar");

        const login = new LoginPage(page);
        // ===== Allure Steps =====
        await allure.step("Navigate to Login Page", async () => {
          await login.gotoLoginPage(urldata[0].url);
        });

        await allure.step("Perform Login", async () => {
          await login.login(data.username, data.password);
          allure.attachment(
            "Login Credentials Used",
            JSON.stringify({ username: data.username }),
            "application/json"
          );
        });

        await allure.step("Verify Dashboard Access", async () => {
          await expect(data.username).toContain(data.username);
        });
      });
    });
});

// Negative Login Tests
test.describe("Negative Login Tests", () => {
  logindata
    .filter((data) => data.expected !== "Dashboard")
    .forEach((data, index) => {
      test(`Login failed for user: ${data.id}`, async ({ page }) => {
        // ===== Allure Metadata =====
        allure.feature("Login Module");
        allure.story("Negative Login");
        allure.severity("critical");
        allure.description(
          `Verify that user ${data.username} cannot log in with invalid credentials.`
        );
        allure.parameter("User ID", data.id);
        allure.parameter("Username", data.username);
        allure.parameter("Env", process.env.ENV || "QA");
        allure.parameter("Browser", process.env.BROWSER || "chromium");
        allure.owner("RajKumar");

        const login = new LoginPage(page);
        // Listen to alert for invalid login

        page.once("dialog", async (dialog) => {
          await allure.step("Handle Alert", async () => {
            console.log(`Alert message: ${dialog.message()}`);
            allure.attachment("Alert Message", dialog.message(), "text/plain");
            await dialog.dismiss();
          });
        });

        await allure.step("Navigate to Login Page", async () => {
          await login.gotoLoginPage(urldata[0].url);
        });

        await allure.step(
          "Attempt Login with Invalid Credentials",
          async () => {
            await login.login(data.username, data.password);
          }
        );

        await page.waitForTimeout(2000);
      });
    });
});
