import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://automationintesting.online/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Restful-booker-platform demo");
});

test('get started link', async ({ page }) => {
  await page.goto('https://automationintesting.online/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Book Now' }).click();

  // Expects page to have a heading with the name of Book Now.
  await expect(page.getByRole('heading', { name: 'Our Rooms' })).toBeVisible();
});
