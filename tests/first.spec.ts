// import {test, expect} from '@playwright/test'

// test('User could login with valid credentials', async ({page}) => {
//   await page.goto('/');
  
//   const username = page.getByLabel('Username');
//   await username.fill('standard_user');

//   const password = page.getByPlaceholder('Password');
//   await password.fill('secret_sauce');

//   const loginButton = page.getByRole('button', { name: 'Login'})
//   await loginButton.click();

//   await page.waitForResponse(response => response.url().includes('/api/products') && response.status() === 200)
//   // await loginButton.click();

//   await expect(page.locator('.title')).toHaveText('Products');

//   const header = page.getByText('Swag Labs', {exact: true});
//   await expect(header).toBeVisible();

//   const cart = page.getByTestId('shopping-cart-link');
//   await expect(cart).toBeVisible();

//   await page.locator('.inventory_item').filter({has: page.getByText('$29.99')}).click()

//   // const addToCart = page.getByRole('button', {name: 'Add to cart'}).last();
//   // await addToCart.click();

//   await loginButton.click();
//   await loginButton.click({ button: 'right'});
//   await loginButton.click({ button: 'middle'});
//   await loginButton.dblclick();
//   await loginButton.click({modifiers: ['Shift']});
//   await loginButton.hover();

//   // Text

//   await username.fill('text');
//   await username.clear();
//   await username.pressSequentially('text', {delay: 100});

//   // Keys
//   await loginButton.press('Enter');
//   await loginButton.press('Tab');

//   // Checkbox
//   await page.locator('checkbox').check();
//   await page.locator('checkbox').uncheck();

//   // Dropdown
//   await page.locator('combobox').selectOption('A');
//   await page.locator('combobox').selectOption({label: 'Name'});
//   await page.locator('combobox').selectOption(['A', 'B']);

//   // File
//   await page.locator('Downloading').setInputFiles('./test-results/.playwright-artifacts-182/traces/screencast/page@63fa78eab188629d9ad867eddc6a8f13-1796814251652.jpeg');
//   await page.locator('Downloading').setInputFiles([]);

//   // Getting info
//   const text = await page.locator('text').textContent();
//   const value = await page.locator('value').inputValue();
//   const count = await page.locator('count').count();
//   const isVisible = await page.locator('isVisible').isVisible();
//   const attr = await page.locator('attr').getAttribute('href');
// })