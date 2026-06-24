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
| **Email/password auth** | Verification link, password setup, profile gate, forgot/reset — see [`account-creation-flow.md`](account-creation-flow.md) |
| **Naming** | Atlas = umbrella · AtlasFront = framework · **Daymark** = this product (placeholder name) |

---

## Current status

**Phase 1 self-service (shipped):** get-started wizard, six archetypes with branch questions, optional image URLs, weekly hours (local business), redo setup, site manager (duplicate/delete), **site folders**, save draft, publish snapshot, owner preview, and site preview at `/sites/[siteSlug]`. See solution docs under [`docs/solutions/`](solutions/).

**Sprint A — completion loop reality audit (done).** Source review + editability matrix: [`completion-loop-reality-audit.md`](completion-loop-reality-audit.md).

**Release tracking:** current release **`0.14.0-alpha.0`** (template browsing journey QA; requires AtlasFront **`atlasfront-v0.12.0-alpha.0`** / `a154730`). Versioning is documented; see [`../CHANGELOG.md`](../CHANGELOG.md), [`versioning-for-humans.md`](versioning-for-humans.md), [`versioning-policy.md`](versioning-policy.md), [`releases/daymark-release-ledger.md`](releases/daymark-release-ledger.md), and [`dependency-compatibility.md`](dependency-compatibility.md). **Cut a release with every capability PR:** [`workflows/release-cut-checklist.md`](workflows/release-cut-checklist.md).

**Historical Daymark sprints (done):** Sprints 1–10 — bootstrap, product homepage, public tenant routes, customer journey QA/repairs, tenant layout isolation, preview/export model reframe. Evidence in `docs/sprint-*` reports.

**Product rule (Sprint 9+):** Daymark does not host customers’ finished websites. Customers will receive an **export package** for their chosen host. `/sites/[siteSlug]` is a **preview route**, not the live customer URL.

**Publish chain (current code):** wizard → generated draft → edit (hero, page-hero, marketing-cta today) → save draft → publish snapshot → `PublishedSnapshot` → private owner preview → **site preview** at `/sites/[siteSlug]`.

**Editor gap (known):** `marketing-cta` is now editable (`0.9.0-alpha.0`). The wizard also generates `faq-preview` and optionally `testimonials-preview`; those remain read-only panel models until later Move 2 slices.

**Next recommended:** **Move 2 — Editable generated sections** continues with `faq-preview`, then `testimonials-preview` (`marketing-cta` done). See [`near-term-completion-loop-plan.md`](near-term-completion-loop-plan.md) and [`completion-loop-reality-audit.md`](completion-loop-reality-audit.md).

> Legacy docs referencing AtlasFront platform **Sprint 110–190** or pivot-draft **191–196** are background only — not Daymark sprint numbers.

---

## Workspace features (`/app`)

| Feature | Route / entry | Notes |
| ------- | ------------- | ----- |
| Site list | `/app` | Status badges; folder filter chips when folders or uncategorized sites exist |
| Create site (wizard) | `/app/sites/new` | Adaptive get-started flow; optional `?template=` from `/templates` |
| Redo setup | `/app/sites/[siteId]/setup` | Same wizard in reapply mode; replaces homepage draft only |
| Manage sites | `/app` → **Manage sites** | Duplicate, delete, folders, move site to folder |
| Editor | `/app/sites/[siteId]/editor` | Save draft, publish, preview controls, setup checklist when `?onboarded=1` |
| Owner preview | `/app/sites/[siteId]/published-preview` | Latest published snapshot (owner-only) |

---

## Routes

