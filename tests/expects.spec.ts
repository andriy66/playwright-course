// import test, { expect } from "playwright/test";

// test("Login", async ({ page }) => {
//   await page.goto("/");
//   await page.getByPlaceholder("Username").fill("standard_user");
//   await page.getByPlaceholder("Password").fill("secret_sauce");
//   await page.getByRole("button", { name: "Login" }).click();
//   // Bad option
//   const text = await page.locator('.title').textContent();
//   expect(text).toBe('Products');

//   //Good option
//   // await expect(page.locator('.title')).toHaveText('Products')

//   const response = await page.request.get('/api/products');
//   expect(response.status()).toBe(200);

//   const items = ['a', 'b', 'c'];
//   expect(items).toHaveLength(3);

//   const locator = page.locator('locator');

//   //Asserts
//   await expect.soft(locator).toBeVisible();
//   await expect(locator).toBeHidden();
//   await expect(locator).toBeAttached();
//   await expect(locator).toHaveCount(20);

//   // Asserts by text content
//   await expect(locator).not.toHaveText('locator');
//   await expect(locator).toContainText('loc');
//   await expect(locator).toHaveText(/Prod.*/);
//   await expect(locator).toBeEmpty();

//   /////////////////
//   await expect(page.locator('.inventory_item_name')).toHaveText([
//     'Text1', 'Text2', 'Text3'
//   ])

//   // State
//   await expect(locator).toBeEnabled();
//   await expect(locator).toBeDisabled();
//   await expect(locator).toBeChecked();
//   await expect(locator).toBeEditable();
//   await expect(locator).toBeFocused();

//   // Attributes
//   await expect(locator).toHaveValue('abc');
//   await expect(locator).toHaveAttribute('href', '/inventory.html');
//   await expect(locator).toHaveClass(/active/);
//   await expect(locator).toHaveCSS('color', 'rgb(255, 0, 0)');

//   // Page
//   await expect(page).toHaveURL(/.*inventory/);
//   await expect(page).toHaveTitle('Swag Labs');

//   // Visual
//   await expect(page).toHaveScreenshot('screenshot.png');
//   await expect(locator).toHaveScreenshot('scr.png')

//   // Practice
//   await expect(page.getByTestId('cart-badge'), 'Counter of the cart should show 1 after adding the product').toHaveText('1');
// });

// test("Product page", async ({ page }) => {
//   await page.goto("/inventory-item.html?id=4");
  
//   // Hard — без цього далі немає сенсу
//   await expect(page.getByTestId("item-container")).toBeVisible();
  
//   // Soft — перевіряємо всі деталі одразу
//   await expect.soft(page.getByTestId("item-name")).toHaveText("Sauce Labs Backpack");
//   await expect.soft(page.getByTestId("item-price")).toHaveText("$29.99");
//   await expect.soft(page.getByTestId("add-to-cart")).toBeEnabled();
// });