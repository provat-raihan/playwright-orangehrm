import { Page } from "@playwright/test";

import { LoginPage } from "../pages/LoginPage";
import type { UserCredentials } from "../test-data/userData";

export class LoginSetup {
  private readonly locators: LoginPage;

  constructor(private readonly page: Page) {
    this.locators = new LoginPage(page);
  }

  async goto() {
    await this.page.goto("/web/index.php/auth/login");
  }

  async login(credentials: UserCredentials) {
    await this.locators.username().fill(credentials.username);
    await this.locators.password().fill(credentials.password);
    await this.locators.loginButton().click();
  }
}
