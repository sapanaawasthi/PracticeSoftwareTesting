const { test, expect } = require('@playwright/test');

// =========================================================================
// भाग 1: SERIAL GROUP (ये तीनों टेस्ट एक के बाद एक चलेंगे, कभी एक साथ नहीं)
// =========================================================================
test.describe.serial('Single Account Serial Flow', () => {
  
  test('Step 1: Open Home Page & Verify Title', async ({ page }) => {
    console.log('➡️ Step 1 Started...');
    await page.goto('/');
    await expect(page).toHaveTitle(/Practice Software Testing/);
    console.log('✅ Step 1 Completed!');
  });

  test('Step 2: Navigate to Sign In Page (Runs only after Step 1)', async ({ page }) => {
    console.log('➡️ Step 2 Started...');
    await page.goto('/auth/login');
    await expect(page.locator('h3')).toHaveText('Login');
    console.log('✅ Step 2 Completed!');
  });

  test('Step 3: Check Contact Page (Runs only after Step 2)', async ({ page }) => {
    console.log('➡️ Step 3 Started...');
    await page.goto('/contact');
    await expect(page.locator('h3')).toHaveText('Contact');
    console.log('✅ Step 3 Completed!');
  });

});

// =========================================================================
// भाग 2: PARALLEL TESTS (ये दोनों ऊपर वाले ब्लॉक के साथ-साथ Parallel चलेंगे)
// =========================================================================
test('Independent Test A: Verify Logo', async ({ page }) => {
  console.log('⚡ Independent Test A Started...');
  await page.goto('/');
  await expect(page.locator('.navbar-brand')).toBeVisible();
  console.log('✅ Independent Test A Completed!');
});

test('Independent Test B: Verify Categories Menu', async ({ page }) => {
  console.log('⚡ Independent Test B Started...');
  await page.goto('/');
  await expect(page.locator('[data-test="nav-categories"]')).toBeVisible();
  console.log('✅ Independent Test B Completed!');
});
