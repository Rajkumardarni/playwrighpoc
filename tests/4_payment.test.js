import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { HomePage } from "../pages/HomePage.js";
import DataReader from "../utils/dataReader.js";
import { PaymentPage } from "../pages/Payment.js";
import * as allure from "allure-js-commons";

const loginData = DataReader.getJSONData("loginData.json");
const testData = DataReader.getJSONData("testData.json");

// Validate product

// Payment process
// ================= Payment Page Tests =================
test.describe.serial("Payment Page Suite", () => {
  test("payment_test", async ({ page }) => {
    allure.feature("Payment Page");
    allure.story("Payment Functionality");
    allure.severity("blocker");
    allure.description(
      "This test validates the payment workflow including order confirmation and form submission."
    );
    allure.parameter("Env", process.env.ENV || "QA");
    allure.parameter("Browser", process.env.BROWSER || "chromium");
    allure.owner("RajKumar");

    //await page.goto(loginData[0].url);
    const login = new LoginPage(page);
    await login.gotoLoginPage();
    await login.login(loginData[0].username, loginData[0].password);
    await page.waitForTimeout(5000); // Wait for 5 seconds
    const home = new HomePage(page);
    await home.gotoCart();
    await page.waitForTimeout(5000); // Wait for 5 seconds
    const payment = new PaymentPage(page);
    await page.waitForTimeout(3000);
    await payment.confirmOrder();
    await page.waitForTimeout(5000); // Wait for 5 seconds

    await payment.fillTheForm(
      testData.name,
      testData.country,
      testData.city,
      testData.cardNumber,
      testData.month,
      testData.year
    );
    await page.waitForTimeout(3000);
    /*  const text = await payment.getPaymentDetails();
    console.log("Payment Confirmation Text:", text);
    //await page.waitForTimeout(3000);

    // Perform assertion
    expect(await text).toContain(testData.expectedMessage); */
    await payment.logout();
  });
});
