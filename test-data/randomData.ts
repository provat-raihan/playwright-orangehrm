import { randomNumber } from "../utils/random";
import type { CreateEmployeeInput } from "../setups/PIMSetup";

export class RandomData {
  employee(options: { includeLoginDetails?: boolean } = {}): CreateEmployeeInput {
    const uniqueId = randomNumber();

    return {
      firstName: `John${uniqueId}`,
      middleName: "A",
      lastName: "Doe",
      employeeId: `${uniqueId}john`,
      profilePicturePath:
        "/home/provat/Desktop/Assets/playwright-orangehrm/assets/images/ChatGPT Image Aug 18, 2025, 01_41_30 PM-20250818-174132.jpg",
      ...(options.includeLoginDetails
        ? {
            loginDetails: {
              username: `${uniqueId}username`,
              password: `John@${uniqueId}password`,
            },
          }
        : {}),
    };
  }
}

export const randomData = new RandomData();
