import { expect, Locator, Page } from "@playwright/test";

export class Header {
  readonly page: Page;

  readonly header: Locator;

  constructor(page: Page) {
    this.page = page;

    this.header = page.locator(`.oxd-topbar-header-breadcrumb`);
  }

  async verifyPage(header: string, url: string) {
    await expect(this.header).toBeVisible();
    await expect(this.header).toHaveText(header);

    await expect(this.page).toHaveURL(url);
  }
}
