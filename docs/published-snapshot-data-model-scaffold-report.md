# AtlasFront Sprint 176 Report — PublishedSnapshot Data Model Scaffold

## 1. Preflight

- **Starting commit:** `7fed5c7` — `docs(platform): note Sprint 175 follow-up commit in report`
- **Working tree before changes:** `.cursor/` untracked (intentionally not committed); otherwise clean
- **Pull status:** Already up to date with `origin/main`
- **Sprint 175 planning inspected:** [`publish-architecture-planning.md`](publish-architecture-planning.md), [`publish-architecture-planning-report.md`](publish-architecture-planning-report.md)
- **Sprint 175 recommendation confirmed:** Sprint 176 — PublishedSnapshot Data Model Scaffold
- **Publish-adjacent planning inspected:** [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md)
- **Source inspected:** `prisma/schema.prisma`, `prisma/migrations/`, `src/app/app/sites/new/page.tsx`, `src/app/app/sites/[siteId]/editor/page.tsx`, `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`, `src/platform/schema/`, `src/platform/schema/defaults/`, `src/platform/rendering/`, `src/platform/editor/`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Implementation

- Added **`PublishedSnapshot`** Prisma model with `siteSchema` + `pageSchemas` JSON columns, `publishedAt`, `publishedByUserId`, optional `sourceDraftUpdatedAt`.
- Added **`SiteStatus.PUBLISHED`** enum value — no automatic status transitions; onboarding still creates `DRAFT` sites.
- Created migration **`20260608150729_add_published_snapshot`** and applied to local Postgres.
- Added pure typed helpers under **`src/platform/publishing/`** — payload types, page map builders, JSON parsers; no Prisma queries, no snapshot writes.
- **`pageSchemas` v1 shape:** `Record<string, PageSchema>` keyed by page id.
- **`publishedBy` User relation** added with `onDelete: Restrict` (matches `Site.owner` pattern).
- **No publish API, button, routes, validation module, or fake published records.**

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `prisma/migrations/20260608150729_add_published_snapshot/migration.sql` | Adds `PublishedSnapshot` table and `PUBLISHED` enum value |
| `src/platform/publishing/published-snapshot-payload.ts` | Typed payload + pure lookup helpers |
| `src/platform/publishing/published-snapshot-json.ts` | JSON parsers for snapshot columns |
| `src/platform/publishing/index.ts` | Barrel exports |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `prisma/schema.prisma` | `PublishedSnapshot` model, `SiteStatus.PUBLISHED`, Site/User relations |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/published-snapshot-data-model-scaffold-report.md` | Sprint 176 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-architecture-planning.md` | Sprint 176 scaffold status; prerequisites checklist |
| `docs/site-page-draft-data-model-planning.md` | §4 PublishedSnapshot boundary updated |
| `README.md` | Sprint 176 complete; Sprint 177 pointer |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 176 entry |
| `docs/framework-backlog.md` | Scaffold done; validation planning next |
| `docs/core-boundary.md` | Sprint 176 note |
| `docs/public-usage-matrix.md` | PublishedSnapshot scaffold + helper rows |

## 7. Main Sprint Areas Covered

### Prisma PublishedSnapshot model

- Fields: `id`, `siteId`, `siteSchema`, `pageSchemas`, `publishedAt`, `publishedByUserId`, `sourceDraftUpdatedAt`, `createdAt`, `updatedAt`.
- Relations: `Site` (Cascade on delete), `User` via `PublishedSnapshotBy` (Restrict on delete).
- Indexes: `[siteId, publishedAt]`, `[publishedByUserId]`.

### SiteStatus.PUBLISHED

- Enum extended; no onboarding or status-transition logic added.

### Migration

- `pnpm prisma migrate dev --name add_published_snapshot` — applied successfully.

### Typed helper / accessor layer

- `PublishedSnapshotPayload`, `PublishedPageSchemaMap`.
- `createPublishedPageSchemaMap`, `createPublishedSnapshotPayload`, `getPublishedPageById`, `getPublishedHomePage`, `getPublishedNavigationPages`.
- `parsePublishedPageSchemasJson`, `parsePublishedSnapshotPayloadJson`, `listPublishedPagesInSiteOrder`.

### JSON shape decision

- **`pageSchemas`:** `Record<string, PageSchema>` — documented in helpers and planning docs.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish API | Yes |
| No publish button / UI | Yes |
| No owner preview route | Yes |
| No public `/sites` route | Yes |
| No `Site.slug` added | Yes |
| No publish validation module | Yes |
| No fake seed / manual published records | Yes |
| No route generation | Yes |
| Contact 501 preserved | Yes (no contact changes) |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

**Source checks:**

- Build routes — no publish API or public site routes
- `rg "POST.*publish" src/app` — no matches
- No onboarding changes to write snapshots

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma format` | Pass |
| `pnpm prisma validate` | Pass |
| `pnpm prisma generate` | **EPERM** (Windows rename) — see §10 |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass |
| Migration exists | `20260608150729_add_published_snapshot` |
| `PublishedSnapshot` model | Present in schema |
| `SiteStatus.PUBLISHED` | Present in schema |

## 10. Runtime / Manual QA Notes

- **No browser QA required** — data-model scaffold only; no runtime route changes.
- **Build route list unchanged:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`, `/api/contact`, `/api/sites/[siteId]/pages/[pageId]/draft`.
- **`pnpm prisma generate` EPERM:** `operation not permitted, rename ... query_engine-windows.dll.node.tmp*` during migrate dev and standalone generate. Existing generated client allowed lint/typecheck/build to pass. No unrelated cleanup attempted.

## 11. Commit

- **Commit hash:** `0972654` — `feat(platform): scaffold published snapshot data model`
- **Commit message:** `feat(platform): scaffold published snapshot data model`
- **Pushed to origin/main:** Yes (`7fed5c7..0972654`)
- **Follow-up commits:** None

## 12. Remaining Caveats / Follow-Up

- **`pnpm prisma generate` EPERM** on Windows — regenerate client when file lock clears before publish API work that imports `PublishedSnapshot` from `@prisma/client`.
- **No `PublishedSnapshot` rows** — table empty until future publish API.
- **`Site.status` not set to `PUBLISHED`** — status transitions deferred to publish API sprint.
- **Publish validation** not implemented — Sprint 177 planning recommended.
- **Owner preview and public routes** still deferred.

## 13. Recommended Next Sprint

**AtlasFront Sprint 177 — Publish Validation Architecture Planning** — completed ([`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md)).

**Sprint 178 — Publish Validation Scaffold** — completed ([`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md)).

**Current recommendation:** Sprint 179 — Publish API Architecture Planning.
