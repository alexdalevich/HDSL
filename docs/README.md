# HDSL Documentation Hub

This directory houses all primary reference material for Hyper-Dense Specification Language (HDSL). Use the map below to locate the right artifact when drafting or auditing specs.

## Versioned specifications

| File | Purpose |
| --- | --- |
| [versions/v0-compact-pml.md](versions/v0-compact-pml.md) | The CompactPML prototype that introduced AI-friendly structural cues |
| [versions/v2-hdsl-2.0.md](versions/v2-hdsl-2.0.md) | Formal grammar with priority markers, dependency graphs, and section catalog |
| [versions/v3-hdsl-3.0.md](versions/v3-hdsl-3.0.md) | Current production language for multi-service, multi-AI delivery |
| [versions/v4-roadmap.md](versions/v4-roadmap.md) | Draft roadmap outlining typed schemas, Supabase scope, and automation goals |

## Research & validation

| File | Contents |
| --- | --- |
| [tests/testing-data-and-effectiveness.md](tests/testing-data-and-effectiveness.md) | Methodology, metrics, and qualitative notes from running specs through V0, Lovable, and Replit |

## Guides

| File | Focus |
| --- | --- |
| [guides/prod-integrations.md](guides/prod-integrations.md) | Non-negotiable checklist for real Supabase/auth/API integrations |

## Reference templates

| File | Description |
| --- | --- |
| [../templates/saas-ops-console.hdsl](../templates/saas-ops-console.hdsl) | SaaS operations console (Next.js + Supabase) |
| [../templates/marketplace-backend.hdsl](../templates/marketplace-backend.hdsl) | Marketplace microservices with Stripe integration |
| [../templates/data-platform.hdsl](../templates/data-platform.hdsl) | IoT telemetry ingestion + analytics stack |

## Showcase

- Static landing page: [`site/index.html`](site/index.html) — подключи к любому static hosting, чтобы презентовать язык и активы.

## Workflow

1. Start every new initiative with the latest v3 template.
2. Reference v2 when you need backwards-compatible deliverables for legacy assistants.
3. Track empirical outcomes inside `tests/` so that syntax updates stay evidence-backed.

> Keep UI terms, examples, and section labels in English to ensure consistent parsing by AI assistants.
