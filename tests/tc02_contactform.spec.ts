import { test, expect } from '@playwright/test';

test('Submit Contact Form', async ({ page }) => {
  await page.goto('https://hellonote.com/');
  await page.waitForTimeout(3000);
  await page.waitForSelector('text=Contact', { state: 'visible' });
  await page.click('text=Contact');
  await page.fill('input[name="input_1.3"]', 'Test First Name');
  await page.fill('input[name="input_1.6"]', 'Test Last Name');
  await page.fill('input[name="input_3"]', 'testuser@example.com');
  await page.fill('textarea[name="input_9"]', 'This is a test message.');
  
  // Select first valid option from dropdown
  const dropdown = page.locator('select[name="input_10"]'); // Confirm selector
  await dropdown.selectOption({ index: 1 }); // Index 0 = placeholder, index 1 = first valid

  // Click the checkbox (agreement)
  await page.locator('input[type="checkbox"]').check();

  await page.click('input[type="submit"]');

  // Wait for a success message on the page (update selector/text as needed)
  await expect(page.locator('text=Thank you')).toBeVisible();

  // Optionally validate a success message on the page
  await expect(page.locator('text=Thank you')).toBeVisible(); // update text based on actual response
});