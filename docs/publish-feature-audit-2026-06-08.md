# Publish Feature — Comprehensive Audit Report (2026-06-08)

**Audience:** Engineers picking up the AtlasFront publish workstream.
**Scope:** The full publish vertical built across Sprints 175–180, plus the two
back-to-back audits run after Sprint 180 (pre-fix and post-fix).
**Status at time of writing:** Publish **API exists and validates + writes
snapshots**. Nothing public-facing consumes snapshots yet (no publish button, no
preview route, no public site routes). All quality gates green.

---

## 1. Executive Summary

The publish feature has reached a clean, internally-consistent **backend
milestone**: a site owner (authenticated) can `POST` to a publish endpoint, the
server strictly validates the *saved* draft state, and on success it writes an
immutable `PublishedSnapshot` row and flips `Site.status` to `PUBLISHED` inside a
single transaction. There is **no public consumption path yet** — this is by
design.

Two audits were performed in sequence:

- **Audit #1 (pre-fix):** Confirmed the Sprint 180 API matched its plan and all
  gates passed, but surfaced 6 findings (2 real code issues, 4 housekeeping/risk
  notes).
- **Audit #2 (post-fix):** Verified the applied fixes, re-ran all gates, and
  confirmed no new conflicts/gaps were introduced. 2 items remain open by
  explicit decision (tests, Windows EPERM) — neither is a defect.

**Bottom line:** Safe to build on. The next sprint can begin the *consumption*
side (owner preview or public rendering) without reworking the backend.

---

## 2. Current State Snapshot

### 2.1 What is built (Sprints 175–180)

| Sprint | Type | Deliverable |
| ------ | ---- | ----------- |
| 175 | Plan (docs) | Publish architecture: save-vs-publish boundary; decision to store a site-level `PublishedSnapshot`. |
| 176 | Scaffold | `PublishedSnapshot` Prisma model + migration; `SiteStatus.PUBLISHED`; typed JSON payload/accessor helpers. |
| 177 | Plan (docs) | Validation architecture: blocker/warning split, input shape, rule catalog. |
| 178 | Scaffold | Pure validation module `validatePublishReadiness()` (no Prisma/auth). |
| 179 | Plan (docs) | Publish API architecture: auth, load, validate, transaction, responses, re-publish. |
| 180 | Scaffold | `POST /api/sites/[siteId]/publish` route implementing the plan. |
| — | Fix pass | Post-180 audit fixes (this document covers them in §6). |

### 2.2 Recent commit history (newest first)

```
249eec4 docs(platform): fix Sprint 180 report commit note
b5d0c2e feat(platform): scaffold publish api          <- Sprint 180
c00cf48 docs(platform): plan publish api architecture <- Sprint 179
951c3c9 feat(platform): scaffold publish validation   <- Sprint 178
ea54a86 docs(platform): plan publish validation architecture <- Sprint 177
0972654 feat(platform): scaffold published snapshot data model <- Sprint 176
8edc147 docs(platform): plan publish architecture     <- Sprint 175
```

> The post-180 fix pass (§6) was committed in Sprint 180A as `7015e0e`.
> Sprint 181 review verdict: **healthy enough to build on** — see
> [`publish-api-review-report.md`](publish-api-review-report.md).

---

## 3. Architecture Overview

### 3.1 Save vs. Publish boundary

- **Save draft** (`PUT /api/sites/[siteId]/pages/[pageId]/draft`): private,
  owner-editable working copy. Lenient validation; content issues surface as
  warnings only. Writes `PageDraft.pageSchema`.
- **Publish** (`POST /api/sites/[siteId]/publish`): intentional owner action.
  **Strict** server-side validation of the *saved DB state*. On pass, writes an
  immutable `PublishedSnapshot` and sets `Site.status = PUBLISHED`.

The validation layer reads only what is already persisted — publishing never
trusts request-body content.

### 3.2 Data model (`prisma/schema.prisma`)

```prisma
enum SiteStatus { DRAFT  PUBLISHED  ARCHIVED }

model PublishedSnapshot {
  id                   String    @id @default(cuid())
  siteId               String
  siteSchema           Json
  pageSchemas          Json
  publishedAt          DateTime  @default(now())
  publishedByUserId    String
  sourceDraftUpdatedAt DateTime?
  createdAt            DateTime  @default(now())
  updatedAt            DateTime  @updatedAt

  site        Site @relation(fields: [siteId], references: [id], onDelete: Cascade)
  publishedBy User @relation("PublishedSnapshotBy", fields: [publishedByUserId], references: [id], onDelete: Restrict)

  @@index([siteId, publishedAt])
  @@index([publishedByUserId])
}
```

