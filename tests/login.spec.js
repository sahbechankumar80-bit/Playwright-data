import { test, expect } from '@playwright/test';
import users from '../data/test data.json';

for (const user of users) {
  test(`Login test for ${user.username}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', user.username);
    await page.fill('#password', user.password);
    await page.click('#login-button');

    if (user.username === 'locked_out_user') {
      await expect(page.locator('[data-test="error"]')).toContainText('locked out');
    } else {
      await expect(page).toHaveURL(/inventory.html/);
    }
  });
}
