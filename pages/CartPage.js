export class CartPage {
  constructor(page) {
    this.page = page;
    this.noOfProdcuts = '//tbody[@id="tbodyid"]/tr/td[2]';
  }

  async checkProductInCart(prductName) {
    const ProductsInCart = await this.page.$$(this.noOfProdcuts);
    for (const product of ProductsInCart) {
      console.log(await product.textContent());

      if (prductName === (await product.textContent())) {
        return true;
        break;
      }
    }
  }
}
