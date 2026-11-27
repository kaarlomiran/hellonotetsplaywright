import { test, expect } from '@playwright/test';

test('TC01 Simple Test Case to show Search Test Case', async ({ page }) => {
  await page.goto('https://www.youtube.com/results?search_query=');
  await page.getByTestId('off').click();
  await expect(page.getByRole('link', { name: 'YouTube Home' })).toBeVisible();
  await page.getByTestId('off').click();
  await page.getByTestId('off').fill('wicked tuna');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page.locator('#channel-title')).toContainText('Wicked Tuna');
  await expect(page.getByRole('link', { name: 'Wicked Tuna Channel Live - 24' })).toBeVisible();
});