import { test, chromium } from '@playwright/test';

test('Login without password pop-up', async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    storageState: undefined // Ensures no saved state
  });

  const page = await context.newPage();
  await page.goto('https://www.saucedemo.com/');

  // Perform login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Wait for navigation or check something on the inventory page
  await page.waitForURL('**/inventory.html');
});