# Публикация и проверка проекта

Исходный HTML-прототип и учебные коммиты сохранены в ветках `archive/pereezd` и `archive/pereezd-utf8`. Полная история перехода доступна в [отчёте на момент PR №8](https://github.com/DenKot-cobaka/Smirnov_tex_gram/blob/dd583a1e8f2b006845ac1fd94d1ac4de9fc0bff2/docs/EXAM_AUDIT.md).

## Публичный релиз и сдача

| Этап | Что проверили |
| --- | --- |
| Перенос в Next.js | [PR №1](https://github.com/DenKot-cobaka/Smirnov_tex_gram/pull/1) сохранил контракт жилья и существующую схему. Первый [Preview](https://vercel.com/danilasmirnov135-9189/pereezd/Dk7p9XYXBNMVfoyqKutGP8o27D5P) упал из-за старой настройки `dist`. После выбора пресета Next.js тот же коммит [собрался](https://vercel.com/danilasmirnov135-9189/pereezd/EWmBubGqciU8eXB6t2axDU7uX8uT). |
| Исправление входа | [PR №2](https://github.com/DenKot-cobaka/Smirnov_tex_gram/pull/2). [Красный CI](https://github.com/DenKot-cobaka/Smirnov_tex_gram/actions/runs/49141823069), [зелёный CI](https://github.com/DenKot-cobaka/Smirnov_tex_gram/actions/runs/49141829064), [проверка main](https://github.com/DenKot-cobaka/Smirnov_tex_gram/actions/runs/49159055966). Разбор и логи в [журнале ошибок](bugs.md). |
| Работающий релиз | На сборке `f274635` проверили вход, изоляцию двух семей, права проверяющего, CRUD и выход. Две учебные записи участвовали в сравнении и были удалены после прогона. [Сборка](https://vercel.com/danilasmirnov135-9189/pereezd/8uHjMWtU1sodn3jSGHM7cG4qFZ4C) · [Проверки доступа](security.md) · [Прогон модели](llm-evals.md). |
| Откат | 13 декабря в 23:23:12 МСК Instant Rollback переключил домен на предыдущую сборку `dpl_5yNinspAeLgxTCJX8HUB4kbdj57E`. `/exam/` вернул `200`. В 23:23:38 МСК Promote вернул Next.js, `/api/health` вернул `200`. События `uev_E7AWnZUBH1rvWlq1xmxEueJl` и `uev_7LiiPAUNcreMk5AyQ2S25nLe`. [Развёртывания Vercel](https://vercel.com/danilasmirnov135-9189/pereezd/deployments) · [Причина и решение](../DECISIONS.md). |
| Предыдущая версия | В чистом клоне `f0fcabe` прошли шесть тестов и сборка. Проверили живое сравнение и удаление временных записей. [Лог в архивной ветке](https://github.com/DenKot-cobaka/Smirnov_tex_gram/blob/3a5bdc4/docs/kt4-clean.log). |

## Проверка карт прототипа

[PR №8](https://github.com/DenKot-cobaka/Smirnov_tex_gram/pull/8) открыл полный прототип с главной. Состав и порядок четырёх карт сопоставили с [итоговой доской Editorial в Figma](https://www.figma.com/design/6RLik1orrnDqXqqsH3ZmhW/Untitled?node-id=831-21183). В Chromium проверили 83 адреса, первые действия трёх этапов и переход к жилью с сохранением. Меню проверили на 320, 768 и 1440 px. Визуально сравнили обложку W01, план W10 и этапы W72–W74 на 390 px. Сохранились иллюстрации и структура экранов. В готовых экранах есть различия с Figma в переносах текста и отступах.

Прошли восемь тестов Vitest, три сценария Chromium, типизация и production-сборка.

## Пользовательские маршруты прототипа

После уточнения убрали каталог экранов и вход по их идентификаторам. Карты Figma использовали для сверки последовательности действий. Chromium прошёл 83 экрана и панели через вход, план, кнопки, формы и вкладки. Проверены успешные и ошибочные ветки регистрации, просмотров, оплаты, перевозки и документов. Прогресс плана сохраняется при обновлении вкладки. Отдельно прошли два сценария рабочего жилья, восемь тестов Vitest, типизация и сборка.
