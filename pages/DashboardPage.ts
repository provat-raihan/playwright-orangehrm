import { Locator, Page } from "@playwright/test";

export class DashboardPage {
  constructor(private readonly page: Page) {}

  dashboardHeading(): Locator {
    return this.withFallback(
      this.page.getByRole("heading", { name: "Dashboard" }),
      this.page.getByText("Dashboard", { exact: true }),
      this.page.locator("h6.oxd-text--h6"),
    );
  }

  private withFallback(primary: Locator, ...fallbacks: Locator[]): Locator {
    return fallbacks.reduce((result, fallback) => result.or(fallback), primary).first();
  }
}
