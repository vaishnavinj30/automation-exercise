const { test, expect } = require('@playwright/test');

test('Register User', async ({ page }) => {

  const email = `user${Date.now()}@gmail.com`;

  await page.goto('https://automationexercise.com');

  await page.locator('a[href="/login"]').click();

  await page.locator('[data-qa="signup-name"]').fill('Vaishnavi');
  await page.locator('[data-qa="signup-email"]').fill(email);
  await page.locator('[data-qa="signup-button"]').click();

  await page.locator('#id_gender2').check();
  await page.locator('[data-qa="password"]').fill('Password123');

  await page.locator('[data-qa="first_name"]').fill('Vaishnavi');
  await page.locator('[data-qa="last_name"]').fill('Jadhav');
  await page.locator('[data-qa="address"]').fill('Pune');
  await page.locator('[data-qa="state"]').fill('Maharashtra');
  await page.locator('[data-qa="city"]').fill('Pune');
  await page.locator('[data-qa="zipcode"]').fill('411057');
  await page.locator('[data-qa="mobile_number"]').fill('9876543210');

  await page.locator('[data-qa="create-account"]').click();

  await expect(page.getByRole('heading', { name: /Account Created/i }) ).toBeVisible();
});