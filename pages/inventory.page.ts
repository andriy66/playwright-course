import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class InventoryPage extends BasePage {
  private readonly title: Locator;
  private readonly items: Locator;
  private readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByTestId("title");                        
    this.items = page.getByTestId("inventory-item");              
    this.sortDropdown = page.getByTestId("product-sort-container");
  }

  protected get path(): string {
    return "/inventory.html";
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.items
      .filter({ hasText: productName })
      .getByRole("button", { name: "Add to cart" })
      .click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.items
      .filter({ hasText: productName })
      .getByRole("button", { name: "Remove" })
      .click();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return await this.items.getByTestId("inventory-item-name").allTextContents();
  }

  async getProductsCount(): Promise<number> {
    return await this.items.count();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.title).toHaveText("Products");
  }
}

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo'