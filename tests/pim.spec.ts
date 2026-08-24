import { test } from "../fixtures/baseFixture";

import { getAdminCredentials } from "../test-data/userData";
import { randomData } from "../test-data/randomData";

const adminCredentials = getAdminCredentials();

test("Navigation to PIM Page and Verify", async ({
  loginSetup,
  dashboardSetup,
  pimSetup,
  sidebarComponent,
}) => {
  await test.step("Navigate to Login Page", async () => {
    await loginSetup.goto();
  });

  await test.step("Login with Admin User", async () => {
    await loginSetup.login(adminCredentials);
  });

  await test.step("Verify Dashboard", async () => {
    await dashboardSetup.verifyDashboardVisible();
  });

  await test.step("Goto PIM Page", async () => {
    await sidebarComponent.goToPIM();
  });

  await test.step("Verify PIM", async () => {
    await pimSetup.verifyPIMPageVisible();
  });
});

test.describe("Add an employee without login details", () => {
  test.beforeEach(async ({ loginSetup }) => {
    await loginSetup.goto();
    await loginSetup.login(adminCredentials);
  });

  test("Add an employee with all fields", async ({
    pimSetup,
    sidebarComponent,
  }) => {
    const employeeData = randomData.employee();
    await test.step("Goto PIM Page", async () => {
      await sidebarComponent.goToPIM();
    });

    await test.step("Verify PIM", async () => {
      await pimSetup.verifyPIMPageVisible();
    });

    await test.step("Go to add employee an verify", async () => {
      await pimSetup.verifyAddEmployeeTab();
    });

    await test.step("Add an Employee ", async () => {
      await pimSetup.createEmployee(employeeData);
    });

    await test.step("Verify personal Details page navigation ", async () => {
      await pimSetup.verifyEmployeeDetailsVisible();
    });
  });

  test("Add an employee with required fields only", async ({
    pimSetup,
    sidebarComponent,
  }) => {
    await test.step("Goto PIM Page", async () => {
      await sidebarComponent.goToPIM();
    });

    await test.step("Verify PIM", async () => {
      await pimSetup.verifyPIMPageVisible();
    });

    await test.step("Go to add employee an verify", async () => {
      await pimSetup.verifyAddEmployeeTab();
    });

    await test.step("Add an Employee only required fields", async () => {
      await pimSetup.createEmployee({});
    });

    await test.step("Verify personal Details page navigation ", async () => {
      await pimSetup.verifyEmployeeDetailsVisible();
    });
  });
});

test.describe("Add an employee with login details", () => {
  test.beforeEach(async ({ loginSetup }) => {
    await loginSetup.goto();
    await loginSetup.login(adminCredentials);
  });

  test("Add an employee with all fields", async ({
    pimSetup,
    sidebarComponent,
  }) => {

    await test.step("Goto PIM Page", async () => {
      await sidebarComponent.goToPIM();
    });

    await test.step("Verify PIM", async () => {
      await pimSetup.verifyPIMPageVisible();
    });

    await test.step("Go to add employee an verify", async () => {
      await pimSetup.verifyAddEmployeeTab();
    });

    await test.step("Add an Employee ", async () => {
      await pimSetup.createEmployee(
        randomData.employee({ includeLoginDetails: true }),
      );
    });

    await test.step("Verify personal Details page navigation ", async () => {
      await pimSetup.verifyEmployeeDetailsVisible();
    });
  });
});
