import { expect, test } from "../fixtures/pages.fixture";


// test.use({storageState: {cookies: [], origins: []}})
test("Catalog tests", async ({inventoryPage}) => {
  await inventoryPage.open();
  await inventoryPage.expectLoaded();
  const productsCount = await inventoryPage.getProductsCount();
  await expect(productsCount).toBe(6)
})