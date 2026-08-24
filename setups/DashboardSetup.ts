import { expect, Page } from "@playwright/test";

import { DashboardPage } from "../pages/DashboardPage";

export class DashboardSetup {
  private readonly locators: DashboardPage;

  constructor(private readonly page: Page) {
    this.locators = new DashboardPage(page);
  }

  async verifyDashboardVisible() {
    await expect(this.locators.dashboardHeading()).toBeVisible();
    await expect(this.page).toHaveURL("/web/index.php/dashboard/index");
  }
}
