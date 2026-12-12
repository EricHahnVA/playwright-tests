// spec: specs/login.test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login functionality', () => {
  test('Valid login', async ({ page }) => {
    // 1. Navigate to https://practice.expandtesting.com/login and verify that the Username, Password, and Login controls are visible.
    await page.goto('https://practice.expandtesting.com/login');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeEmpty();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeEmpty();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled();

    // 2. Enter Username: practice.
    await page.locator('#username').fill('practice');
    await expect(page.locator('#username')).toHaveValue('practice');

    // 3. Enter Password: SuperSecretPassword!.
    await page.locator('#password').fill('SuperSecretPassword!');
    await expect(page.locator('#password')).toHaveValue('SuperSecretPassword!');

    // 4. Click the Login button.
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
  });
});
