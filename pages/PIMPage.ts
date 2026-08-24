import { Locator, Page } from "@playwright/test";

export class PIMPage {
  constructor(private readonly page: Page) {}

  pimHeading(): Locator {
    return this.withFallback(
      this.page.getByRole("heading", { name: "PIM" }),
      this.page.getByText("PIM", { exact: true }),
      this.page.locator("h6.oxd-text--h6"),
    );
  }

  configurationTab(): Locator {
    return this.withFallback(
      this.page.getByText("Configuration", { exact: true }),
      this.page.getByRole("link", { name: "Configuration" }),
      this.page.locator('a[href*="configuration"]'),
    );
  }

  employeeListTab(): Locator {
    return this.withFallback(
      this.page.getByRole("link", { name: "Employee List" }),
      this.page.getByText("Employee List", { exact: true }),
      this.page.locator('a[href*="viewEmployeeList"]'),
    );
  }

  addEmployeeTab(): Locator {
    return this.withFallback(
      this.page.getByRole("link", { name: "Add Employee" }),
      this.page.getByText("Add Employee", { exact: true }),
      this.page.locator('a[href*="addEmployee"]'),
    );
  }

  reportsTab(): Locator {
    return this.withFallback(
      this.page.getByRole("link", { name: "Reports" }),
      this.page.getByText("Reports", { exact: true }),
      this.page.locator('a[href*="viewReports"]'),
    );
  }

  addEmployeeHeading(): Locator {
    return this.withFallback(
      this.page.getByRole("heading", { name: "Add Employee" }),
      this.page.locator("h6.oxd-text--h6", { hasText: "Add Employee" }),
    );
  }

  addEmployeeFirstName(): Locator {
    return this.withFallback(
      this.page.getByRole("textbox", { name: "First Name" }),
      this.page.locator('input[name="firstName"]'),
      this.page.locator(".orangehrm-employee-form input").nth(0),
    );
  }

  addEmployeeMiddleName(): Locator {
    return this.withFallback(
      this.page.getByRole("textbox", { name: "Middle Name" }),
      this.page.locator('input[name="middleName"]'),
      this.page.locator(".orangehrm-employee-form input").nth(1),
    );
  }

  addEmployeeLastName(): Locator {
    return this.withFallback(
      this.page.getByRole("textbox", { name: "Last Name" }),
      this.page.locator('input[name="lastName"]'),
      this.page.locator(".orangehrm-employee-form input").nth(2),
    );
  }

  addEmployeeId(): Locator {
    return this.withFallback(
      this.page.locator('.orangehrm-employee-form input.oxd-input').nth(3),
      this.page.locator('.oxd-input-group:has(label:text("Employee Id")) input'),
      this.page.getByRole("textbox", { name: /employee id/i }),
    );
  }

  profilePictureInput(): Locator {
    return this.withFallback(
      this.page.locator('input[type="file"]'),
      this.page.locator(".orangehrm-employee-image input"),
    );
  }

  loginDetailsToggle(): Locator {
    return this.withFallback(
      this.page.locator('input[type="checkbox"] + span.oxd-switch-input'),
      this.page.getByText("Create Login Details", { exact: false }),
      this.page.locator(".oxd-switch-input"),
    );
  }

  loginUsername(): Locator {
    return this.withFallback(
      this.page.getByRole("textbox", { name: "Username" }),
      this.page.locator('input[name="userName"]'),
      this.page.locator(".orangehrm-employee-form input.oxd-input").nth(4),
    );
  }

  enabledRadioButton(): Locator {
    return this.withFallback(
      this.page.locator('input[value="1"]'),
      this.page.getByRole("radio", { name: "Enabled" }),
      this.page.getByText("Enabled", { exact: true }),
    );
  }

  disabledRadioButton(): Locator {
    return this.withFallback(
      this.page.locator('input[value="2"]'),
      this.page.getByRole("radio", { name: "Disabled" }),
      this.page.getByText("Disabled", { exact: true }),
    );
  }

  loginPassword(): Locator {
    return this.withFallback(
      this.page.locator(".user-password-row input.oxd-input").first(),
      this.page.getByRole("textbox", { name: /^password$/i }),
      this.page.locator('input[type="password"]').first(),
    );
  }

  confirmLoginPassword(): Locator {
    return this.withFallback(
      this.page.locator(".user-password-row input.oxd-input").last(),
      this.page.getByRole("textbox", { name: /confirm password/i }),
      this.page.locator('input[type="password"]').last(),
    );
  }

  saveButton(): Locator {
    return this.withFallback(
      this.page.getByRole("button", { name: "Save" }),
      this.page.locator('button[type="submit"]'),
      this.page.locator(".orangehrm-main-title").locator("..").getByText("Save", { exact: true }),
    );
  }

  cancelButton(): Locator {
    return this.withFallback(
      this.page.getByRole("button", { name: "Cancel" }),
      this.page.getByText("Cancel", { exact: true }),
      this.page.locator('button[type="button"]'),
    );
  }

  personalDetailsHeading(): Locator {
    return this.withFallback(
      this.page.getByRole("heading", { name: "Personal Details" }),
      this.page.locator("h6.oxd-text--h6", { hasText: "Personal Details" }),
    );
  }

  personalDetailsFirstName(): Locator {
    return this.withFallback(
      this.page.getByRole("textbox", { name: "First Name" }),
      this.page.locator('input[name="firstName"]'),
    );
  }

  personalDetailsMiddleName(): Locator {
    return this.withFallback(
      this.page.getByRole("textbox", { name: "Middle Name" }),
      this.page.locator('input[name="middleName"]'),
    );
  }

  personalDetailsLastName(): Locator {
    return this.withFallback(
      this.page.getByRole("textbox", { name: "Last Name" }),
      this.page.locator('input[name="lastName"]'),
    );
  }

  personalDetailsEmployeeId(): Locator {
    return this.withFallback(
      this.page.locator('.oxd-input-group:has(label:text("Employee Id")) input'),
      this.page.getByRole("textbox", { name: /employee id/i }),
    );
  }

  private withFallback(primary: Locator, ...fallbacks: Locator[]): Locator {
    return fallbacks.reduce((result, fallback) => result.or(fallback), primary).first();
  }
}
