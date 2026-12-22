import { Locator, Page } from "playwright";
import { expect } from "playwright/test";

export class LoginPage {
  private readonly userInputField: Locator;
  private readonly passwordInputField: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  
  constructor(private readonly page: Page) {
    this.userInputField = this.page.getByPlaceholder("Username");
    this.passwordInputField = this.page.getByPlaceholder("Password");
    this.loginButton = this.page.getByRole("button", { name: "Login" });
    this.errorMessage = this.page.getByTestId("error");
  }

  public async open() {
    await this.page.goto("/");
  }

  public async login(email: string, password: string) {
      await this.userInputField.fill(email);
      await this.passwordInputField.fill(password);
      await this.loginButton.click();
  }

  public async getErrorText(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? "";
  } 

  async expectErrorVisible(expectedText: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
}