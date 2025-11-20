# HDSL 4.0 Roadmap (Draft)

_Status: planning — sync with owner before merging into `main`_

## Vision

HDSL 4.0 закрепляет язык как «источник правды» для продакшн-архитектур. Новая версия вводит строгую типизацию, цифровые соглашения (SLAs), проверяемую интеграцию с Supabase и автоматику генерации артефактов, чтобы несколько команд и AI-агентов могли безопасно работать в одном стекe.

## Guiding principles

1. **Typed contracts everywhere** — указываем не только структуру, но и допустимые значения, SLA, бюджеты задержек.
2. **Production-first connectivity** — только реальные базы (Supabase/Postgres), реальные ключи и политики доступа.
3. **Executable specs** — спецификация должна валидироваться CLI и порождать артефакты (диаграммы, миграции, чек-листы).
4. **Traceable history** — каждая секция имеет ссылку на автора, дату и обоснование изменения.
5. **Security parity** — требуемые секции для secret management, аудита, disaster recovery.

## Milestones

### M1 — Typed schema layer (Week 1-2)
- Добавить `§TYPE_SYSTEM` (alias, scalar, enum, DTO).
- Расширить `§MOD` и `§API_DETAIL` поддержкой ссылок на типы.
- Ввести `!VALIDATION_PROFILE` для описания правил на уровне модели/endpoint.

### M2 — Environment & Supabase integration (Week 2-3)
- `§ENVIRONMENT` с переменными (`PROD`, `STAGE`, `LOCAL`).
- Обязательная секция `§SUPABASE` (project ref, schema, RLS policy summary).
- Генерация SQL миграций на основе `§MOD` + `§SUPABASE`.

### M3 — Operational envelopes (Week 3-4)
- `§SLO` + `§SLA` для latency, throughput, error budgets.
- `§RUNBOOK` cо сценариями инцидентов и playbook ссылками.
- `§OBSERVABILITY` (логирование, трассировка, алерты).

### M4 — Tooling & automation (Week 4-5)
- CLI поддерживает lint, format, diff, schema export.
- GitHub Action «hdsl-validate» по каждому PR.
- Экспорт в JSON/GraphQL для downstream инструментов.

### M5 — Launch & communication (Week 6)
- Обновить `docs/site/` с обзором HDSL 4.0.
- Подготовить showcase спецификации (SaaS, Marketplace, Data infra).
- Записать screencast/доклад о миграции c 3.0 на 4.0.

## Risks & mitigations

| Risk | Mitigation |
| --- | --- |
| Слишком резкий переход | Миграционный гид + backward-compatible линтер флаги |
| Замедление работы CLI | Кэширование схем, lazy validation |
| Ошибки в Supabase экспортe | Snapshot тесты + валидация через Supabase CLI |

## Next steps

1. Утвердить milestones и распределить ответственность.
2. Подготовить draft спецификаций для каждого нового раздела.
3. Запустить PoC CLI, который читает HDSL 3.x и подсвечивает несовместимости.
