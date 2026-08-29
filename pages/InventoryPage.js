const { expect } = require('@playwright/test');

class InventoryPage {
  constructor(page) {
    this.page = page;
    this.addToCartBtn = '[data-test="add-to-cart-sauce-labs-backpack"]';
    this.cartBadge = '.shopping_cart_badge';
    this.cartLink = '.shopping_cart_link';
    this.menuBtn = '#react-burger-menu-btn';
    this.logoutLink = '#logout_sidebar_link';
  }

  async addToCart() {
    await this.page.click(this.addToCartBtn);
    await expect(this.page.locator(this.cartBadge)).toHaveText('1');
  }

  async openCart() {
    await this.page.click(this.cartLink);
    await expect(this.page).toHaveURL(/cart.html/);
  }

  async logout() {
    await this.page.click(this.menuBtn);
    await this.page.click(this.logoutLink);
    await expect(this.page).toHaveURL('https://www.saucedemo.com/');
  }
}

module.exports = { InventoryPage };
