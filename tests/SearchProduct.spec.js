const{test, expect}= require('@playwright/test')

test('Search Product', async ({ page }) => {

  await page.goto('https://automationexercise.com/products');

  await page.locator('#search_product').fill('Blue Top');

  await page.locator('#submit_search').click();

  await expect(page.locator('.features_items')).toContainText('Blue Top');
});