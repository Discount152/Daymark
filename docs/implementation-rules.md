# Implementation rules

Practical rules for **future implementation sprints**—preventing code and integration drift.

Related: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`gated-work-registry.md`](gated-work-registry.md), [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md), [`development-standards.md`](development-standards.md), [`feature-module-contract.md`](feature-module-contract.md), [`core-boundary.md`](core-boundary.md).

---

## 1. Purpose

This document defines **how to implement** AtlasFront changes once a sprint passes [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

It complements governance (what to build) with execution rules (how to build without breaking boundaries).

**Client-specific implementation** runs in the **client fork** only — follow [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) and [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md); report per [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md). Guardrails: [`gated-work-registry.md`](gated-work-registry.md).

---

## 2. Code change rules

- **Do not add dependencies** unless justified in the sprint packet and approved non-goals allow it.
- **Do not add empty folders** to match an ideal module shape.
- **Do not create broad barrel exports** — import explicit modules.
- **Do not duplicate authored content** — single source in `src/content/`.
- **Do not put client-specific copy in Core components** — pass props from routes/content.
- **Do not make Core import feature modules** (except documented starter plumbing exceptions).
- **Do not make Core import starter content** (`src/content/`).
- **Do not make feature modules import unrelated feature modules.**

Prefer the smallest correct diff. See [`development-standards.md`](development-standards.md).

---

## 3. Component rules

- **Core UI components** use semantic tokens — no raw palette colors.
- **Core UI components** should be client-agnostic — no business copy baked in.
- **Feature components** belong under `src/features/<feature>/components/`.
- **Starter-only components** (e.g. reference-specific sections) are not Core-stable API.
- **Components accept props** — do not import authored content directly in feature components.
- **Config-coupled layout** (`SiteHeader`, `SiteFooter`) — receive nav/site/footer via props; `src/app/layout.tsx` owns `@/config/` imports (Sprint 018).
- **Server Components by default** — `"use client"` only when browser APIs or local state require it.

---

## 4. Content/config rules

| Layer | Owns |
| ----- | ---- |
| `src/content/` | Authored starter/client copy and records |
| `src/config/` | Site-level configuration (nav, SEO defaults, features flags) |
| `src/features/*/data/` | Helpers that read content and return typed data |
| `src/app/` | Route composition — may import content, config, Core, features |

- Feature helpers **may** read from content.
- Routes **may** compose content, config, Core, and feature helpers.
- **Core must not** read authored content.

See [`content-architecture.md`](content-architecture.md).

---

## 5. Integration rules

- **Contracts before providers** — document env shape, errors, adapter seam first.
- **Provider-specific code only after provider decision** — no Resend/SendGrid/Postmark/SMTP code “just in case.”
- **No fake success states** — contact API returns **501** until delivery exists; UI must stay honest.
- **No secrets in repo** — use env vars; never commit keys.
- **No inactive env vars in `.env.example`** unless clearly labeled future/proposed with doc reference.

---

## 6. Documentation rules

- **Docs must match reality** — if code changes behavior, update docs in the same sprint.
- **Known limitations stay visible** — 501 contact, placeholder legal, missing favicon/OG, no packages.
- **Future work is labeled future** — backlog/roadmap, not “shipped.”
- **Do not mark capabilities complete before they exist.**

When module maturity changes, update [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) and [`module-maturity-checklist.md`](module-maturity-checklist.md).

---

## 7. Verification rules

After code changes, run:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Additionally:

- **Route smoke** when routes, API handlers, or metadata routes change
- **Manual behavior check** when user-facing behavior changes (forms, not-found, placeholders)

Docs-only sprints: lint/typecheck/build sufficient; route smoke optional if baseline was healthy.

Report results in the sprint report-back. See [`qa-checklist.md`](qa-checklist.md).

---

## 8. Framework candidate rule (implementation)

Signals from client forks or maintenance reports do **not** authorize Core edits in AtlasFront main during fork maintenance sprints.

Before implementing a captured candidate: [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) → backlog row → [`sprint-decision-checklist.md`](sprint-decision-checklist.md) green-light → separate **framework** sprint scope.

---

*Implementation rules version: Sprint 096 — client workflow index pointer.*
