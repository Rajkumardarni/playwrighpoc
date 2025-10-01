export class PaymentPage {
  constructor(page) {
    this.page = page;

    this.placeorderButton = "//button[normalize-space()='Place Order']";
    this.nameTextBox = "//input[@id='name']";
    this.countryTextBox = "//input[@id='country']";
    this.cityTextBox = "//input[@id='city']";
    this.creditcardTextBox = "//input[@id='card']";
    this.monthTextBox = "//input[@id='month']";
    this.yearTextBox = "//input[@id='year']";
    this.purchase = '//button[contains(text(),"Purchase")]';
    this.paymentconfirmationText =
      "//h2[text()='Thank you for your purchase!']";
    this.okButton = "//button[text()='OK']";
    this.confirmationDialog =
      "//div[@class='sweet-alert  showSweetAlert visible']";
    this.logoutButton = "//a[@id='logout2']";
  }

  async confirmOrder() {
    await this.page.locator(this.placeorderButton).click();
  }

  async fillTheForm(name, country, city, creditcard, month, year) {
    console.log("Form Data:", name, country, city, creditcard, month, year);

    await this.page.locator(this.nameTextBox).fill(name);
    await this.page.locator(this.countryTextBox).fill(country);
    await this.page.locator(this.cityTextBox).fill(city);
    await this.page.locator(this.creditcardTextBox).fill(creditcard);
    await this.page.locator(this.monthTextBox).fill(month);
    await this.page.locator(this.yearTextBox).fill(year);
    this.getPaymentDetails();
    await this.page.locator(this.purchase).click();
  }

  async getPaymentDetails() {
    const confirmationDialog = await this.page.locator(this.confirmationDialog);
    await confirmationDialog.waitFor({ state: "visible" });
    const purchaseText = await this.page
      .locator(this.paymentconfirmationText)
      .textContent();

    console.log("Purchase Details: ", purchaseText);

    await this.page.locator(this.okButton).click();

    return purchaseText;
  }

  async logout() {
    await this.page.locator(this.logoutButton).click();
  }
}
