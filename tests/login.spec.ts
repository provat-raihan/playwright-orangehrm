import { test } from "../fixtures/baseFixture";

import { getAdminCredentials } from "../test-data/userData";

test("Admin Login", async ({ loginSetup, dashboardSetup }) => {
  const adminCredentials = getAdminCredentials();

  await test.step("Navigate to Login Page", async () => {
    await loginSetup.goto();
  });

  await test.step("Login with Admin User", async () => {
    await loginSetup.login(adminCredentials);
  });

  await test.step("Verify Dashboard", async () => {
    await dashboardSetup.verifyDashboardVisible();
  });
});
