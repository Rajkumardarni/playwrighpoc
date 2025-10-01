import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { HomePage } from "../pages/HomePage.js";
import { CartPage } from "../pages/CartPage.js";
import DataReader from "../utils/dataReader.js";
import * as allure from "allure-js-commons";

const loginData = DataReader.getJSONData("loginData.json");
const testData = DataReader.getJSONData("testData.json");

test.describe.serial("Cart Page Suite", () => {
  test("cart_test - Check Product in Cart", async ({ page }) => {
    //const allure = test.info().allure;
    //allure.label("feature", "Cart Page");
    //allure.label("story", "Cart Functionality");
    allure.feature("Cart Page");
    allure.story("Cart Functionality");
    allure.severity("critical");
    allure.description(
      "Validates that the added product is displayed correctly in the cart page"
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
    const cart = new CartPage(page);
    await page.waitForTimeout(3000);

    // Validate product in cart
    const status = await cart.checkProductInCart(testData.productName);
    await page.waitForTimeout(3000);
    // Perform assertion
    await expect(status).toBe(true);
  });
});
