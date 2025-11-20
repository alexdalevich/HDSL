# Production Integration Playbook

> ТОЛЬКО ПРОДАКШН ПОДКЛЮЧЕНИЯ — никаких заглушек, моков и временных обходов.

## 1. Environment contract

| Variable | Purpose | Notes |
| --- | --- | --- |
| `SUPABASE_URL` | Public API endpoint | Совпадает с `Project URL` из Supabase dashboard |
| `SUPABASE_ANON_KEY` | Client-side JWT key | Должен быть ограничен RLS; не использовать в серверных задачах |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side key | Храним в секретах, доступ только backend/CI |
| `STRIPE_SECRET_KEY` | Marketplace payments | Никогда не логируем, используем restricted keys |
| `AIRFLOW_CONN_SUPABASE` | Data pipeline connection | Строка `postgresql://` с SSL=verify-full |

Всегда фиксируй переменные в HDSL секции `§SUPABASE` и прикладывай `.env.example` без значений.

## 2. Supabase connectivity

1. Создай проект в Supabase (production org). Запиши `project_ref`.
2. Включи Row Level Security и добавь политики по шаблонам из `§SUPABASE`.
3. Прогони `supabase db dump` и приложи snapshot к PR, если меняешь схему.
4. Для функций/cron используй Supabase Edge Functions или SQL jobs — никакой локальной имитации.

## 3. Аутентификация и авторизация

- Пользуйся встроенным Supabase Auth (email OTP, SSO) либо внешним IdP, но токены должны проверяться в API.
- Для серверных операций подписывай запросы `service-role` ключом и сразу оборачивай в rate limiter.
- В HDSL помечай `§CONSTRAINTS.!STRICT` для Auth, чтобы никто не «упростил» схему.

## 4. API routes

Каждый endpoint обязан:
- Жёстко соответствовать описанию в `§API_DETAIL` (метод, параметры, тело, ответы, ошибки).
- Выполнять реальные SQL/REST вызовы Supabase. В тестах допускается только использование отдельного prod-like проекта.
- Иметь интеграционные тесты, которые проверяют ответ Supabase (минимум health-check).

## 5. Контексты и fetch

- React/Next контексты обращаются только к реальным API-бекендам (`fetch('/api/...')`).
- Заборонены локальные массивы, моковые JSON и подобные «заглушки».
- Если API временно недоступно — разбирай ошибку, логируй, но не подставляй фейковые данные.

## 6. CRUD через Supabase

| Operation | Метод | Требование |
| --- | --- | --- |
| Create | `supabase.from(...).insert()` | Обязательна проверка ошибок и возврат created_at |
| Read | `select()` | Всегда указывай список колонок; запрет `select('*')` |
| Update | `update()` | Добавляй `eq()` фильтр + optimistic concurrency (updated_at) |
| Delete | `delete()` | Подтверждение прав через RLS или server-side ключ |

## 7. Проверка подключений

1. Выполни `npm run hdsl:validate` — убедись, что `§SUPABASE` заполнена.
2. Реальными ключами проверь соединение через `supabase health check`.
3. Зафиксируй команду/скрин в описании PR.

## 8. Инциденты

- При ошибке подключения не используй заглушку. Вместо этого:
  1. Зафиксируй конкретное сообщение (HTTP статус, код Supabase).
  2. Обнови `§RUNBOOK`/`§HISTORY` с шагами устранения.
  3. Не закрывай задачу, пока продакшн-подключение не восстановлено.

Соблюдение этого плейбука обязательно для всех шаблонов и будущих версий HDSL.

## OpsSuite RLS policies

- `tenant_isolation`: `tenant_id = auth.uid()` для всех таблиц `public.tenants`, `public.usage_metrics`.
- `ops_console_readonly`: роль `ops_viewer` может делать `SELECT`, но запрещены `INSERT/UPDATE/DELETE`.
- `billing_admin_write`: роль `billing_admin` может обновлять только поле `plan` и `status`.
