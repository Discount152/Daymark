# AtlasFront Sprint 189 Report — Public Route Model Planning

## 1. Preflight

- **Starting commit:** `07d7c3b` — `docs(platform): fix Sprint 188 report commit note`
- **Branch:** `main`
- **Working tree before changes:** Clean; `.cursor/` ignored
- **Pull status:** Already up to date with `origin/main`
- **Sprint 188 report inspected:** [`publish-ui-review-report.md`](publish-ui-review-report.md)
- **Publish UI docs inspected:** [`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md), [`publish-ui-planning.md`](publish-ui-planning.md), [`publish-ui-planning-report.md`](publish-ui-planning-report.md)
- **Owner preview docs inspected:** [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md), [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md), [`owner-published-preview-planning.md`](owner-published-preview-planning.md)
- **Publish backend docs inspected:** [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-06-08.md), [`publish-api-review-report.md`](publish-api-review-report.md), [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md), [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md)
- **Source inspected (no changes):** `prisma/schema.prisma`, `published-preview/page.tsx`, publish route, `src/platform/publishing/`, `src/platform/rendering/`, `editor-publish-control.tsx`, editor page
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

**Brand context:** Atlas = umbrella; AtlasFront = framework; **Daymark** = placeholder self-service builder name (docs only; no renames).

## 2. Summary Of Planning

- **Docs-only planning sprint** — no public routes, `Site.slug`, migration, route generation, public renderer, or publish UI copy changes.
- **Recommended v1 route shape:** `/sites/[siteSlug]` (home) and `/sites/[siteSlug]/[pageSlug]` (non-home) — Option A over `/p/`, owner-namespaced, or custom-domain-first approaches.
- **`Site.slug`:** Future globally unique kebab-case column; generated at site create; reserved-word policy documented; migration/backfill sequence defined.
- **Public data source:** Latest `PublishedSnapshot` only when `Site.status = PUBLISHED` and payload parses — else **404** for all anonymous failure modes.
- **Page slugs:** `PageSchema.slug` from snapshot; duplicate page slugs already blocked at publish (`duplicate_page_slug`).
- **Rendering:** Reuse `parsePublishedSnapshotPayloadJson` + `SchemaPageRenderer`; new public shell without owner banner; owner preview retained.
- **Publish UI copy:** Unchanged until public routes + slug + public route review pass.
- **Recommended Sprint 190:** **Site Slug Data Model Scaffold**

## 3. Source Files Created

None — docs-only planning sprint.

## 4. Source Files Updated

None — docs-only planning sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/public-route-model-planning.md` | Durable public route architecture blueprint |
| `docs/public-route-model-planning-report.md` | Sprint 189 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-ui-review-report.md` | Sprint 189 forward pointer |
| `docs/publish-ui-planning.md` | Public route planning status |
| `docs/publish-architecture-planning.md` | Sprint 189 complete; Sprint 190 pointer |
| `docs/publish-feature-audit-2026-06-08.md` | Next step after publish UI review |
| `README.md` | Sprint 189 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 189 entries |
| `docs/framework-backlog.md` | Planning done; slug scaffold next |
| `docs/core-boundary.md` | Sprint 189 note |
| `docs/public-usage-matrix.md` | Public route planning row |

## 7. Main Sprint Areas Covered

### 4.1 Public route shape

- Evaluated Options A–D; recommended **Option A** `/sites/[siteSlug]` + `/sites/[siteSlug]/[pageSlug]`.

### 4.2 Site.slug data model

- Planned `String @unique`; global uniqueness v1; kebab-case; reserved words; create-time generation; edit/redirects deferred.

### 4.3 Page public slugs

- Snapshot `PageSchema.slug`; home at site root; publish validation blocks duplicates.

### 4.4 Public route data source

- `PublishedSnapshot` only; never drafts or request JSON.

### 4.5 Latest snapshot selection

- `PUBLISHED` status **and** valid latest snapshot required.

### 4.6 Unpublished / missing state

- Public 404 for all unavailable cases; no information leak.

### 4.7 Public rendering strategy

- Reuse parsers + `SchemaPageRenderer`; new `PublicSiteShell` concept.

### 4.8 Public navigation

- Slug-based hrefs from snapshot navigation; no app routes.

### 4.9 Metadata / SEO boundary

- Use schema metadata with fallbacks; sitemap/SEO automation deferred.

### 4.10 Relationship to publish UI

- Copy transition documented; no UI changes now.

### 4.11 Relationship to owner preview

- Both routes kept; differences tabulated.

### 4.12 Route collision / slug policy

- Reserved slug list + format rules documented.

### 4.13 Migration / backfill strategy

- Sequence: slug scaffold → public route planning → public route scaffold → review.

### 4.14 Failure modes

- Public 404/500 matrix documented.

### 4.15 Deferrals

- Full deferral list in planning doc §17.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No public route implemented | Yes |
| No `Site.slug` in schema | Yes |
| No Prisma migration added | Yes |
| No route generation | Yes |
| No public renderer routes | Yes |
| No publish UI copy changes | Yes |
| No app list public status | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |
| No `src/**` / `prisma/**` / package changes | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 11/11 |
| `pnpm build` | Pass — no `/sites/[siteSlug]` tenant routes |
| `git diff -- src prisma package.json pnpm-lock.yaml` | Empty |
| `Site.slug` in prisma | Absent |
| Forbidden live/public copy in new docs | None — planning only describes future transition |

## 10. Runtime / Docs Check Notes

- **No browser QA required** — docs-only planning sprint.
- **Build route inventory confirmed:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/app/sites/[siteId]/published-preview`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, auth/contact/draft/publish APIs present; **no** tenant public `/sites/[siteSlug]` routes.

## 11. Commit

| Field | Value |
| ----- | ----- |
| **Hash** | `81b421f` — `docs(platform): plan public route model` |
| **Message** | `docs(platform): plan public route model` |
| **Pushed to `origin/main`** | Yes — `81b421f` on `main` |

## 12. Remaining Caveats / Follow-Up

- Signed-in save-then-publish spot-check from Sprint 188 still recommended before public launch copy changes.
- `pnpm prisma generate` Windows EPERM may still occur.
- Public route implementation must wait for `Site.slug` scaffold (Sprint 190).
- Owner preview uses `?page=<pageId>`; public routes will use slug paths — resolver helper `getPublishedPageBySlug` planned but not implemented.

## 13. Recommended Next Sprint

**Sprint 190 — Site Slug Data Model Scaffold** — complete ([`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md)). **Next:** Sprint 191 — Public Route Scaffold Planning.

**Subsequent sequence (unchanged unless findings shift):**

- Sprint 191 — Public Route Scaffold Planning
- Sprint 192 — Public Route Scaffold
- Sprint 193 — Public Route Review
