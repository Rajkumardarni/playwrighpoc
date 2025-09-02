import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { HomePage } from "../pages/HomePage.js";
import { CartPage } from "../pages/CartPage.js";
import DataReader from "../utils/dataReader.js";
import { launchBrowser } from "../utils/launchBrowser.js";
import { PaymentPage } from "../pages/Payment.js";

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
      const login = new LoginPage(page);
      await login.gotoLoginPage();
      await login.login(data.username, data.password);
      await page.waitForTimeout(3000);
    });
  }
});

// ================= Home Page Tests =================
test.describe("Home Page Suite", () => {
  test("home_test - Add Product to Cart", async () => {
    const home = new HomePage(page);
    await home.addProductToCart("Nexus 6");
    await page.waitForTimeout(3000);
    await home.gotoCart();
  });
});

// ================= Cart Page Tests =================
test.describe("Cart Page Suite", () => {
  test("cart_test - Check Product in Cart", async () => {
    const cart = new CartPage(page);
    await page.waitForTimeout(3000);
    const status = await cart.checkProductInCart(externalData.productName);
    await expect(status).toBe(true);
  });
});

// ================= Payment Page Tests =================
test.describe("Payment Page Suite", () => {
  test("payment_test", async () => {
    const payment = new PaymentPage(page);
    await page.waitForTimeout(3000);
    await payment.confirmOrder();

    await payment.fillTheForm(
      externalData.name,
      externalData.country,
      externalData.city,
      externalData.cardNumber,
      externalData.month,
      externalData.year
    );
    await page.waitForTimeout(3000);
  });

  test("confirm_payment_test", async () => {
    const payment = new PaymentPage(page);
    const text = await payment.getPaymentDetails();
    expect(await text).toContain(externalData.expectedMessage);
  });
});
