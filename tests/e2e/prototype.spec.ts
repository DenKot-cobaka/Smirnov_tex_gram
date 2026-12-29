import { expect, test, type Page } from '@playwright/test';

const active = (page: Page) => page.locator('.screen:not([inert])');
const button = (page: Page, name: string | RegExp) => active(page).getByRole('button', { name, exact: typeof name === 'string' });
const screen = (page: Page, id: string) => expect(active(page)).toHaveAttribute('data-id', id);
const panel = (page: Page, id: string) => expect(page.locator(`.sheet[data-screen-id="${id}"]:not([inert])`)).toBeVisible();
test.beforeEach(({ page }) => page.setDefaultTimeout(7000));

async function enterCode(page: Page, code: string) {
  for (const [index, digit] of [...code].entries()) {
    await active(page).getByLabel(`Цифра ${index + 1}`).fill(digit);
  }
}

async function startPlan(page: Page, registration = false) {
  await page.goto('/');
  await screen(page, 'W01');
  if (registration) {
    await button(page, 'Спланировать переезд').click();
    await screen(page, 'W02');
    await button(page, 'Далее').click();
    await screen(page, 'W03');
    await button(page, 'Начать').click();
    await screen(page, 'W05');
    await active(page).getByLabel('Как к вам обращаться').fill('Анна');
    await active(page).getByLabel('Телефон или почта').fill('family@example.com');
    await button(page, /Принимаю условия/).click();
    await button(page, 'Продолжить').click();
    await screen(page, 'W06');
    await enterCode(page, '0000');
    await screen(page, 'W07');
    await button(page, 'Отправить код ещё раз').click();
  } else {
    await button(page, 'Войти').click();
    await screen(page, 'W04');
    await active(page).getByLabel('Телефон или почта').fill('family@example.com');
    await button(page, 'Получить код').click();
  }
  await screen(page, 'W06');
  await enterCode(page, '4821');
  await screen(page, 'W08');
  await button(page, 'Построить план').click();
  await screen(page, 'W10');
}

async function manualOption(page: Page, address: string, price: string) {
  await button(page, 'Заполнить вручную').click();
  await screen(page, 'W58');
  await active(page).getByLabel('Адрес', { exact: true }).fill(address);
  await active(page).getByLabel('Цена в месяц, ₽').fill(price);
  await active(page).getByRole('button', { name: /Сохранить/ }).click();
  await screen(page, 'W18');
}

async function schedule(page: Page, id: 'W59' | 'W83') {
  const save = button(page, id === 'W83' ? 'Записаться на видеопросмотр' : 'Сохранить запись');
  const date = active(page).getByLabel('Дата', { exact: true });
  const time = active(page).locator('#btime');
  if (id === 'W59') {
    await save.click();
    await expect(date).toHaveAttribute('aria-invalid', 'true');
    await expect(time).toHaveAttribute('aria-invalid', 'true');
  } else {
    await expect(date).toHaveValue('2027-08-20');
    await expect(time).toContainText('16:00');
  }
  await date.fill('2027-08-20');
  await time.click();
  await active(page).getByRole('listbox', { name: 'Часы' }).selectOption('16');
  await active(page).getByRole('listbox', { name: 'Минуты' }).selectOption('00');
  await button(page, 'Готово').click();
  await expect(time).toContainText('16:00');
  await save.click();
  await screen(page, id === 'W83' ? 'W84' : 'W60');
}

