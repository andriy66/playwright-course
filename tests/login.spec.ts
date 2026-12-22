import { LoginPage } from "../pages/login.page";
import { USERS } from "../data/users";
import { test, expect } from "../fixtures/pages.fixture";


test.describe('Authorization', () => {
  test("Valid user login", async ({ loginPage, page, context }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.email, USERS.standard.password);
    await context.storageState({path: 'playwright/.auth/user.json'})
    await expect(page.getByText("Products")).toBeVisible();
  });

  test("Invalid Password", async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.ivalidUser.email, USERS.ivalidUser.password);
    await loginPage.expectErrorVisible('Epic sadface: Username and password do not match any user in this service');
  });
}
)


// Browser + New Context
// test("Two users at the one time", async ({ browser }) => {
//   const adminContext = await browser.newContext();
//   const userContext = await browser.newContext();

//   const adminPage = await adminContext.newPage();
//   const userPage = await userContext.newPage();
// });

// API
// test("API returns the list of products", async ({ request }) => {
//   const response = await request.get("/api/products");
//   expect(response.status()).toBe(200);

//   const body = await response.json();
//   expect(body.length).toBe(6);
// });

