// spec: specs/login.test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login functionality', () => {
  test('Empty username and password', async ({ page }) => {
    // 1. Navigate to https://practice.expandtesting.com/login.
    await page.goto('https://practice.expandtesting.com/login');
    await expect(page.locator('#username')).toBeEmpty();
    await expect(page.locator('#password')).toBeEmpty();

    // 2. Leave both fields empty and click the Login button.
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Your username is invalid!')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#username')).toBeEmpty();
    await expect(page.locator('#password')).toBeEmpty();
    await page.locator('[role="alert"] button').click();
  });
});
