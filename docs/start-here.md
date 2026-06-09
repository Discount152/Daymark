# Start Here — Daymark

**First document** to read when opening Daymark — for developers and contributors.

Daymark is the **self-service website builder product**. It is built on the **AtlasFront** framework ([repo](https://github.com/Discount152/AtlasFront)). See [`MIGRATION.md`](MIGRATION.md) for how this repo was split out.

---

## Purpose

| Fact | Detail |
| ---- | ------ |
| **Product** | Daymark — sign in → create site → edit drafts → publish snapshot → private owner preview |
| **Framework dependency** | `@atlasfront/core` from local [AtlasFront](https://github.com/Discount152/AtlasFront) (`link:../AtlasFront`) — see [`MIGRATION.md`](MIGRATION.md) |
| **Dev URL** | http://localhost:3001 |
| **Database** | PostgreSQL via Prisma — one DB per deploy |
| **Auth** | Auth.js (Google) + Prisma adapter |
| **Naming** | Atlas = umbrella · AtlasFront = framework · **Daymark** = this product (placeholder name) |

---

## Current status

**Daymark Sprint 1 — repo bootstrap (done).** Product code imported from AtlasFront (commit `61b0e31`); consumes `@atlasfront/core` via local link (see [`MIGRATION.md`](MIGRATION.md)).

**Daymark Sprint 2 — product surface + public route strategy planning (done).** See [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md).

**Daymark Sprint 3 — product website shell (done).** `/` is Daymark product marketing.

**Daymark Sprint 9 — preview and export model reframe (done).** `/sites/*` = in-Daymark site preview, not final hosting. See [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md).

**Daymark Sprint 10 — preview copy and button scaffold (done).** Customer-facing copy reframed; **Preview site** action in editor. See [`sprint-010-preview-copy-and-button-scaffold-report.md`](sprint-010-preview-copy-and-button-scaffold-report.md).

**Daymark Sprint 5 — customer journey QA (done).** Vertical slice reviewed — see [`sprint-005-customer-journey-qa-report.md`](sprint-005-customer-journey-qa-report.md).

**Daymark Sprint 6 — customer journey repair pass (done).** Copy, branding, and public URL discovery aligned with shipped behavior — see [`sprint-006-customer-journey-repair-pass-report.md`](sprint-006-customer-journey-repair-pass-report.md).

**Daymark Sprint 7 — customer journey repair review (done).** Sprint 6 repairs verified — see [`sprint-007-customer-journey-repair-review-report.md`](sprint-007-customer-journey-repair-review-report.md).

**Daymark Sprint 8 — tenant route layout isolation (done).** `/sites/*` no longer inherits Daymark product header/footer — see [`sprint-008-tenant-route-layout-isolation-report.md`](sprint-008-tenant-route-layout-isolation-report.md).

**Daymark Sprint 9 — preview and export model reframe (done).** `/sites/*` is **site preview inside Daymark**, not final hosting; export handoff planned — see [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md).

**Product rule (Sprint 9+):** Daymark does not host customers’ finished websites. Customers receive an **export package** for their chosen host. `/sites/[siteSlug]` is a **preview route**, not the live customer URL.

**Publish chain (current code):** save draft → publish snapshot → `PublishedSnapshot` → private owner preview → **site preview** at `/sites/[siteSlug]` (published snapshot today).

**Next recommended:** **Daymark Sprint 10 — Preview Copy And Button Scaffold**.

> Legacy docs referencing AtlasFront platform **Sprint 110–190** or pivot-draft **191–196** are background only — not Daymark sprint numbers.

---

## Routes

| Path | Notes |
| ---- | ----- |
| `/sign-in` | Google sign-in (Auth.js) |
| `/app` | Signed-in owner site list (protected) |
| `/app/sites/new` | Create site — seeds Site + PageDraft, generates `Site.slug` |
| `/app/sites/[siteId]/editor` | Persisted editor — edit + Save draft + Publish snapshot |
| `/app/sites/[siteId]/published-preview` | Private owner preview of latest snapshot |
| `/api/sites/[siteId]/publish` | Owner-only publish API (writes `PublishedSnapshot`) |
| `/api/sites/[siteId]/pages/[pageId]/draft` | Draft save API |
| `/api/auth/[...nextauth]` | Auth.js handler |
| `/platform/editor`, `/platform/schema-demo` | Local dev scaffolds (no auth/persistence) |
| `/`, marketing routes | **Daymark product homepage** at `/`; legacy framework routes at `/about`, `/services`, etc. |
| `/sites/[siteSlug]` | **Site preview** (in Daymark) — latest published snapshot today; not final hosted customer URL |
| `/sites/[siteSlug]/[pageSlug]` | Site preview page by slug — tenant chrome only (see [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md)) |

---

## Start here by task

### Working on the editor / publishing
- `src/platform/editor/` — editor shell, draft workspace, publish control
- `src/platform/publishing/` — snapshot payload, validation, owner preview resolver
- `src/platform/schema/` — Site/Page schema + layout
- [`publish-architecture-planning.md`](publish-architecture-planning.md), [`publish-ui-planning.md`](publish-ui-planning.md)

### Working on product surface / marketing
- [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) — Track A+B strategy (Sprint 2)
- [`sprint-003-product-website-shell-report.md`](sprint-003-product-website-shell-report.md) — Sprint 3 evidence
- Product homepage: `src/app/(daymark)/page.tsx`, `src/content/pages/product-home.content.ts`

### Working on preview / export model
- [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md) — delivery model, vocabulary, roadmap (Sprint 9)
- [`sprint-009-preview-export-model-reframe-planning-report.md`](sprint-009-preview-export-model-reframe-planning-report.md) — Sprint 9 evidence

### Working on public routes / site preview
- [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md) — delivery model: preview inside Daymark, export for hosting (Sprint 9)
- [`sprint-010-preview-copy-and-button-scaffold-report.md`](sprint-010-preview-copy-and-button-scaffold-report.md) — Sprint 10 copy + Preview site button
- [`public-route-model-planning.md`](public-route-model-planning.md) — `/sites/[siteSlug]` blueprint (historical “public route” naming)
- [`sprint-004-public-route-scaffold-report.md`](sprint-004-public-route-scaffold-report.md) — Sprint 4 evidence
- `src/app/sites/[siteSlug]/`, `src/platform/publishing/resolve-public-published-route.ts`

### Working on auth / data
- `auth.ts`, `src/lib/prisma.ts`, `prisma/schema.prisma`
- [`google-auth-provider-setup.md`](google-auth-provider-setup.md)

---

## Verify

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

> Background docs from the AtlasFront platform era (Sprints 110–190) are retained in this `docs/` folder as reference. Daymark's own sprint history starts at Sprint 1. **Report format:** [`daymark-sprint-report-template.md`](daymark-sprint-report-template.md).
