import { Locator, Page } from "@playwright/test";

export class LoginPage {
  constructor(private readonly page: Page) {}

  username(): Locator {
    return this.withFallback(
      this.page.getByPlaceholder("Username"),
      this.page.getByRole("textbox", { name: /username/i }),
      this.page.locator('input[name="username"]'),
    );
  }

  password(): Locator {
    return this.withFallback(
      this.page.getByPlaceholder("Password"),
      this.page.getByRole("textbox", { name: /password/i }),
      this.page.locator('input[name="password"]'),
    );
  }

  loginButton(): Locator {
    return this.withFallback(
      this.page.getByRole("button", { name: "Login" }),
      this.page.locator('button[type="submit"]'),
      this.page.locator('input[type="submit"]'),
    );
  }

  private withFallback(primary: Locator, ...fallbacks: Locator[]): Locator {
    return fallbacks.reduce((result, fallback) => result.or(fallback), primary).first();
  }
}
