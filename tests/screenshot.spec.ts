import { test } from '@playwright/test';

test('take app screenshot', async ({ page }) => {
  await page.goto('/');

  // Set a visually interesting expression: weekdays at 9am
  const input = page.locator('input.cron-input');
  await input.fill('0 9 * * 1-5');

  // Wait for the UI to fully render
  await page.locator('.description-box').waitFor({ state: 'visible' });
  await page.locator('.calendar-grid').waitFor({ state: 'visible' });
  await page.locator('.runs-list').waitFor({ state: 'visible' });

  // Small pause for any animations
  await page.waitForTimeout(500);

  await page.screenshot({ path: 'screenshot.png', fullPage: true });
});
