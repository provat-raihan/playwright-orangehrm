import { request } from '@playwright/test';

export default async function globalSetup() {
  const api = await request.newContext();

  const response = await api.get('http://localhost');

  if (!response.ok()) {
    throw new Error(
      'OrangeHRM is not running. Please start Apache and MySQL first.'
    );
  }

  await api.dispose();
}