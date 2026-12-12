// spec: specs/login.test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login functionality', () => {
  test('Invalid username', async ({ page }) => {
    // 1. Navigate to https://practice.expandtesting.com/login.
    await page.goto('https://practice.expandtesting.com/login');

    // 2. Enter an invalid Username, for example wrongUser.
    await page.locator('#username').fill('wrongUser');
    await expect(page.locator('#username')).toHaveValue('wrongUser');

    // 3. Enter the valid Password: SuperSecretPassword!.
    await page.locator('#password').fill('SuperSecretPassword!');
    await expect(page.locator('#password')).toHaveValue('SuperSecretPassword!');

    // 4. Click the Login button.
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Your password is invalid!')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
    await page.locator('[role="alert"] button').click();
  });
});