- **Append-only:** each publish creates a new row; re-publish never overwrites.
- `siteSchema` + `pageSchemas` are stored as JSON; `pageSchemas` is a
  `Record<pageId, PageSchema>` map (O(1) lookup).
- `onDelete: Cascade` from `Site`; `onDelete: Restrict` from `User` (cannot delete
  a user who has published).
- Migration: `prisma/migrations/20260608150729_add_published_snapshot/`.

### 3.3 Snapshot payload helpers (`src/platform/publishing/`)

Pure, side-effect-free typed layer over the JSON columns:

| File | Responsibility |
| ---- | -------------- |
| `published-snapshot-payload.ts` | `PublishedSnapshotPayload` type; `createPublishedSnapshotPayload`, `createPublishedPageSchemaMap`, `getPublishedPageById`, `getPublishedHomePage`, `getPublishedNavigationPages`. |
| `published-snapshot-json.ts` | Parse/guard JSON columns back into typed payloads: `parsePublishedPageSchemasJson`, `parsePublishedSnapshotPayloadJson`, `listPublishedPagesInSiteOrder`. |
| `index.ts` | Barrel re-exporting the above + the validation module. |

### 3.4 Validation module (`src/platform/publishing/validation/`)

**Pure functions. No Prisma. No auth/session imports.** Inputs are
caller-supplied raw JSON; outputs are a list of issues + (when publishable) the
snapshot payload.

| File | Responsibility |
| ---- | -------------- |
| `publish-validation-input.ts` | `PublishValidationInput`, `PublishValidationPageDraftInput`. |
| `publish-validation-types.ts` | `PublishValidationIssue`, `PublishValidationResult` (`{ canPublish, issues, payload? }`), `hasPublishBlockers`, `pushPublishIssue`. |
| `validate-publish-site.ts` | Site-level checks; parses `siteSchema`; returns parsed context or `null`. |
| `validate-publish-pages.ts` | Per-draft checks; parses each `pageSchema`; delegates to sections + layout; returns `ValidatedPageDraft[]`. |
| `validate-publish-sections.ts` | Section-level checks via `getRenderModule` + `parse*SectionProps`. |
| `validate-publish-layout.ts` | Maps `getPageLayoutFullAudit` results into publish issues (explicit-layout pages only). |
| `validate-publish-snapshot-readiness.ts` | Final payload-resolvability checks + orphan-draft warning. |
| `validate-publish-readiness.ts` | **Orchestrator.** Runs all sub-validators; if no blockers, builds the snapshot `payload` from `siteSchema.pages` and returns it. |

**Control flow:**

```
validatePublishReadiness(input)
  └─ validatePublishSiteLevel        → parsed siteSchema, or bail (null) on hard failure
  └─ validatePublishPageDrafts       → ValidatedPageDraft[]  (+ sections + layout per page)
  └─ validatePublishSnapshotReadiness→ home/nav resolvability, key integrity, orphan warning
  └─ if hasPublishBlockers → { canPublish:false, issues }
  └─ else build payload from siteSchema.pages → { canPublish:true, issues, payload }
```

### 3.5 API route (`src/app/api/sites/[siteId]/publish/route.ts`)

`POST` only; request body ignored. Flow:

1. `auth()` → 401 `unauthenticated` if no session user.
2. Load owned `Site` (`findFirst` by id + `ownerUserId`) → 404 `not_found` if absent.
3. Load all `PageDraft` rows for the site.
4. `validatePublishReadiness({...})`.
5. `!canPublish || !payload` → **422** `validation_failed` with `issues`.
6. `prisma.$transaction`: create `PublishedSnapshot` + `site.update({ status: PUBLISHED })`.
7. **200** `published` with `{ siteId, snapshotId, publishedAt, publishedByUserId, sourceDraftUpdatedAt, warnings }`.
8. Any transaction error → **500** `server_error` (no partial state).

