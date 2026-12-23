import { test, expect } from '@playwright/test';

test('Serial Test 1: Login with single account', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Practice Software Testing/);
  console.log('Serial Test 1 Completed');
});

test('Serial Test 2: Update profile on same account', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.navbar-brand')).toBeVisible();
  console.log('Serial Test 2 Completed');
});
