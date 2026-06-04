const{test, expect}= require('@playwright/test')

test('Contact Us', async ({ page }) => {

  await page.goto('https://automationexercise.com/contact_us');

  await page.locator('[data-qa="name"]').fill('Vaishnavi');

  await page.locator('[data-qa="email"]').fill('test@gmail.com');

  await page.locator('[data-qa="subject"]').fill('Playwright');

  await page.locator('#message').fill('Automation Test');

  page.once('dialog', dialog => dialog.accept());

  await page.locator('[data-qa="submit-button"]').click();

  await expect(page.locator('.status')).toContainText('Success');
});