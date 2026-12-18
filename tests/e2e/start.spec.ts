import { test, expect } from '@playwright/test';

const demoCases = [
  ['?screen=list&state=loading', 'Загружаем варианты…'], ['?screen=list&state=empty', 'Пока нет вариантов жилья.'],
  ['?screen=list&state=error', 'Варианты временно недоступны.'], ['?screen=list&state=success', 'Б · У парка'],
  ['?screen=edit&state=error', 'Укажите аренду больше нуля.'], ['?screen=edit&state=success', 'Учебный вариант сохранён.'],
  ['?screen=login&state=error', 'Проверьте почту и пароль.'], ['?screen=login&state=success', 'Вход выполнен в учебном режиме.'],
  ['?llm=loading', 'Сравниваем варианты…'], ['?llm=error', 'Сервис модели недоступен.'],
  ['?llm=timeout', 'Модель отвечает слишком долго.'], ['?llm=success', 'Вариант А дешевле'],
];

test('состояния доступны по адресам без входа и не обращаются к серверу данных', async ({ page }) => {
  const calls: string[] = [];
  page.on('request', request => { if (new URL(request.url()).pathname === '/api/housing') calls.push(request.url()); });
  const capture = process.env.CAPTURE_COURSE_SCREENS === '1';
  for (const width of capture ? [375, 768, 1440] : [375]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [query, message] of demoCases) {
      const params = new URLSearchParams(query);
      const screen = params.has('llm') ? 'compare' : params.get('screen');
      const state = params.get('llm') ?? params.get('state');
      if (width !== 375 && screen !== 'list' && state !== 'success') continue;
      await page.goto(`/exam${query}`);
      await expect(page.getByText(message, { exact: false })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      if (capture) await page.screenshot({ path: `docs/screens/${screen}-${state}-${width}.png`, fullPage: true });
    }
  }
  await page.goto('/exam?screen=list&state=error');
  await page.getByRole('button', { name: 'Повторить' }).click();
  await expect(page.getByRole('heading', { name: 'А · Двухкомнатная' })).toBeVisible();
  expect(calls).toEqual([]);
});

test('семья добавляет, изменяет и сравнивает варианты, проверяющий читает', async ({ page }) => {
  type Option = { id: string; title: string; district: string; rent: number; commute: number };
  const options: Option[] = [];
  let role: 'family' | 'reviewer' | undefined;
  let sequence = 0;
  await page.route('**/api/housing?*', async route => {
    const url = new URL(route.request().url());
    const action = url.searchParams.get('action');
    const method = route.request().method();
    const fulfill = (json: unknown, status = 200) => route.fulfill({ json, status });
    if (action === 'login') {
      role = route.request().postDataJSON().email.startsWith('reviewer') ? 'reviewer' : 'family';
      return fulfill({ ok: true });
    }
    if (action === 'logout') { role = undefined; return fulfill({ ok: true }); }
    if (!role) return fulfill({ error: 'Войдите в аккаунт.' }, 401);
    if (action === 'me') return fulfill({ role });
    if (method === 'GET') return fulfill(options);
    if (action === 'compare') {
      const ids = route.request().postDataJSON().ids as string[];
      expect(ids).toEqual(options.map(row => row.id));
      return fulfill({ id: '1', reason: 'Ниже аренда.' });
    }
    if (method === 'POST') {
      const option = { ...route.request().postDataJSON(), id: String(++sequence) };
      options.push(option);
      return fulfill([option], 201);
    }
    const id = url.searchParams.get('id');
    const index = options.findIndex(item => item.id === id);
    if (method === 'PATCH') {
      options[index] = { ...options[index], ...route.request().postDataJSON() };
      return fulfill([options[index]]);
    }
    return fulfill(options.splice(index, 1));
  });

  await page.goto('/exam/');
  async function login(email: string) {
    await page.getByLabel('Эл. почта').fill(email);
    await page.getByLabel('Пароль').fill('fixture-password');
    await page.getByRole('button', { name: 'Войти', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Варианты жилья' })).toBeVisible();
  }
  async function save(title: string, rent: number) {
    await page.getByLabel('Название').fill(title);
    await page.getByLabel('Район').fill('Митино');
    await page.getByLabel('Аренда, ₽/мес.').fill(String(rent));
    await page.getByLabel('Время до работы, мин.').fill('35');
    await page.getByRole('button', { name: 'Сохранить' }).click();
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
  }

  await login('family@example.com');
  await expect(page.getByText('Пока нет вариантов жилья.')).toBeVisible();
  await page.getByRole('button', { name: 'Добавить вариант' }).click();
  await save('Первая квартира', 78000);
  await page.getByRole('button', { name: 'Добавить вариант' }).click();
  await save('Вторая квартира', 89000);
  await page.reload();
  const first = page.getByRole('article').filter({ hasText: 'Первая квартира' });
  const second = page.getByRole('article').filter({ hasText: 'Вторая квартира' });
  await first.getByRole('button', { name: 'Изменить' }).click();
  await save('Первая квартира', 79000);
  expect(options.find(option => option.id === '1')?.rent).toBe(79000);
  await first.getByRole('checkbox').check();
  await second.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Сравнить выбранные' }).click();
  await page.getByLabel('Что для вас важнее?').fill('Какая квартира дешевле?');
  await page.getByRole('button', { name: 'Спросить помощника' }).click();
  await expect(page.getByRole('status')).toContainText('Первая квартира. Ниже аренда.');
  await page.getByRole('button', { name: 'Назад' }).click();
  await page.getByRole('button', { name: 'Выйти' }).click();
  await login('reviewer@example.com');
  await expect(first).toBeVisible();
  await expect(second).toBeVisible();
  await expect(page.getByRole('button', { name: 'Добавить вариант' })).toHaveCount(0);
});