`sourceDraftUpdatedAt` = max `updatedAt` across loaded drafts (null when none).
The route consumes `validation.payload` directly — **no re-parsing** of schemas.

---

## 4. Validation Rule Catalog (authoritative)

All issue codes are uniform **`snake_case`**. `blocker` prevents publish (422);
`warning` is reported but does not block (returned in the 200 `warnings` array).

### 4.1 Site-level (`validate-publish-site.ts`)

| Code | Severity | Trigger |
| ---- | -------- | ------- |
| `site_archived` | blocker | `siteStatus === "ARCHIVED"`. |
| `invalid_site_schema` | blocker | `parseSiteSchemaJson` returns null (validation bails here). |
| `site_has_no_pages` | blocker | `siteSchema.pages` empty. |
| `missing_home_page_id` | blocker | No resolvable home page id. |
| `home_page_not_in_pages` | blocker | Home page id not present in `pages[]`. |
| `duplicate_page_slug` | blocker | Two pages share a slug. |
| `navigation_unknown_page` | blocker | Nav item references unknown page id. |
| `empty_navigation` | warning | No navigation array. |
| `missing_site_description` | warning | Empty `siteSchema.description`. |
| `missing_site_metadata_description` | warning | Empty `metadata.description`. |
| `no_page_drafts` | blocker | Pages exist but zero drafts. |
| `missing_page_draft` | blocker | A site page id has no draft. |

### 4.2 Page-level (`validate-publish-pages.ts`)

| Code | Severity | Trigger |
| ---- | -------- | ------- |
| `invalid_page_schema` | blocker | `parsePageSchemaJson` null for a draft. |
| `page_schema_id_mismatch` | blocker | `pageSchema.id !== draft.pageId`. |
| `page_has_no_sections` | blocker | Draft has zero sections. |
| `short_page_title` | warning | Title length `1..2`. |
| `home_page_draft_missing` | blocker | Home page draft missing/invalid. |
| `duplicate_page_title` | warning | Title shared across pages. |

### 4.3 Section-level (`validate-publish-sections.ts`)

| Code | Severity | Trigger |
| ---- | -------- | ------- |
| `unknown_section_type` | blocker | No render module for `section.type`. |
| `empty_hero_title` / `empty_page_hero_title` | blocker | Empty required hero title. |
| `empty_hero_description` / `empty_page_hero_description` | blocker | Empty required hero description. |
| `short_section_title` | warning | Hero title length `1..2`. |
| `short_section_description` | warning | Hero description length `1..2`. |
| `missing_hero_eyebrow` / `missing_page_hero_eyebrow` | warning | Optional eyebrow empty. |
| `invalid_section_props` | blocker | `parse*SectionProps` returns null for supported type. |

> Supported section types for prop validation: `hero`, `page-hero`,
> `marketing-cta`, `faq-preview`, `testimonials-preview`. Any other registered
> type passes the props check by default (`sectionPropsParseable` returns false →
> note: see §10 risk on prop coverage).

### 4.4 Layout (`validate-publish-layout.ts`) — explicit-layout pages only

| Code | Severity | Trigger |
| ---- | -------- | ------- |
| `layout_missing_section` | blocker | Layout references a non-existent section. |
| `layout_duplicate_section` | blocker | Section referenced more than once. |
| `layout_unreferenced_section` | warning | Section exists but not placed in layout. |
| `layout_placement_invalid` | blocker | Placement audit issue. |
| `layout_responsive_warning` | warning | Responsive audit warning. |

### 4.5 Snapshot readiness (`validate-publish-snapshot-readiness.ts`)

| Code | Severity | Trigger |
| ---- | -------- | ------- |
| `duplicate_page_id` | blocker | Same validated page id twice. |
| `orphan_page_draft` | warning | Validated draft not referenced by `siteSchema.pages` (excluded from snapshot). **Added in fix pass.** |
| `snapshot_page_missing` | blocker | A site page has no validated draft. |
| `snapshot_home_page_missing` | blocker | Home page unresolvable in payload. |
| `snapshot_navigation_page_missing` | blocker | Nav page unresolvable in payload. |
| `snapshot_page_key_mismatch` | blocker | Map key ≠ page schema id. |

---

## 5. Audit #1 — Pre-Fix Findings

Performed immediately after Sprint 180. Gates (lint/typecheck/build) were green
and the route matched the Sprint 179 plan. Findings:

