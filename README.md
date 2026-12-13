# Переезд с семьёй

На `/` доступен исходный интерактивный прототип. На `/exam/` работает сценарий выбора жилья с постоянными данными и серверным сравнением. В исходном прототипе переход к нему находится на экране «Мои варианты».

## Запуск

1. Установи Node.js 24. Из корня репозитория запусти `npm test` и `npm run build`. У проекта нет устанавливаемых зависимостей.
2. Создай отдельный проект Supabase и примени файл из `supabase/migrations/` через миграционный процесс Supabase. Для проверок создай два подтверждённых тестовых аккаунта семьи и один проверяющий. Через доверенный Admin API назначь проверяющему `app_metadata.housing_role = reviewer`. У семей эта роль отсутствует. Возьми URL и **publishable key** проекта.
3. Скопируй `.env.example` в `.env.local`. Заполни адрес и ключ Supabase. Для сравнения задай `TOKENHARBOR_API_KEY`. По умолчанию используется бесплатный маршрут `mimo-v2.6-flash:free`, доступные модели перечислены в [каталоге Token Harbor](https://tokenharbor.ai/models?category=free). В качестве другого провайдера сервер поддерживает `AI_GATEWAY_API_KEY` или серверный OIDC-токен Vercel, когда задан соответствующий доступ.
4. Выполни `npm run dev`, открой `http://127.0.0.1:3000/exam/`, войди тестовым аккаунтом. Добавь два варианта и обнови страницу. Измени аренду, сравни варианты, затем удали учебную запись.

Для живой проверки автоматизируй шаги через `scripts/smoke.js` по [инструкции](docs/security.md). В локальном файле `.env.exam-accounts` нужны пары `FAMILY_A_EMAIL` / `FAMILY_A_PASSWORD`, `FAMILY_B_EMAIL` / `FAMILY_B_PASSWORD`, `REVIEWER_EMAIL` / `REVIEWER_PASSWORD`. Эти данные не хранятся в Git.

## Публикация

Подключи репозиторий к Vercel. Настройки сборки и путь `dist` заданы в `vercel.json`. Настрой переменные Preview для учебной базы и проверь `/exam/` под обеими ролями. Production настраивается своим окружением. Изменения в переменных применяются в новой сборке. Сверяй URL и SHA. Для отладки `api/housing` ищи сообщения `housing_request_failed` и `housing_model_status` в runtime-логах. Они содержат тип или статус ошибки.

Ключ Token Harbor для опубликованной сборки добавь в переменные проекта как `TOKENHARBOR_API_KEY` с типом Sensitive. Для локальной работы `.env.local` уже исключён через `.gitignore`. Публичный `.env.example` содержит имя переменной и пустое значение ключа.

[Продукт](PRODUCT.md) · [Дизайн](DESIGN.md) · [Решения](DECISIONS.md) · [Схема](docs/schema.md) · [Проверки модели](docs/llm-evals.md)

## Состояния экранов для КТ-2 и защиты

Адреса ниже показывают синтетический сценарий. Основной сценарий с входом, CRUD и Token Harbor открывается по `/exam/`.

| Экран | Состояние | Адрес |
| --- | --- | --- |
| Список жилья | Загрузка | [/exam/?screen=list&state=loading](/exam/?screen=list&state=loading) |
| Список жилья | Пусто, можно добавить вариант | [/exam/?screen=list&state=empty](/exam/?screen=list&state=empty) |
| Список жилья | Ошибка с повтором | [/exam/?screen=list&state=error](/exam/?screen=list&state=error) |
| Список жилья | Успех | [/exam/?screen=list&state=success](/exam/?screen=list&state=success) |
| Редактирование | Ошибка поля аренды | [/exam/?screen=edit&state=error](/exam/?screen=edit&state=error) |
| Редактирование | Успех | [/exam/?screen=edit&state=success](/exam/?screen=edit&state=success) |
| Вход | Ошибка | [/exam/?screen=login&state=error](/exam/?screen=login&state=error) |
| Вход | Успех | [/exam/?screen=login&state=success](/exam/?screen=login&state=success) |
| Сравнение | Ожидание | [/exam/?llm=loading](/exam/?llm=loading) |
| Сравнение | Ошибка | [/exam/?llm=error](/exam/?llm=error) |
| Сравнение | Таймаут | [/exam/?llm=timeout](/exam/?llm=timeout) |
| Сравнение | Успех | [/exam/?llm=success](/exam/?llm=success) |

У формы входа и формы редактирования проверяются результат отправки и сообщение об ошибке. Они не загружают список. Сравнение запускается по запросу, поэтому отсутствие подходящего варианта возвращается как успешный ответ без рекомендации. Список снимков и пояснения к ним приведены в [docs/screens](docs/screens/README.md).

Для работы агента используется [agent.md](agent.md). В публичную папку сборки входят только интерфейс, шрифты и медиа, которые используются приложением. `.vercelignore` исключает локальные настройки, учебные доказательства и исходники плагинов Figma из ручной загрузки.

Для полного прогона с живой LLM добавь `SMOKE_LLM=1` к команде из `docs/security.md`. Скрипт создаёт два временных варианта, заново читает список, просит модель выбрать более дешёвый и убирает обе записи.
