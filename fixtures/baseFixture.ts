import { test as base } from "@playwright/test";

import { LoginSetup } from "../setups/LoginSetup";
import { DashboardSetup } from "../setups/DashboardSetup";
import { SidebarComponent } from "../components/Sidebar";
import { Header } from "../components/Header";
import { PIMSetup } from "../setups/PIMSetup";

type PageFixtures = {
  loginSetup: LoginSetup;
  dashboardSetup: DashboardSetup;
  pimSetup: PIMSetup;
  sidebarComponent: SidebarComponent;
  headerComponent: Header;
};

export const test = base.extend<PageFixtures>({
  loginSetup: async ({ page }, use) => {
    await use(new LoginSetup(page));
  },

  dashboardSetup: async ({ page }, use) => {
    await use(new DashboardSetup(page));
  },
  pimSetup: async ({ page }, use) => {
    await use(new PIMSetup(page));
  },
  sidebarComponent: async ({ page }, use) => {
    await use(new SidebarComponent(page));
  },
  headerComponent: async ({ page }, use) => {
    await use(new Header(page));
  },
});
