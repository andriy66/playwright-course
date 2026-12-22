import { Page, Locator, expect } from "@playwright/test";

export abstract class BasePage {
  protected readonly burgerMenu: Locator;
  protected readonly cartLink: Locator;
  protected readonly cartBadge: Locator;

  constructor(protected readonly page: Page) {
    this.burgerMenu = page.getByRole("button", { name: "Open Menu" });
    this.cartLink = page.getByTestId("shopping-cart-link");        
    this.cartBadge = page.getByTestId("shopping-cart-badge");   
  }

  protected abstract get path(): string;

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async getCartCount(): Promise<number> {
    if (await this.cartBadge.isVisible()) {
      const text = await this.cartBadge.textContent();
      return Number(text);
    }
    return 0;
  }

  async logout(): Promise<void> {
    await this.burgerMenu.click();
    await this.page.getByRole("link", { name: "Logout" }).click();
  }

  async expectPageOpened(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(this.path));
  }
}