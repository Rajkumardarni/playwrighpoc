export class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginLink = "#login2";
    //this.loginText = "//h5[@id=id='logInModalLabel']";
    this.usernameInput = "#loginusername";
    this.passwordInput = "#loginpassword";
    this.loginButton = '//button[normalize-space()="Log in"]';
  }

  async gotoLoginPage() {
    await this.page.goto("https://www.demoblaze.com/index.html");
  }

  async login(username, password) {
    await this.page.locator(this.loginLink).click();
    //await this.page.locator(this.loginText).toHaveText("Log in");
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }
}
