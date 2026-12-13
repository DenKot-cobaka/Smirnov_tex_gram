# Переезд с семьёй · Техническая грамотность

Основной сценарий курса — добавить и сравнить варианты жилья. На `/exam` открывается рабочая версия Next.js App Router. На `/prototype/index.html` осталась интерактивная демонстрация исходного дизайна. Стек и ограничения агента — в [agent.md](agent.md).

## Чистый запуск

1. Установи Node.js 24. В корне репозитория запусти `npm ci`, затем `npm run dev`. Открой `http://localhost:3000`. Демонстрационные адреса ниже доступны сразу.
2. Для живого сценария создай учебный проект Supabase, примени SQL из `supabase/migrations/` миграционным процессом Supabase, например `npx supabase link --project-ref <id>` и `npx supabase db push` с авторизованным CLI. Скопируй `.env.example` в `.env.local` и заполни `SUPABASE_URL` и `SUPABASE_PUBLISHABLE_KEY`. Перезапусти Next.js после настройки окружения.
3. В своём Supabase создай два подтверждённых тестовых аккаунта семьи и один проверяющий. Через доверенный Admin API назначь проверяющему `app_metadata.housing_role = reviewer`. Для семей оставь обычные права. Через рабочую форму добавь синтетические варианты, например Митино за 78 000 ₽ с дорогой 50 минут и Хорошёво за 85 000 ₽ с дорогой 35 минут.
4. Для сравнения задай `TOKENHARBOR_API_KEY` в окружении сервера. По умолчанию используется `mimo-v2.6-flash:free`. В Vercel токен хранится как Sensitive. Ключи и пароли в Git не требуются.

## Проверки

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright использует браузерные подстановки для воспроизводимой проверки интерфейса и четырёх состояний. Живой Supabase проверяется отдельно по [docs/security.md](docs/security.md). В `docs/acceptance.md` описан сценарий, в `docs/llm-evals.md` — критерии и прогон модели. Запись КТ-3 в `docs/KT3-demo.mp4` показывает локальный запуск с учебной БД.

## Состояния для контрольных точек

| Экран | Состояния и адреса |
| --- | --- |
| Список | `/exam?screen=list&state=loading`, `/exam?screen=list&state=empty`, `/exam?screen=list&state=error`, `/exam?screen=list&state=success` |
| Вход | `/exam?screen=login&state=error`, `/exam?screen=login&state=success` |
| Форма | `/exam?screen=edit&state=error`, `/exam?screen=edit&state=success` |
| Сравнение | `/exam?llm=loading`, `/exam?llm=error`, `/exam?llm=timeout`, `/exam?llm=success` |

У формы и входа проверяется результат отправки, экран списка может быть пустым, а модель может завершиться таймаутом. Сравнение без подходящего результата считается успешным запросом с пустым выбором. [Матрица скриншотов](docs/screens/README.md).

## Ветки и публикация

`feat/kt1-foundation` — правила и спецификация; `feat/kt2-interface` — экран и токены; `feat/kt3-data` — API и миграция; `feat/kt4-verification` — проверки; `llm-feature` — сравнение и итоговая подготовка. `archive/pereezd` и `archive/pereezd-utf8` сохраняют исходные коммиты и доказательства, включая настоящий `git revert` и два прогона регрессионного теста. Ревью и перенос в `main` проходят через PR после проверки ветки.

Публичный адрес [прошлой сборки](https://pereezd-gamma.vercel.app/exam/) работает на предыдущем стеке. Для переключения Vercel подключи именно `DenKot-cobaka/Smirnov_tex_gram`, проверь ветку `main`, переменные Production/Preview, сборку и соответствие SHA. Сначала пройди сценарий в Preview, затем проверяй Production. История переноса и проверок — в [отчёте](docs/EXAM_AUDIT.md), решения — в [DECISIONS.md](DECISIONS.md).
