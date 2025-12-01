import { Page, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput;
  readonly passwordInput;
  readonly submitButton;
  readonly successMessage;
  readonly invalidUserMessage;
  readonly invalidPasswordMessage;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator("#username");
    this.passwordInput = page.locator("#password");
    this.submitButton = page.locator("#submit");
    this.successMessage = page.getByText("Logged In Successfully");
    this.invalidUserMessage = page.getByText("Your username is invalid!");
    this.invalidPasswordMessage = page.getByText("Your password is invalid!");
  }

  async goto() {
    await this.page.goto("https://practicetestautomation.com/practice-test-login/");
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async assertLoginSuccess() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.page).toHaveURL(/logged-in-successfully/);
  }

  async assertInvalidUsername() {
    await expect(this.invalidUserMessage).toBeVisible();
  }

  async assertInvalidPassword() {
    await expect(this.invalidPasswordMessage).toBeVisible();
  }
}
