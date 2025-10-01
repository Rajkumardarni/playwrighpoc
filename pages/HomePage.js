export class HomePage {
  constructor(page) {
    this.page = page;
    this.productList = '//*[@id="tbodyid"]/div/div/div/h4/a';
    this.addToCartbtn = '//a[normalize-space()="Add to cart"]';
    this.cart = "//a[contains(text(),'Cart')]";
  }

  async addProductToCart(productName) {
    const productList = await this.page.$$(this.productList);
    console.log("Total Products: " + productList.length);
    for (const product of productList) {
      if (productName === (await product.textContent())) {
        await product.click();
        break;
      }
    }

    await this.page.on("dialog", async (dialog) => {
      if (dialog.message().includes("added")) {
        await dialog.accept();
        await this.page.waitForTimeout(3000);
      }
    });
    await this.page.locator(this.addToCartbtn).click();
  }

  async gotoCart() {
    await this.page.locator(this.cart).click();
  }
}
