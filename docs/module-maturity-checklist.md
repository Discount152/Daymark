# Module maturity checklist

Reusable checklist for auditing AtlasFront **feature modules** at each maturity level.

Related: [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md), [`feature-module-contract.md`](feature-module-contract.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`framework-backlog.md`](framework-backlog.md), [`module-governance.md`](module-governance.md).

Use when adding a new module or before promoting a module to the next level. Also requires [`module-governance.md`](module-governance.md) §6 (advancement rule).

---

## How to use

1. Identify the module under `src/features/<name>/`.
2. Walk levels **0 → 4**; check only what applies today.
3. Record gaps in [`framework-backlog.md`](framework-backlog.md).
4. Do **not** force advancement without reuse justification.

---

## Level 0 — Content only

Records exist; route renders UI inline; no feature folder required yet.

- [ ] Content file exists under `src/content/` with clear shape
- [ ] Content shape is understandable (fields documented or self-evident)
- [ ] Content is **not duplicated** in routes, helpers, or other content files
- [ ] Client replacement path documented ([`customization-map.md`](customization-map.md))
- [ ] Route uses content directly (acceptable at this level)

**Exit criteria to Level 1:** Module needs typed contract + getter used by more than one route or sitemap/metadata.

---

## Level 1 — Content + types/helpers

- [ ] Feature types exist in `src/features/<name>/types/`
- [ ] Data helper(s) exist in `src/features/<name>/data/`
- [ ] Helpers read from `src/content/` only (no duplicated authored arrays)
- [ ] Routes use helpers for **records** (page framing may still import content)
- [ ] Helper names follow `get*` convention (`getServices`, `getFaqs`, …)
- [ ] No cross-feature imports in helpers
- [ ] Types do not import content unless explicitly documented (prefer standalone interfaces)

**Current examples:** gallery (Level 2 — `GalleryCard` / `GalleryGrid`, Sprint 016).

**Exit criteria to Level 2:** Same UI pattern reused in 2+ places OR complex UI worth isolating (e.g. contact form).

---

## Level 2 — Reusable feature components

- [ ] Feature components live in `src/features/<name>/components/` only when reused or clearly valuable
- [ ] Components accept **generic props** (labels, items, callbacks)—no `@/content/` imports
- [ ] Components use Core primitives (`Button`, `Card`, `Label`, …) where appropriate
- [ ] Components avoid unrelated feature module dependencies
- [ ] Client Component (`"use client"`) only when browser APIs or local state required
- [ ] Empty/error states considered for interactive components

**Current example:** contact (`ContactForm`).

**Exit criteria to Level 3:** Getter contracts stable; team agrees CMS/API swap is plausible.

---

## Level 3 — Adapter-ready

- [ ] Routes depend on **helper return types**, not raw content imports, for records
- [ ] Helper internals could swap from static content to CMS/API without route rewrites
- [ ] Types are stable enough for adapter work (fields intentional, optional fields documented)
- [ ] Empty list / missing slug behavior defined (e.g. `notFound()`, empty grid)
- [ ] Content ownership documented ([`feature-module-contract.md`](feature-module-contract.md))
- [ ] Page-level copy remains in `src/content/pages/` or feature content files—not in module components

**Current examples:** services, faq, testimonials, team (data layer).

**Exit criteria to Level 4:** Multiple client projects need shared package; API frozen; tests/docs exist.

---

## Level 4 — Package/module candidate

- [ ] Public API is stable (types, helpers, exported components)
- [ ] Module has documentation (contract + audit entry)
- [ ] Module has reusable components and/or helpers with limited coupling
- [ ] No imports from starter-only content types in module code
- [ ] **Multiple client projects** (or clear near-term need) depend on the module
- [ ] Versioning / extraction benefit is clear ([`package-extraction-notes.md`](package-extraction-notes.md))
- [ ] Extraction would not drag entire starter site along

**Current status:** **No module at Level 4** (Sprint 015 audit).

---

## Warning

> **Do not force modules up the maturity ladder before real reuse justifies it.**

Level 1 + route-owned UI is valid for FAQ, testimonials, and team until a second consumer appears.

Level 3 data layers without Level 2 components is **intentional** for most modules today.

---

## Quick reference — current modules (Sprint 015)

| Module | Level |
| ------ | ----- |
| services | 3 |
| gallery | 2 |
| faq | 3 |
| testimonials | 3 |
| team | 3 |
| contact | 2 |

See [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) for gaps and next steps.

---

*Checklist version: Sprint 016.*
