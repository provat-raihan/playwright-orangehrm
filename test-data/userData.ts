import { readFileSync } from "fs";
import { resolve } from "path";

export interface UserCredentials {
  readonly username: string;
  readonly password: string;
}

const ensureEnvLoaded = () => {
  const envPath = resolve(__dirname, "../.env");

  try {
    const envFile = readFileSync(envPath, "utf8");

    for (const line of envFile.split(/\r?\n/)) {
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
        continue;
      }

      const [key, ...rest] = trimmed.split("=");
      const value = rest.join("=").trim();

      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  } catch {
    // ignore missing .env file; environment values may already be set
  }
};

const getRequiredEnv = (key: string): string => {
  ensureEnvLoaded();

  const value = process.env[key];

  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
};

export const getAdminCredentials = (): UserCredentials => ({
  username: getRequiredEnv("ADMIN_USERNAME"),
  password: getRequiredEnv("ADMIN_PASSWORD"),
});


