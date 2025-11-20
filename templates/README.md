# HDSL Template Library

Use these ready-to-run HDSL 3.0 спецификации как исходники для разных типов продакшн-проектов. Все шаблоны используют реальные сервисы (Supabase, Stripe, Airflow) и включают обязательные секции для аутентификации, моделей и тестов.

| File | Use case |
| --- | --- |
| [saas-ops-console.hdsl](saas-ops-console.hdsl) | Next.js + Supabase контрольная панель для SaaS-тенантов |
| [marketplace-backend.hdsl](marketplace-backend.hdsl) | Микросервисная commerce-платформа с GraphQL, Stripe и Supabase |
| [data-platform.hdsl](data-platform.hdsl) | Инженерный стек для IoT-телеметрии с Airflow и dbt |

## Как использовать

1. Скопируй файл и обнови секции `§AUTHOR`, `§PRJ`, `§SUPABASE` под свой проект.
2. Прогони будущий CLI `hdsl validate templates/<file>` после правок.
3. Зафиксируй связанную документацию (roadmap, tests) в каталоге `docs/`.

> UI-термины и названия компонентов оставляем на английском, чтобы все AI-ассистенты корректно парсили спецификацию.