| Path | Notes |
| ---- | ----- |
| `/` | Daymark product marketing homepage |
| `/templates` | Public starting-point picker — links into wizard with `?template=` |
| `/sign-in` | Returning users — Google + email/password sign-in |
| `/create-account` | New users — Google + email account creation |
| `/create-account/check-email` | After requesting email verification |
| `/create-account/create-password` | Verified new users create a password |
| `/create-account/profile` | New email users complete profile before `/app` |
| `/sign-in/password` | Password sign-in for existing email accounts |
| `/sign-in/check-email` | Legacy alias → `/create-account/check-email` |
| `/sign-in/create-password` | Legacy alias for password setup |
| `/sign-in/profile` | Legacy alias for profile setup |
| `/forgot-password` | Request password reset (generic response) |
| `/reset-password` | Set a new password from reset link |
| `/api/auth/email/verify-signup` | Consumes signup verification email link |
| `/app` | Signed-in workspace — site list, folder filters, **Manage sites** |
| `/app/sites/new` | **Get-started wizard** — creates Site + PageDraft from answers; `?template=` preserves a chosen starting point |
| `/app/sites/[siteId]/setup` | **Redo setup** — reapply wizard to existing site (homepage draft only) |
| `/app/sites/[siteId]/editor` | Persisted editor — hero/page-hero/marketing-cta editable; Save draft; Publish snapshot |
| `/app/sites/[siteId]/published-preview` | Private owner preview of latest snapshot |
| `/api/sites/[siteId]/publish` | Owner-only publish API (writes `PublishedSnapshot`) |
| `/api/sites/[siteId]/pages/[pageId]/draft` | Draft save API |
| `/api/auth/[...nextauth]` | Auth.js handler |
| `/platform/editor`, `/platform/schema-demo` | Local dev scaffolds (no auth/persistence) |
| `/sites/[siteSlug]` | **Site preview** (in Daymark) — latest published snapshot; not final hosted URL |
| `/sites/[siteSlug]/[pageSlug]` | Site preview page by slug — tenant chrome only |
| `/about`, `/services`, `/recipes/*`, etc. | Legacy AtlasFront marketing/reference routes |

---

## Start here by task

### Working on onboarding / wizard
- `src/platform/onboarding/` — types, draft generation, validation, wizard UI
- [`solutions/onboarding-wizard.md`](solutions/onboarding-wizard.md), [`solutions/redo-setup-wizard.md`](solutions/redo-setup-wizard.md)
- [`completion-loop-reality-audit.md`](completion-loop-reality-audit.md) — editability matrix (Sprint A)

### Working on site manager / folders
- [`solutions/site-manager.md`](solutions/site-manager.md)
- `src/components/app/site-manager-modal.tsx`, `src/platform/sites/*-site-folder.ts`

### Working on the editor / publishing
- `src/platform/editor/` — editor shell, draft workspace, publish control
- `src/platform/publishing/` — snapshot payload, validation, owner preview resolver
- `src/platform/schema/` — Site/Page schema + layout
- [`near-term-completion-loop-plan.md`](near-term-completion-loop-plan.md) — next three moves after the wizard: audit, editable generated sections, export handoff
- [`publish-architecture-planning.md`](publish-architecture-planning.md), [`publish-ui-planning.md`](publish-ui-planning.md)

### Working on product surface / marketing
- [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) — Track A+B strategy (Sprint 2)
- [`solutions/marketing-header-nav-reference.md`](solutions/marketing-header-nav-reference.md) — marketing header/nav + logo baseline reference (`0.13.1` / AtlasFront `0.11.1`)
- Product homepage: `src/app/(daymark)/page.tsx`, `src/content/pages/product-home.content.ts` — AtlasFront product-marketing sections + `daymarkProductMarketing` preset
- Templates starting points: `src/app/(daymark)/templates/page.tsx`, `src/content/pages/templates.content.ts` — [`templates-page-implementation-handoff.md`](templates-page-implementation-handoff.md)
- **Future (not started):** [`future-motion-media-system.md`](future-motion-media-system.md) — optional customer-site motion media capability note
- AtlasFront reference: [`../AtlasFront/docs/product-marketing-visual-system.md`](../AtlasFront/docs/product-marketing-visual-system.md) (linked `@atlasfront/core`)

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

### Working with Open Design (visual design intake)
- [`workflows/open-design-integration.md`](workflows/open-design-integration.md) — roles, design-intake vs runtime, Daymark/AtlasFront ownership
- [`../design-handoffs/README.md`](../design-handoffs/README.md) — the design-intake area (proposals/prototypes, not runtime changes)

### Cutting a release / versioning
- [`workflows/release-cut-checklist.md`](workflows/release-cut-checklist.md) — **required on capability PR merge**
- [`versioning-policy.md`](versioning-policy.md) — scheme, buckets vs tags
- [`../CHANGELOG.md`](../CHANGELOG.md) — `[Unreleased]` during work; cut before merge
- [`releases/daymark-release-ledger.md`](releases/daymark-release-ledger.md) and [`releases/daymark-commit-inventory.md`](releases/daymark-commit-inventory.md)
- [`dependency-compatibility.md`](dependency-compatibility.md) — update when AtlasFront consumption changes
- Cross-repo handoff: [`version-patch-system-implementation-handoff.md`](version-patch-system-implementation-handoff.md)

---

## Verify

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

> Background docs from the AtlasFront platform era (Sprints 110–190) are retained in this `docs/` folder as reference. Daymark's own sprint history starts at Sprint 1. **Report format:** [`daymark-sprint-report-template.md`](daymark-sprint-report-template.md).
