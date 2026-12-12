// spec: specs/login.test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login functionality', () => {
  test('Invalid password', async ({ page }) => {
    // 1. Navigate to https://practice.expandtesting.com/login.
    await page.goto('https://practice.expandtesting.com/login');

    // 2. Enter a valid Username: practice.
    await page.locator('#username').fill('practice');
    await expect(page.locator('#username')).toHaveValue('practice');

    // 3. Enter an invalid Password, for example WrongPassword.
    await page.locator('#password').fill('WrongPassword');
    await expect(page.locator('#password')).toHaveValue('WrongPassword');

    // 4. Click the Login button.
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Your password is invalid!')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
    await page.locator('[role="alert"] button').click();
  });
});
