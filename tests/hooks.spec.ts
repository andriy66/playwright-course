import {test} from "../fixtures/options.fixture"


test.use({userRole: 'admin'});

test.describe("Cart", () => {
  test.beforeAll(async () => {
    console.log("1. One time before all tests in the group");
  });

  test.beforeEach(async ({ page }) => {
    console.log("2. Before every test");
  });

  test("First Test", async () => {
    
  });

  test.afterEach(async ({ page }, testInfo) => {
    console.log("4. After every test");
    if (testInfo.status !== "passed") {
      await page.screenshot({
        path: `screenshots/${testInfo.title}-failure.png`,
        fullPage: true
      })
    }
  });

  test.afterAll(async () => {
    console.log("5. One time after all tests in the group");
  });
});

// test("Order preparing", async ({ page }) => {
//   await test.step("Login", async () => {
//     await loginPage.login(user.username, user.password);
//   });

//   await test.step("Adding to the cart", async () => {
//     await inventoryPage.addProductToCart("Sauce Labs Backpack");
//   });

//   await test.step("Checkout", async () => {
//     await checkoutPage.finishOrder();
//   });
// });