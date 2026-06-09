# AtlasFront Sprint 190 Report — Site Slug Data Model Scaffold

## 1. Preflight

- **Starting commit:** `09538d4` — `docs(platform): fix Sprint 189 report commit note`
- **Branch:** `main`
- **Working tree before changes:** Clean; `.cursor/` ignored
- **Pull status:** Already up to date with `origin/main`
- **Sprint 189 planning inspected:** [`public-route-model-planning.md`](public-route-model-planning.md), [`public-route-model-planning-report.md`](public-route-model-planning-report.md)
- **Publish/public foundation inspected:** publish UI review, publish architecture, publish feature audit
- **Source inspected:** `prisma/schema.prisma`, `create-first-site.ts`, `/app/sites/new`, publishing/schema modules
- **Baseline gates before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

**Brand context:** Atlas = umbrella; AtlasFront = framework; **Daymark** = placeholder self-service builder name (docs only).

## 2. Summary Of Implementation

- Added **`Site.slug`** (`String @unique`) to Prisma schema for future `/sites/[siteSlug]` public routes.
- Created migration **`20260608230000_add_site_slug`** with SQL backfill from `Site.name` (duplicate suffix `-2`, `-3`, reserved-word `-site` suffix, id-fragment guard).
- Added pure slug helpers in **`src/platform/sites/site-slug.ts`** — slugify, validation, reserved words, unique generation.
- Updated **`createFirstSite()`** to assign a unique slug during `/app/sites/new` creation.
- Added **8 Vitest tests** for slug helpers (19 total tests pass).
- **App routes remain `siteId`-based** — no public `/sites` route, no publish UI copy changes.
- **`pnpm prisma generate`:** Windows EPERM on rename — reported; lint/typecheck/test/build pass with existing client.

**Verdict: Healthy Enough To Build On**

## 3. Source Files Created

| File | Purpose |
| ---- | ------- |
| `src/platform/sites/site-slug.ts` | Slugify, validation, reserved words, unique generation |
| `src/platform/sites/__tests__/site-slug.test.ts` | Unit tests for slug helpers |
| `prisma/migrations/20260608230000_add_site_slug/migration.sql` | Add + backfill + unique `Site.slug` |

## 4. Source Files Updated

| File | Change |
| ---- | ------ |
| `prisma/schema.prisma` | `Site.slug String @unique` |
| `src/platform/onboarding/create-first-site.ts` | Generate unique slug on site create |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/site-slug-data-model-scaffold-report.md` | Sprint 190 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/public-route-model-planning.md` | Slug scaffold shipped status |
| `docs/publish-architecture-planning.md` | Sprint 190 pointer |
| `README.md` | Sprint 190 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 190 entry |
| `docs/framework-backlog.md` | Slug scaffold done |
| `docs/core-boundary.md` | `Site.slug` note |
| `docs/public-usage-matrix.md` | Site slug row |

## 7. Main Sprint Areas Covered

### Prisma + migration

- `slug String @unique` on `Site`
- Backfill: name → kebab-case; duplicates get `-2`; reserved bases get `-site`; final id-fragment dedupe

### Slug helpers

| Helper | Role |
| ------ | ---- |
| `slugifySiteName` | Name → kebab-case |
| `normalizeSiteSlug` | Trim + lowercase |
| `isReservedSiteSlug` | v1 reserved list |
| `isValidSiteSlug` | Format + length (3–64) + reserved |
| `createBaseSiteSlug` | Name → base slug with fallbacks |
| `generateUniqueSiteSlug` | Base + `-2` suffix via `slugExists` callback |
| `createDeterministicSiteSlugFromId` | Id-suffix fallback for edge cases |

**Empty-name fallback:** `untitled` (avoids reserved `site` → `site-site`).

### Reserved words (v1)

`app`, `api`, `platform`, `sign-in`, `admin`, `new`, `edit`, `preview`, `published-preview`, `sites`, `site`, `assets`, `static`, `auth`, `login`, `logout`, `dashboard`, `settings`, `billing`, `support`, `help`

### Site creation

- `createFirstSite()` calls `generateUniqueSiteSlug` inside transaction before `site.create`
- Redirect unchanged: `/app/sites/[siteId]/editor`
- No slug form input; no public links

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No public `/sites/[siteSlug]` route | Yes — build output unchanged |
| No public renderer | Yes |
| No route generation | Yes |
| No publish UI copy changes | Yes |
| No app list public status | Yes |
| App/API routes remain `siteId`-based | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma format` | Pass |
| `pnpm prisma validate` | Pass |
| `pnpm prisma migrate deploy` | Pass — `20260608230000_add_site_slug` applied |
| `pnpm prisma generate` | **EPERM** (Windows rename) — known caveat |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 19/19 |
| `pnpm build` | Pass — no tenant public routes |
| `Site.slug` in schema | Present |
| Forbidden live/public copy in `src` | None |

## 10. Runtime / Manual QA Notes

| Scenario | Result |
| -------- | ------ |
| **15.1 Existing site backfill** | Pass — 3 local sites have unique slugs (`hi-seas-lures`, `sprint-165-qa-site`, `sprint-181-publish-qa`) |
| **15.2 New site creation** | Source-verified — `createFirstSite` assigns slug; redirect unchanged |
| **15.3 Duplicate name suffix** | Unit test — `my-business-2` when `my-business` taken |
| **15.4 Existing id-based routes** | Unchanged — editor, preview, publish, draft APIs |
| **15.5 `/sites/[slug]`** | Not in build — 404 expected |
| **Signed-in browser create flow** | Not run — Google OAuth manual step |

## 11. Commit

| Field | Value |
| ----- | ----- |
| **Hash** | `5981d16` — `feat(platform): scaffold site slug model` |
| **Message** | `feat(platform): scaffold site slug model` |
| **Pushed to `origin/main`** | Yes — `5981d16` on `main` |

## 12. Remaining Caveats / Follow-Up

- `pnpm prisma generate` Windows EPERM may require IDE/process restart before client refresh.
- Slug is stored but **not shown** in app UI yet — no settings editor, no public links.
- Migration already applied on local dev DB; other environments must run `pnpm prisma migrate deploy`.
- Signed-in `/app/sites/new` duplicate-name browser QA deferred.

## 13. Recommended Next Sprint

**Superseded for Daymark forward work.** See [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md):

- **Daymark Sprint 3** — Product Website Shell (Track A)
- **Daymark Sprint 4** — Public Route Scaffold (Track B)

Legacy note: this report’s original next step was “Sprint 191 — Public Route Scaffold Planning” (AtlasFront platform era). Combined planning is complete in Daymark Sprint 2.
