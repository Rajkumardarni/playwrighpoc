export class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginLink = "#login2";
    this.usernameInput = "#loginusername";
    this.passwordInput = "#loginpassword";
    this.loginButton = '//button[normalize-space()="Log in"]';
    this.loginPagetxt = "//h5[contains(text(),'Log in')]";
    this.loggedUsertxt = "//a[@id='nameofuser']";
  }

  async gotoLoginPage() {
    await this.page.goto("https://www.demoblaze.com/index.html");
  }

  async login(username, password) {
    await this.page.locator(this.loginLink).click();
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }

  async getLogginPagetxt() {
    return await this.page.locator(this.loginPagetxt).textContent();
  }

  async getLoggedInUsername() {
    const userName = this.page.locator(this.loggedUsertxt).textContent();
    console.log(userName);
    return userName;
  }
}
