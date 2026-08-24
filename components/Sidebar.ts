import { Locator, Page } from "@playwright/test";

export class SidebarComponent {
  readonly page: Page;

  readonly menuDashboard: Locator;

  readonly menuPIM: Locator;

  readonly menuAdmin: Locator;

  readonly menuLeave: Locator;

  constructor(page: Page) {
    this.page = page;

    this.menuDashboard = page.getByRole("link", { name: "Dashboard" });

    this.menuPIM = page.getByRole("link", { name: "PIM" });

    this.menuAdmin = page.getByRole("link", { name: "Admin" });

    this.menuLeave = page.getByRole("link", { name: "Leave" });
  }
  async goToDashboard() {
    await this.menuDashboard.click();
  }
  async goToPIM() {
    await this.menuPIM.click();
  }
  async goToAdmin() {
    await this.menuAdmin.click();
  }
  async goToLeave() {
    await this.menuLeave.click();
  }
}
