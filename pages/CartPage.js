const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutBtn = '[data-test="checkout"]';
  }

  async proceedToCheckout() {
    await this.page.click(this.checkoutBtn);
    await expect(this.page).toHaveURL(/checkout-step-one.html/);
  }
}

module.exports = { CartPage };
