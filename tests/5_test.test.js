import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { HomePage } from "../pages/HomePage.js";
import { CartPage } from "../pages/CartPage.js";
import DataReader from "../utils/dataReader.js";
import { launchBrowser } from "../utils/launchBrowser.js";
import { PaymentPage } from "../pages/Payment.js";
import * as allure from "allure-js-commons";
const testData = DataReader.getJSONData("loginData.json");
const externalData = DataReader.getJSONData("testData.json");
let browser, context, page;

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
});

// ================= Login Tests =================
test.describe("Login Test Suite", () => {
  for (const data of testData) {
    test("login_test-Signin", async () => {
      // Add environment details
      allure.parameter("Environment", process.env.ENV || "QA");
      allure.parameter("Browser", process.env.BROWSER || "chromium");
      allure.parameter("Build", process.env.BUILD_ID || "local-build");
      allure.owner("RajKumar");

      allure.feature("Login Module");
      allure.story("User Signin");
      allure.severity("blocker");
      allure.description("Validate login functionality with credentials.");
      allure.parameter("Username", data.username);
      const login = new LoginPage(page);

      await allure.step("Navigate to Login Page", async () => {
        await login.gotoLoginPage();
      });
      //await login.gotoLoginPage();
      await allure.step("Perform Login", async () => {
        await login.login(data.username, data.password);
        allure.attachment(
          "Credentials Used",
          JSON.stringify(data),
          "application/json"
        );
      });
      //await login.login(data.username, data.password);
      await page.waitForTimeout(3000);
    });
  }
});

// ================= Home Page Tests =================
test.describe("Home Page Suite", () => {
  test("home_test - Add Product to Cart", async () => {
    allure.parameter("Environment", process.env.ENV || "QA");
    allure.parameter("Browser", process.env.BROWSER || "chromium");
    allure.parameter("Build", process.env.BUILD_ID || "local-build");
    allure.owner("RajKumar");

    allure.feature("Home Module");
    allure.story("Add Product to Cart");
    allure.severity("critical");
    const home = new HomePage(page);
    await allure.step("Add product Nexus 6 to cart", async () => {
      await home.addProductToCart("Nexus 6");
    });
    //await home.addProductToCart("Nexus 6");
    await page.waitForTimeout(3000);
    //await home.gotoCart();
    await allure.step("Go to Cart Page", async () => {
      await home.gotoCart();
    });
  });
});

// ================= Cart Page Tests =================
test.describe("Cart Page Suite", () => {
  test("cart_test - Check Product in Cart", async () => {
    allure.parameter("Environment", process.env.ENV || "QA");
    allure.parameter("Browser", process.env.BROWSER || "chromium");
    allure.parameter("Build", process.env.BUILD_ID || "local-build");
    allure.owner("RajKumar");
    allure.feature("Cart Module");
    allure.story("Validate Product in Cart");
    allure.severity("critical");
    allure.parameter("Expected Product", externalData.productName);
    const cart = new CartPage(page);
    await page.waitForTimeout(3000);

    await allure.step("Verify product exists in cart", async () => {
      const status = await cart.checkProductInCart(externalData.productName);
      allure.attachment("Cart Check Result", status.toString(), "text/plain");
      await expect(status).toBe(true);
    });
    //const status = await cart.checkProductInCart(externalData.productName);
    //await expect(status).toBe(true);
  });
});

// ================= Payment Page Tests =================
test.describe("Payment Page Suite", () => {
  test("payment_test", async () => {
    allure.parameter("Environment", process.env.ENV || "QA");
    allure.parameter("Browser", process.env.BROWSER || "chromium");
    allure.parameter("Build", process.env.BUILD_ID || "local-build");
    allure.owner("RajKumar");

    allure.feature("Payment Module");
    allure.story("Place Order");
    allure.severity("blocker");
    allure.description(
      "Fill checkout form, confirm order, and validate success message."
    );
    const payment = new PaymentPage(page);
    await page.waitForTimeout(3000);
    await allure.step("Confirm Order", async () => {
      await payment.confirmOrder();
    });

    //await payment.confirmOrder();

    await allure.step("Fill Payment Form", async () => {
      await payment.fillTheForm(
        externalData.name,
        externalData.country,
        externalData.city,
        externalData.cardNumber,
        externalData.month,
        externalData.year
      );
    });

    /*  await payment.fillTheForm(
      externalData.name,
      externalData.country,
      externalData.city,
      externalData.cardNumber,
      externalData.month,
      externalData.year
    ); */
    //const text = await payment.getPaymentDetails();
    //expect(await text).toContain(externalData.expectedMessage);
    await allure.step("Validate Payment Success Message", async () => {
      allure.attachment("Payment Details", text, "text/plain");
      expect(text).toContain(externalData.expectedMessage);
    });
  });
});