| # | Finding | Severity | Evidence | Type |
| - | ------- | -------- | -------- | ---- |
| F1 | **Double-parse.** Route called `validatePublishReadiness` (which parses site + every draft), then re-parsed `siteSchema` and each draft again to build the payload. | Medium (perf / DRY) | `route.ts` parse loop after validation. | Real code issue |
| F2 | **Orphan drafts in snapshot.** Route built the payload from *all* `PageDraft` rows, so a draft whose `pageId` is not in `siteSchema.pages` would be bundled into the public snapshot. | Medium (correctness) | `createPublishedSnapshotPayload(siteSchema, pages)` fed every draft. | Real code issue |
| F3 | **No automated tests** for the pure validation module. | Medium (risk) | No test runner in repo; `package.json` has no test script. | Strategic gap |
| F4 | **`.cursor/` not git-ignored** — recurring untracked noise; risk of accidental `git add .`. | Low (housekeeping) | `git status` showed `.cursor/`. | Housekeeping |
| F5 | **Issue-code naming** suspected snake_case vs UPPER_SNAKE drift between docs and code. | Low (consistency) | Doc wording vs code. | Doc/consistency |
| F6 | **`pnpm prisma generate` EPERM** on Windows (file rename lock). | Low (environmental) | Recurring on generate; gates unaffected. | Environmental |

---

## 6. Fixes Applied (between audits)

| Finding | Fix | Files touched |
| ------- | --- | ------------- |
| F1 + F2 (fixed together) | `validatePublishReadiness` now returns `result.payload` — built **once**, inside validation, **from `siteSchema.pages` only** so orphan drafts are excluded. The route consumes `validation.payload` and no longer re-parses. | `validate-publish-readiness.ts`, `publish-validation-types.ts` (added `payload?`), `route.ts` (removed parse loop + unused imports). |
| F2 (transparency) | Added `orphan_page_draft` **warning** so owners learn a draft won't be published. | `validate-publish-snapshot-readiness.ts`. |
| (cleanup discovered during fix) | Removed `createPublishValidationResult` — it was unused and could construct `canPublish:true` without a `payload` (future trap). | `publish-validation-types.ts`, both `index.ts` barrels, scaffold report. |
| F4 | Added `.cursor/` to `.gitignore`. | `.gitignore`. |
| F5 | Audited all 30+ codes — already uniform `snake_case`; no UPPER_SNAKE in code or docs. Fixed one stale doc reference to the removed helper. | `publish-validation-scaffold-report.md`. |
| F3, F6 | **Deferred by explicit decision** (see §8). | — |
| Doc drift | Updated `publish-api-scaffold-report.md` to describe payload-from-validation + orphan handling. | `publish-api-scaffold-report.md`. |

**Key contract change (additive, backward-compatible):**
`PublishValidationResult` gained an optional `payload?: PublishedSnapshotPayload`,
populated only when `canPublish === true`.

---

## 7. Audit #2 — Post-Fix Verification

| Check | Result |
| ----- | ------ |
| `pnpm lint` (`eslint .`) | Pass |
| `pnpm typecheck` (`tsc --noEmit`) | Pass |
| `pnpm build` (`next build`) | Pass — 32/32 static pages, route table unchanged |
| Dangling refs to removed `createPublishValidationResult` | None (repo-wide grep clean) |
| `.cursor/` in `git status` | Gone (ignore effective) |
| New circular imports | None — the new type import in `publish-validation-types.ts` is type-only (erased at runtime) |
| Route table leakage (public/preview routes) | None — only `/api/sites/[siteId]/publish` added; no `/sites/*` public route |
| Orphan handling | Verified: payload built strictly from `siteSchema.pages`; orphan emits warning, never blocks, never enters snapshot |

**No new conflicts, gaps, or regressions introduced.** Two items remain open by
decision, both non-defects (§8).

---

## 8. Open Items (deferred by decision, not defects)