test('карточка закрывает иллюстрацию при прокрутке, короткие действия остаются текстом', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.goto('/');
  const login = button(page, 'Войти');
  await expect(login).toHaveCSS('background-color', 'rgb(235, 221, 207)');
  await expect(login).toHaveCSS('text-decoration-line', 'none');
  const landing = await active(page).locator('.editorial-interlude').evaluate(art => {
    const rect = art.getBoundingClientRect();
    const card = art.previousElementSibling!.getBoundingClientRect();
    const box = art.querySelector('[data-asset="3"]')!.getBoundingClientRect();
    const branch = art.querySelector('.landing-branch img')!.getBoundingClientRect();
    return { boxBelowCard: box.top > card.bottom, boxInArt: box.bottom <= rect.bottom,
      overlap: card.bottom - branch.top };
  });
  expect(landing.boxBelowCard).toBe(true);
  expect(landing.boxInArt).toBe(true);
  expect(landing.overlap).toBeGreaterThan(0);
  expect(landing.overlap).toBeLessThan(12);

  await startPlan(page);
  await button(page, /1\. Подготовка/).click();
  await button(page, /^Разговор с ребёнком/).click();
  await screen(page, 'W11');
  const more = button(page, 'Подробнее ›').first();
  await expect(more).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(more).toHaveCSS('border-top-width', '0px');

  const content = active(page).locator('.body');
  const panel = content.locator('.editorial-panel');
  const art = active(page).locator('.editorial-foreground');
  const prop = art.locator('img');
  await expect(prop).toHaveCount(1);
  await expect(art).toHaveCSS('height', '184px');
  await content.evaluate(element => { element.scrollTop = 4; });
  await expect(art).toHaveCSS('height', '176px');
  await expect(prop).toBeVisible();

  await content.evaluate(element => { element.scrollTop = 28; });
  await expect(art).toHaveCSS('height', '148px');
  await expect(prop).toBeVisible();
  expect(await panel.evaluate(el => el.getBoundingClientRect().top))
    .toBeCloseTo(await art.evaluate(el => el.getBoundingClientRect().bottom), 0);
  const navigation = active(page).locator('.top');
  const navTop = await navigation.evaluate(el => el.getBoundingClientRect().top);
  const footer = active(page).locator('.foot');
  const footerTop = await footer.evaluate(el => el.getBoundingClientRect().top);
  await content.evaluate(element => { element.scrollTop = 90; });
  await expect.poll(() => content.evaluate(el => el.scrollTop)).toBeGreaterThan(68);
  expect(await navigation.evaluate(el => el.getBoundingClientRect().top)).toBe(navTop);
  await expect(navigation).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(footer).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  expect(await footer.evaluate(el => el.getBoundingClientRect().top)).toBe(footerTop);
  await content.evaluate(element => { element.scrollTop = element.scrollHeight; });
  expect(await panel.locator(':scope > :last-child').evaluate(el => el.getBoundingClientRect().bottom))
    .toBeLessThan(footerTop);

  await content.evaluate(element => { element.scrollTop = 0; });
  await expect(art).toHaveCSS('height', '184px');
  await more.click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('регистрация, подготовка и возврат к сохранённому плану', async ({ page }) => {
  await startPlan(page, true);
  await button(page, /1\. Подготовка/).click();
  await screen(page, 'W72');
  await button(page, /^Разговор с ребёнком/).click();
  await screen(page, 'W11');
  await button(page, 'Готово — к шагам этапа').click();
  await button(page, 'На главную').click();
  await screen(page, 'W86');
  await button(page, /1\. Подготовка/).click();
  await button(page, /Город/).first().click();
  await screen(page, 'W12');
  await button(page, 'Школы').click();
  await button(page, 'Готово — к шагам этапа').click();
  await button(page, /Район/).first().click();
  await screen(page, 'W13');
  await button(page, 'Выбрать район').first().click();
  await button(page, 'Готово — к шагам этапа').click();
  await button(page, /Бюджет/).first().click();
  await screen(page, 'W14');
  await button(page, '3').click();
  await button(page, 'Посмотреть, как уложиться').click();
  await screen(page, 'W15');
  await button(page, /1-комн\. в Хорошёво/).click();
  await button(page, 'Готово — к шагам этапа').click();
  await button(page, 'На главную').click();
  await screen(page, 'W63');
  await page.reload();
  await screen(page, 'W63');
  await expect(page.getByText('Карты экранов')).toHaveCount(0);
});

test('подбор жилья, два формата просмотра, риск сделки и переход к переезду', async ({ page }) => {
  test.slow();
  await startPlan(page);
  await button(page, /2\. Подбор жилья/).click();
  await screen(page, 'W73');
  await button(page, /Добавить варианты/).first().click();
  await screen(page, 'W16');
  await active(page).locator('#flatlink').fill('не ссылка');
  await button(page, 'Добавить по ссылке').click();
  await screen(page, 'W17');
  await manualOption(page, 'Учебная улица, 10', '78000');
  await button(page, 'Добавить').click();
  await active(page).locator('#flatlink').fill('https://cian.ru/rent/flat/123/');
  await button(page, 'Добавить по ссылке').click();
  await screen(page, 'W18');
  await button(page, 'Сравнить с агентом').click();
  await screen(page, 'W23');
  const rows = active(page).locator('.comparison tbody tr');
  await expect(rows).toHaveCount(2);
  await rows.first().getByRole('button', { name: /^Подробнее:/ }).click();
  await screen(page, 'W24');
  await button(page, /Открыть объявление на площадке/).click();
  await screen(page, 'W61');
  await button(page, /Вернуться в приложение/).click();
  await button(page, 'Записаться на просмотр').click();
  await screen(page, 'W59');
  await schedule(page, 'W59');
  await button(page, /Чек-лист к просмотру/).click();
  await screen(page, 'W25');
  await button(page, 'Завершить и оценить').click();
  await screen(page, 'W48');
  await button(page, 'Оценить квартиру').click();
  await screen(page, 'W26');
  await button(page, '4').click();
  await button(page, 'Сохранить и обновить сводку').click();
  await button(page, /2-комн/).first().click();
  await screen(page, 'W24');
  const booking = active(page).getByRole('button', { name: /Открыть запись|Записаться на просмотр/ });
  await booking.click();
  if (await active(page).getAttribute('data-id') === 'W60') await button(page, 'Перенести').click();
  await screen(page, 'W59');
  await button(page, 'По видеозвонку').click();
  await screen(page, 'W83');
  await schedule(page, 'W83');
  await button(page, 'Начать звонок').click();
  await screen(page, 'W85');
  await active(page).locator('[data-act="shot"]').click();
  await active(page).locator('[data-act="endCall"]').click();
  await screen(page, 'W26');
  await button(page, '5').click();
  await button(page, 'Выбрать эту квартиру').click();
  await screen(page, 'W27');
  await button(page, /Собственник совпадает/).click();
  await button(page, 'Подтвердить выбор').click();
  await screen(page, 'W28');
  await button(page, 'Всё равно продолжить').click();
  await screen(page, 'W29');
  await button(page, /На главную — к этапу/).click();
  await screen(page, 'W64');
  await button(page, /3\. Переезд и адаптация/).click();
  await button(page, /Перевозка вещей/).first().click();
  await button(page, 'Показать перевозчиков').click();
  await button(page, 'Назад').click();
  await button(page, 'Назад').click();
  await button(page, 'На главную').click();
  await screen(page, 'W82');
});

test('переезд, восстановление после ошибки, заселение и адаптация', async ({ page }) => {
  test.slow();
  await startPlan(page);
  await button(page, /3\. Переезд и адаптация/).click();
  await screen(page, 'W74');
  await button(page, /Пропустить шаг/).click();
  await panel(page, 'W75');
  await page.getByRole('button', { name: 'Вернуться к шагу' }).click();
  await button(page, /Документы/).first().click();
  await screen(page, 'W30');
  await button(page, /Заявление о переводе/).click();
  await button(page, 'Готово — к шагам этапа').click();
  await button(page, /Билеты/).first().click();
  await screen(page, 'W76');
  await active(page).getByLabel('Номер билета или заказа').fill('12345');
  await button(page, 'Сохранить билет').click();
  await screen(page, 'W74');
  await button(page, /Перевозка вещей/).first().click();
  await screen(page, 'W78');
  await button(page, 'Показать перевозчиков').click();
  await screen(page, 'W31');
  await button(page, 'Забронировать «ГрузТранс»').click();
  await screen(page, 'W32');
  await button(page, /Переезд-Юг/).click();
  await screen(page, 'W33');
  await button(page, 'Готово — к шагам этапа').click();
  await button(page, /Трансфер/).first().click();
  await screen(page, 'W34');
  await button(page, 'Заказать трансфер').click();
  await button(page, /Приёмка и акт/).first().click();
  await screen(page, 'W35');
  await button(page, 'Сформировать акт приёма-передачи').click();
  await screen(page, 'W66');
  await button(page, 'Готово').click();
  await screen(page, 'W81');
  await button(page, 'Не сейчас').click();
  await screen(page, 'W65');
  await button(page, 'Помочь освоиться').click();
  await screen(page, 'W36');
  for (const [name, id] of [
    [/Занятия для семьи/, 'W68'], [/План первой недели/, 'W69'], [/Гид по району/, 'W37'],
    [/Прогулки-квесты/, 'W70'], [/Для ребёнка/, 'W38'], [/Для родителей/, 'W39'], [/Бытовые услуги/, 'W40'],
  ] as const) {
    await button(page, name).click();
    await screen(page, id);
    if (id === 'W38') {
      await button(page, /Робототехника/).first().click();
      await screen(page, 'W79');
      await button(page, 'Назад').click();
      await button(page, /Трекер адаптации/).click();
      await screen(page, 'W71');
      await button(page, 'Назад').click();
    }
    await button(page, 'Назад').click();
    await screen(page, 'W36');
  }
  await button(page, 'План').click();
  await button(page, /Как вы освоились/).click();
  await screen(page, 'W49');
  await button(page, 'Оценить переезд').click();
  await screen(page, 'W50');
  await button(page, 'Отправить').click();
  await screen(page, 'W65');
});

test('подписка, автоподбор, помощник, документы и смена плана доступны в интерфейсе', async ({ page, context }) => {
  test.slow();
  await startPlan(page);
  await button(page, 'Жильё').click();
  await button(page, 'Включить автоподбор').click();
  await panel(page, 'W19');
  await page.getByRole('button', { name: 'Оформить Семья+' }).click();
  await screen(page, 'W20');
  await button(page, /0002/).click();
  await button(page, 'Оплатить').click();
  await screen(page, 'W21');
  await button(page, 'Другой способ оплаты').click();
  await button(page, /4242/).click();
  await button(page, 'Оплатить').click();
  await screen(page, 'W22');
  await button(page, 'Запустить автоподбор').click();
  await screen(page, 'W57');
  await button(page, 'Добавить все в сравнение').click();
  await screen(page, 'W18');
  await button(page, 'План').click();
  await button(page, /3\. Переезд и адаптация/).click();
  await button(page, /Билеты/).first().click();
  await button(page, /Подобрать билеты/).click();
  await screen(page, 'W77');
  await button(page, /^Выбрать поезд/).click();
  await screen(page, 'W76');
  await expect(active(page).getByLabel('Номер билета или заказа')).not.toHaveValue('');
  await button(page, 'Сохранить билет').click();
  await button(page, 'На главную').click();
  await button(page, 'Профиль').click();
  await screen(page, 'W41');
  await button(page, /Подписка/).click();
  await screen(page, 'W42');
  await button(page, 'Изменить тариф').click();
  await screen(page, 'W43');
  await button(page, /Год Выгоднее/).click();
  await button(page, 'Перейти на годовой').click();
  await button(page, 'Отключить подписку').click();
  await panel(page, 'W44');
  await page.getByRole('button', { name: 'Отключить', exact: true }).click();
  await expect(page.getByText('Отключено', { exact: true })).toBeVisible();
  await button(page, 'Назад').click();
  await button(page, 'Агент').click();
  await screen(page, 'W52');
  await button(page, /Агент учитывает вашу анкету/).click();
  await screen(page, 'W55');
  await button(page, 'Готово').click();
  await button(page, 'Задать вопрос агенту').click();
  await screen(page, 'W47');
  await button(page, /^Показать на карте/).click();
  await screen(page, 'W53');
  await button(page, 'Сравнить эти районы').click();
  await screen(page, 'W54');
  await button(page, 'Агент').last().click();
  await button(page, 'Задать вопрос агенту').click();
  await active(page).locator('#chatin').fill('Расскажи о Ясенево');
  await active(page).locator('[data-act="send"]').click();
  await screen(page, 'W46');
  await button(page, 'Попробовать ещё раз').click();
  await screen(page, 'W47');

  await button(page, 'Документы').click();
  await screen(page, 'W62');
  const file = active(page).getByRole('button', { name: /Загрузить документ/ });
  const [picker] = await Promise.all([page.waitForEvent('filechooser'), file.click()]);
  await picker.setFiles({ name: 'пустой.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(0) });
  await screen(page, 'W51');
  await button(page, 'Обновить').click();
  await screen(page, 'W62');
  await context.setOffline(true);
  await screen(page, 'W45');
  await context.setOffline(false);
  await button(page, 'Повторить').click();
  await screen(page, 'W62');
  await button(page, 'План').click();
  await button(page, /Ростов-на-Дону → Москва/).click();
  await panel(page, 'W80');
  await page.getByRole('button', { name: /Новый переезд/ }).click();
  await active(page).getByLabel('Куда', { exact: true }).fill('Казань');
  await button(page, 'Построить план').click();
  await button(page, /Ростов-на-Дону → Казань/).click();
  await page.getByRole('button', { name: /Ростов-на-Дону → Москва/ }).click();
  await expect(button(page, /Ростов-на-Дону → Москва/)).toBeVisible();
});
