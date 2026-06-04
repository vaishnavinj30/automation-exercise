const {test, expect}= require('@playwright/test')

test('Verify Product Quantity', async ({ page }) => {

  await page.goto('https://automationexercise.com/product_details/1');

  await page.locator('#quantity').fill('4');

  await page.getByText('Add to cart').click();

  await page.getByText('View Cart').click();

  await expect(page.locator('.cart_quantity')).toContainText('4');
});