| Item | Why deferred | Recommendation |
| ---- | ------------ | -------------- |
| ~~**No unit tests for validation**~~ | Addressed Sprint 182 — Vitest + 11 tests ([`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md)). | Route HTTP contract tests still deferred. |
| **`pnpm prisma generate` EPERM (Windows)** | Environmental file-lock during the client rename. Does **not** affect lint/typecheck/build because the committed generated client is current. | Document as a known dev-env caveat; consider closing editors/processes holding the client, or running generate in CI/Linux. Not a code defect. |

---

## 9. Working-Tree State

Sprint 180A committed the fix pass (`7015e0e`). Sprint 181 completed publish API
review (docs-only). No outstanding publish-backend fix pass in the working tree.

---

## 10. Risks & Future Conflicts to Watch

1. **Section prop coverage is allowlist-based.** `sectionPropsParseable` only
   validates 5 known types and returns `false` (→ `invalid_section_props`
   blocker) for any other type that *does* have a render module but no parser
   case. Today the registry and this switch are aligned, but **adding a new
   renderable section type without adding a parser case here will block publish**.
   Keep this switch in sync with the render registry. Consider deriving prop
   validation from the registry to remove the manual switch.
2. **`SiteStatus` is one-directional in code.** Publish sets `PUBLISHED`; nothing
   currently moves a site back to `DRAFT`/`ARCHIVED` or re-validates on
   re-publish state transitions. Define the unpublish/archive flow before UI.
3. **Snapshot growth.** Append-only snapshots have no retention/pruning. Fine for
   now; revisit before heavy re-publish usage (index is `(siteId, publishedAt)`).
4. **No consumer yet.** `parsePublishedSnapshotPayloadJson` / `listPublishedPagesInSiteOrder`
   exist but are unused until a preview/public renderer is built — verify they
   match real rendering needs when that sprint lands.
5. **`homePageId` precedence.** Validation prefers `input.homePageId` (Site
   column) over `siteSchema.homePageId`. Ensure the publish caller always passes
   the authoritative Site value (the route does).

---

## 11. Recommended Next Steps

In rough priority order:

1. ~~**Commit the fix pass** (§9).~~ Done (Sprint 180A).
2. ~~**Publish API review** (Sprint 181).~~ Done — healthy enough to build on.
3. ~~**Publish Validation Test Harness sprint** (Sprint 182).~~ Done — Vitest +
   11 unit tests; see [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md).
4. ~~**Owner preview planning** (Sprint 183).~~ Done — [`owner-published-preview-planning.md`](owner-published-preview-planning.md).
5. ~~**Owner preview scaffold** (Sprint 184).~~ Done — [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md).
6. ~~**Owner preview review** (Sprint 185).~~ Done — [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md); healthy enough to build on.
7. ~~**Publish UI planning** (Sprint 186).~~ Done — [`publish-ui-planning.md`](publish-ui-planning.md).
8. ~~**Publish UI scaffold** (Sprint 187).~~ Done — [`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md).
9. ~~**Publish UI review** (Sprint 188).~~ Done — [`publish-ui-review-report.md`](publish-ui-review-report.md).
10. ~~**Public route model planning** (Sprint 189).~~ Done — [`public-route-model-planning.md`](public-route-model-planning.md).
11. ~~**Site slug data model scaffold** (Sprint 190).~~ Done — [`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md).
12. **Public route scaffold** (Sprints 191–193) — planning → implementation → review.
13. **Consumption side (later)** — custom domains, sitemap, SEO automation.
11. **Unpublish / re-publish state model** (§10.2) before any "your site is live"
   UI copy.
   ("published snapshot created", not "site is live", until public routes exist).

---

## 12. Appendix — File Inventory

**Source (`src/platform/publishing/`):**
```
index.ts
published-snapshot-payload.ts
published-snapshot-json.ts
validation/index.ts
validation/publish-validation-input.ts
validation/publish-validation-types.ts
validation/validate-publish-site.ts
validation/validate-publish-pages.ts
validation/validate-publish-sections.ts
validation/validate-publish-layout.ts
validation/validate-publish-snapshot-readiness.ts
validation/validate-publish-readiness.ts
```

**API route:** `src/app/api/sites/[siteId]/publish/route.ts`

**Schema/migration:** `prisma/schema.prisma`,
`prisma/migrations/20260608150729_add_published_snapshot/`

**Related planning/report docs:**
`publish-architecture-planning.md`,
`publish-validation-architecture-planning.md`,
`publish-api-architecture-planning.md`,
`published-snapshot-data-model-scaffold-report.md`,
`publish-validation-scaffold-report.md`,
`publish-api-scaffold-report.md` (+ matching `-report.md` planning evidence files).
