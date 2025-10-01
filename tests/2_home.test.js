import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { HomePage } from "../pages/HomePage.js";
import DataReader from "../utils/dataReader.js";
import * as allure from "allure-js-commons";

const loginData = DataReader.getJSONData("loginData.json");
const testData = DataReader.getJSONData("testData.json");

test.describe.serial("Home Page Suite", () => {
  test("Add Product to Cart", async ({ page }) => {
    //const allure = test.info().allure;

    if (!allure) {
      console.error("Allure object is undefined! Reporter not attached.");
      return;
    }
    //allure.label("feature", "Home Page");
    //allure.label("story", "Add Product to Cart");
    allure.feature("Home Page");
    allure.story("Add Product to Cart");
    allure.severity("critical");
    allure.description("Validates that a user can add a product to the cart");
    allure.parameter("Env", process.env.ENV || "QA");
    allure.parameter("Browser", process.env.BROWSER || "chromium");
    allure.owner("RajKumar");

    const login = new LoginPage(page);
    //await login.gotoLoginPage();
    await page.goto(loginData[0].url);
    await login.login(loginData[0].username, loginData[0].password);
    await page.waitForTimeout(5000); // Wait for 5 seconds
    const home = new HomePage(page);
    // Add Product
    await home.addProductToCart(testData.productName);
    console.log(testData.productName);
    await page.waitForTimeout(3000);
    await home.gotoCart();
  });
});
