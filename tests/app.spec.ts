import { test, expect } from '@playwright/test';

test.describe('CRON Visualizer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page loads with title containing CRON', async ({ page }) => {
    await expect(page).toHaveTitle(/CRON/i);
    await expect(page.locator('h1')).toContainText('CRON Visualizer');
  });

  test('default expression shows results', async ({ page }) => {
    // Default expression is */5 * * * *
    const input = page.locator('input.cron-input');
    await expect(input).toHaveValue('*/5 * * * *');

    // Human-readable description should appear
    await expect(page.locator('.description-box')).toContainText('Every 5 minutes');
  });

  test('editing expression updates description', async ({ page }) => {
    const input = page.locator('input.cron-input');
    await input.fill('0 9 * * *');

    await expect(page.locator('.description-box')).toContainText('9:00 AM');
  });

  test('next runs are displayed', async ({ page }) => {
    // Default expression should show next runs
    await expect(page.locator('h3', { hasText: 'Next 10 Runs' })).toBeVisible();

    const runItems = page.locator('.run-item');
    await expect(runItems).toHaveCount(10);
  });

  test('calendar grid renders', async ({ page }) => {
    await expect(page.locator('h3', { hasText: 'Calendar View' })).toBeVisible();
    await expect(page.locator('.calendar-grid')).toBeVisible();

    // Should have day-of-week headers
    const headers = page.locator('.calendar-header');
    await expect(headers).toHaveCount(7);
  });

  test('clicking a preset updates the input', async ({ page }) => {
    // Click "Daily at midnight" preset
    const presetBtn = page.locator('.preset-btn', { hasText: 'Daily at midnight' });
    await presetBtn.click();

    const input = page.locator('input.cron-input');
    await expect(input).toHaveValue('0 0 * * *');

    // Description should update
    await expect(page.locator('.description-box')).toContainText('12:00 AM');
  });

  test('invalid expression shows error', async ({ page }) => {
    const input = page.locator('input.cron-input');
    await input.fill('not a cron');

    await expect(page.locator('.input-error')).toBeVisible();
    await expect(page.locator('.input-error')).toContainText('Invalid cron expression');

    // Human-readable and next runs should not appear
    await expect(page.locator('.description-box')).not.toBeVisible();
    await expect(page.locator('.runs-list')).not.toBeVisible();
  });
});
