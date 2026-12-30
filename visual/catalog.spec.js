import { test, expect } from '@playwright/test';

test('el catálogo permite abrir la vista y el código de cada componente', async ({ page }) => {
  test.setTimeout(60000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const cards = page.locator('.catalog-card');
  await expect(cards).toHaveCount(25);
  const names = await cards.locator('strong').allTextContents();
  for (let index = 0; index < names.length; index++) {
    await cards.nth(index).evaluate(card => card.click());
    await expect(page.locator('#preview .detail-heading h2')).toHaveText(names[index]);
    await page.getByRole('button', { name: 'Código' }).click();
    await expect(page.locator('.code-stage code')).toContainText(`<ds-${names[index]}`);
    await page.getByRole('button', { name: 'Vista previa' }).click();
  }
  expect(errors).toEqual([]);
});
