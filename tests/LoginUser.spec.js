const{test, expect}= require('@playwright/test')

test('Login Valid User', async ({ page }) => {

  await page.goto('https://automationexercise.com/login');

  await page.locator('[data-qa="login-email"]').fill('registereduser@gmail.com');

  await page.locator('[data-qa="login-password"]').fill('Password123');

  await page.locator('[data-qa="login-button"]').click();

  

});

