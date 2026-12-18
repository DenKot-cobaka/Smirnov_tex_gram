import { expect, test } from '@playwright/test';

test('главная открывает полный прототип, карты ведут на экраны Editorial', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400 && new URL(response.url()).pathname.startsWith('/prototype/')) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Переезд в другой город — без хаоса' })).toBeVisible();
  await page.getByRole('button', { name: 'Открыть карты экранов', exact: true }).click();
  const maps = page.getByRole('dialog', { name: 'Карты экранов' });
  await expect(maps).toBeVisible();
  await expect(maps.getByRole('link', { name: 'Жильё с сохранением' })).toHaveAttribute('href', '/exam/');
  const groups = maps.locator('details');
  await expect(groups).toHaveCount(4);
  for (const [index, count] of [28, 7, 21, 27].entries()) {
    await expect(groups.nth(index).locator('[data-act="jump"]')).toHaveCount(count);
  }
  const ids = await maps.locator('[data-act="jump"]').evaluateAll(buttons =>
    buttons.map(button => button.getAttribute('data-a')!)
  );
  expect(new Set(ids).size).toBe(83);

  await groups.nth(1).locator('summary').click();
  await groups.nth(1).getByRole('button', { name: /W86/ }).click();
  await expect(page).toHaveURL(/#W86$/);
  await expect(page.locator('.screen[data-id="W86"]')).toBeVisible();

  for (const id of ids) {
    await page.goto(`/prototype/index.html#${id}`);
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    if (['W19', 'W44', 'W75', 'W80'].includes(id)) {
      await expect(page.locator(`.sheet[data-screen-id="${id}"]:not([inert])`)).toBeVisible();
      await page.keyboard.press('Escape');
    } else {
      await expect(page.locator(`.screen[data-id="${id}"]:not([inert])`)).toBeVisible();
    }
  }
  expect(errors).toEqual([]);
});
