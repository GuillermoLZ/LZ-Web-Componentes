import { test, expect } from '@playwright/test';

test('explorador en escritorio', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Component explorer' })).toBeVisible();
  await expect(page.locator('ds-button').first()).toBeVisible();
  await expect(page).toHaveScreenshot('explorador.png', { animations: 'disabled' });
});

test('fundamentos de tokens', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Design tokens' }).click();
  await expect(page.getByRole('heading', { name: 'Design tokens' })).toBeVisible();
  await expect(page).toHaveScreenshot('tokens.png', { animations: 'disabled' });
});
