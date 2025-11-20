# HDSL: Hyper-Dense Specification Language

![HDSL Logo](./logo/hdsl_final_logo.svg)

![HDSL Version](https://img.shields.io/badge/version-3.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-private_development-orange)

---

## Why HDSL exists

HDSL (Hyper-Dense Specification Language) is a rigorously structured DSL for describing complex software initiatives so that multiple AI coding systems can collaborate without drifting apart. It focuses on:

- **Deterministic integration** — strict definitions for models, APIs, and service boundaries
- **User-story alignment** — every artifact ties back to user outcomes
- **Cross-AI compatibility** — shared syntax that Replit, V0, Lovable, and similar agents interpret the same way
- **Controlled creativity** — explicit strict vs. flexible zones so teams keep precision where it matters

---

## Documentation map

| Area | Description |
| --- | --- |
| [`docs/versions/v0-compact-pml.md`](docs/versions/v0-compact-pml.md) | Original CompactPML experiment that inspired HDSL |
| [`docs/versions/v2-hdsl-2.0.md`](docs/versions/v2-hdsl-2.0.md) | Syntax expansion with priority, dependency, and testing semantics |
| [`docs/versions/v3-hdsl-3.0.md`](docs/versions/v3-hdsl-3.0.md) | Current production grammar for multi-service coordination |
| [`docs/tests/testing-data-and-effectiveness.md`](docs/tests/testing-data-and-effectiveness.md) | Quantitative evidence gathered from AI assistant trials |
| [`docs/versions/v4-roadmap.md`](docs/versions/v4-roadmap.md) | Draft roadmap for typed contracts, Supabase integration, and automation |
| [`templates/README.md`](templates/README.md) | Curated library of production-grade HDSL 3.0 templates |
| [`docs/guides/prod-integrations.md`](docs/guides/prod-integrations.md) | Checklist for real Supabase/auth/API integrations |
| [`docs/site/index.html`](docs/site/index.html) | Public showcase landing page (static) |

Each document stays source-controlled and versioned; link back here whenever you update the spec so downstream teams can trace changes.

---

## Repository structure

```
├─ docs/                → Canonical specifications and research artifacts
│  ├─ versions/         → Versioned language definitions (v0 → v3)
│  └─ tests/            → Measurement data, methodologies, benchmarks
├─ templates/           → Production-ready HDSL 3.0 blueprints
├─ tools/               → CLI validator and automation helpers
├─ logo/                → Brand assets
├─ LICENSE              → MIT license
└─ README.md            → This overview
```

---

## Tooling

- `npm run hdsl -- validate [target]` — основной валидатор секций и env переменных
- `npm run hdsl -- stats [target]` — собирает агрегированную статистику (кол-во секций, моделей, API)
- `npm run hdsl -- audit [target]` — проверяет операционные секции (`§HISTORY`, `§OBSERVABILITY`, интеграции)
- GitHub Action `.github/workflows/hdsl-validate.yml` запускает validate + stats на каждом push/PR и публикует отчёты

---

## Language snapshot

```hdsl
§PRJ
*#name=`TaskMaster`
*#type=`web-application`
*#stack=[`React`,`Node.js`,`MongoDB`]
*#desc=`Task management system with team collaboration features`

§AUTHOR
*#creator=`Your Name`
#organization=`Your Organization`
*#created=`2023-05-10`

§SCOPE
*!LEVEL:MVP
*!IMPLEMENTATION:Full_Stack
!TIMEFRAME:`4 weeks`
!EXCLUSIONS:[`Machine Learning Features`,`Mobile Apps`]

§CONSTRAINTS
!STRICT:[DataModels,APIs,Authentication]
!FLEXIBLE:[UIComponents,Styling]
!OPTIONAL:[Analytics,AdvancedReporting]
```

Use the full v3 specification when drafting production specs; fall back to v2 or v0 only if you need compatibility with legacy tooling.

---

## Proven effectiveness

Testing runs with V0, Lovable, and Replit show the deltas across generations:

- **HDSL 1.0 → 2.0**: +60% average improvement in coverage, +75% in integration fitness
- **HDSL 2.0 → 3.0**: +28% improvement in template quality, +73% better change tracking
- **Implementation divergence** dropped from 78% (v1) to 12% (v3)

See the [testing dossier](docs/tests/testing-data-and-effectiveness.md) for detailed tables, methodologies, and raw excerpts.

---

## Status & contact

HDSL remains a private R&D effort; public contributions are not accepted yet. For licensing, co-authorship inquiries, or serious research collaborations, email **hdsllicense@gmail.com**.

This repository is maintained by a single developer under the MIT License — see [`LICENSE`](LICENSE) for terms.
