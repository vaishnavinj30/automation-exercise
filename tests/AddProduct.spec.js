const{test,expect}= require('@playwright/test')



test('Add Products To Cart', async ({ page }) => {

    await page.goto('https://automationexercise.com/products');

    const firstProduct = page.locator('.product-image-wrapper').first();

    await firstProduct.hover();

    await firstProduct.locator('.add-to-cart').first().click();

    await page.getByText('View Cart').click();

    await expect(page.locator('#cart_info')).toBeVisible();
});