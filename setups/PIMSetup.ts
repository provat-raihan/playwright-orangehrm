import { expect, Page } from "@playwright/test";

import { PIMPage } from "../pages/PIMPage";

export interface EmployeeLoginDetails {
  username: string;
  password: string;
  enabled?: boolean;
}

export interface CreateEmployeeInput {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  employeeId?: string;
  profilePicturePath?: string;
  loginDetails?: EmployeeLoginDetails;
}

const DEFAULT_EMPLOYEE = {
  firstName: "John",
  lastName: "Doe",
};

export class PIMSetup {
  private readonly locators: PIMPage;

  constructor(private readonly page: Page) {
    this.locators = new PIMPage(page);
  }

  private async gotoAddEmployeeTab() {
    await this.locators.addEmployeeTab().click();
  }

  private async uploadProfilePicture(filePath: string) {
    await this.locators.profilePictureInput().setInputFiles(filePath);
  }

  async verifyAddEmployeeTab() {
    await this.gotoAddEmployeeTab();
    await expect(this.page).toHaveURL("/web/index.php/pim/addEmployee");
    await expect(this.locators.addEmployeeHeading()).toBeVisible();
  }

  async createEmployee(employee: CreateEmployeeInput = {}) {
    await this.locators.addEmployeeFirstName().fill(
      employee.firstName ?? DEFAULT_EMPLOYEE.firstName,
    );
    await this.locators.addEmployeeLastName().fill(
      employee.lastName ?? DEFAULT_EMPLOYEE.lastName,
    );

    if (employee.middleName) {
      await this.locators.addEmployeeMiddleName().fill(employee.middleName);
    }
    if (employee.employeeId) {
      await this.locators.addEmployeeId().fill(employee.employeeId);
    }
    if (employee.profilePicturePath) {
      await this.uploadProfilePicture(employee.profilePicturePath);
    }
    if (employee.loginDetails) {
      await this.locators.loginDetailsToggle().click();
      await this.locators.loginUsername().fill(employee.loginDetails.username);
      await this.locators.loginPassword().fill(employee.loginDetails.password);
      await this.locators.confirmLoginPassword().fill(employee.loginDetails.password);

      if (employee.loginDetails.enabled === false) {
        await this.locators.disabledRadioButton().click();
      }
    }

    await this.locators.saveButton().click();
  }

  async verifyPIMPageVisible() {
    await expect(this.locators.pimHeading()).toBeVisible();
    await expect(this.page).toHaveURL(/.*\/pim.*/);
  }

  async verifyEmployeeDetailsVisible() {
    await expect(this.locators.personalDetailsHeading()).toBeVisible();
    await expect(this.page).toHaveURL(
      /.*\/index\.php\/pim\/viewPersonalDetails\/empNumber\/.*/,
    );
  }
}
