import { test, expect } from '@playwright/test';

test('Parallel Test 1: Check Home Page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Practice Software Testing/);
  console.log('Parallel Test 1 Completed');
});

test('Parallel Test 2: Check Logo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.navbar-brand')).toBeVisible();
  console.log('Parallel Test 2 Completed');
});
