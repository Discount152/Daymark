# AtlasFront Sprint 185 Report — Owner Published Preview Review

## 1. Preflight

- **Starting commit:** `fb31afd` — `docs(platform): fix Sprint 184 report commit note`
- **Branch:** `main`
- **Working tree before changes:** Clean; `.cursor/` ignored
- **Pull status:** Already up to date with `origin/main`
- **Sprint 184 report inspected:** [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md)
- **Sprint 183 planning inspected:** [`owner-published-preview-planning.md`](owner-published-preview-planning.md), [`owner-published-preview-planning-report.md`](owner-published-preview-planning-report.md)
- **Publish foundation inspected:** [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-06-08.md), [`publish-api-review-report.md`](publish-api-review-report.md), [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md), [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md)
- **Source reviewed (no changes):** `published-preview/page.tsx`, `resolve-owner-published-preview.ts`, `owner-published-preview-shell.tsx`, `src/platform/publishing/`, `src/platform/rendering/`, publish API route, `prisma/schema.prisma`
- **Baseline checks before review:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

## 2. Summary Of Review

- **Docs-only review sprint** — no source changes; no new product features.
- **Route contract:** `/app/sites/[siteId]/published-preview` is authenticated, owner-only, snapshot-based, and private — source-verified.
- **Auth redirect:** Runtime-verified — unsigned requests return **307** to `/sign-in?callbackUrl=...` (HTTP fetch + browser).
- **Ownership:** `requireSiteOwner()` before snapshot load; non-owned → `notFound()` — source-verified (runtime requires signed-in session).
- **Snapshot loading:** Latest by `publishedAt desc`, `createdAt desc` — source-verified; ordering confirmed against local DB (2 snapshots on test site).
- **Draft divergence:** **Runtime-verified** — mutated `PageDraft` headline locally; resolver/preview path still returned snapshot hero title; draft reverted after test.
- **Page selection:** Runtime-verified via resolver — valid `?page=` page id resolves; invalid id falls back to home with message.
- **Invalid snapshot:** Runtime-verified via resolver — corrupt JSON returns `invalid_snapshot` safe state.
- **Private copy:** Source-verified — no live/public/share/publish-button language in preview modules.
- **Guardrails:** No publish UI, public `/sites` routes, `Site.slug`, or route generation — confirmed.
- **Verdict:** **Healthy Enough To Build On** — recommend Sprint 186 Publish UI Planning after optional signed-in browser spot-check.

## 3. Source Files Created

None — docs-only review sprint.

## 4. Source Files Updated

None — docs-only review sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/owner-published-preview-review-report.md` | Sprint 185 review evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/owner-published-preview-scaffold-report.md` | Sprint 185 forward pointer |
| `docs/owner-published-preview-planning.md` | Review complete status |
| `README.md` | Sprint 185 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 185 entries |
| `docs/framework-backlog.md` | Review done; publish UI planning next |
| `docs/core-boundary.md` | Sprint 185 note |
| `docs/public-usage-matrix.md` | Owner preview reviewed row |
| `docs/publish-feature-audit-2026-06-08.md` | Forward pointer after review |

## 7. Main Sprint Areas Covered

### 3.1 Route review — pass

| Check | Result |
| ----- | ------ |
| Under `/app` | Yes |
| Uses `siteId`, not slug | Yes |
| `requireSiteOwner()` before snapshot | Yes — line 64 before line 66 |
| No anonymous access | Runtime 307 → sign-in |
| Latest `PublishedSnapshot` only | Yes — no `PageDraft` import/query |
| No mutation/publish/save | Yes |
| No public URL / live copy | Yes |
| `robots: noindex` metadata | Yes |

### 3.2 Resolver review — pass

| Check | Result |
| ----- | ------ |
| Uses `parsePublishedSnapshotPayloadJson` | Yes |
| No draft reads | Yes |
| Home page default | Runtime verified |
| Valid `?page=` | Runtime verified (`page-lead-generation-home`) |
| Invalid page fallback | Runtime verified — message + home |
| Invalid JSON safe error | Runtime verified — `invalid_snapshot` |

### 3.3 Shell review — pass

| Check | Result |
| ----- | ------ |
| Private owner preview label | Yes |
| Last published date | Yes |
| No public/share/publish UI | Yes |
| Editor back link | Yes |
| Honest empty/error states | Yes |

### 3.4 Rendering review — pass (source)

- `SchemaPageRenderer` renders snapshot `PageSchema` only.
- No editor controls, save UI, or unsaved-navigation wiring on preview route.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish UI/button | Yes |
| Preview only under `/app` | Yes |
| No public `/sites` route | Yes — build output |
| No `Site.slug` | Yes |
| No route generation | Yes |
| No public/live/share copy in preview modules | Yes |
| No `PageDraft` read on preview path | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

**Test sites (local QA DB, not committed):**

| Site ID | Name | Snapshots | Use |
| ------- | ---- | --------- | --- |
| `cmq5g9tjc000qug6cdrvwm7wp` | Sprint 181 Publish QA | 2 | Valid snapshot / page / divergence |
| `cmq53722n000iug6caf4yx6me` | HI Seas Lures | 0 | No-snapshot candidate |
| Latest snapshot | `cmq5gbp7t0001ugqk3fov90a9` | — | `publishedAt` 2026-06-08T16:55:01.481Z |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 11/11 |
| `pnpm build` | Pass — `/app/sites/[siteId]/published-preview` present |
| `published-preview` in `src/app` | Present |
| `PageDraft` in preview route/resolver | None |
| `Site.slug` in `prisma/` | None |
| `publicUrl\|Live site\|Visit live\|Share` in preview paths | None |

## 10. Runtime / Manual QA Notes

| Scenario | Method | Result |
| -------- | ------ | ------ |
| **4.1 Unauthenticated** | HTTP fetch + browser navigate | **Pass** — 307 to `/sign-in?callbackUrl=%2Fapp%2Fsites%2F...%2Fpublished-preview` |
| **4.2 Non-owned/missing site** | Source + unsigned HTTP | Unsigned always redirects first; `notFound()` after auth — **source-verified** |
| **4.3 No snapshot** | Local DB query | Site `cmq53722n000iug6caf4yx6me` has 0 snapshots — **DB-verified**; empty-state component **source-verified** |
| **4.4 Valid snapshot render** | Resolver + DB | Latest snapshot `cmq5gbp7t0001ugqk3fov90a9` resolves home hero — **runtime-verified**; full signed-in browser page not captured (Google OAuth) |
| **4.5 Page selection** | Resolver runtime | Valid second page resolves; invalid `not-a-real-page` → home + message — **pass** |
| **4.6 Draft divergence** | Local DB mutate + resolver | Draft headline set to marker; preview still showed snapshot title — **pass**; draft reverted |
| **4.7 Re-publish visibility** | DB ordering | Two snapshots; latest id matches `publishedAt desc` — **pass**; full re-publish HTTP not re-run |
| **4.8 Invalid snapshot** | Resolver with corrupt JSON | `invalid_snapshot` — **pass** |

**Caveat:** Signed-in browser walkthrough of shell UI, nav links, and empty state was not completed — Google sign-in requires manual OAuth. Core preview behavior is otherwise runtime-proven.

## 11. Commit

| Field | Value |
| ----- | ----- |
| **Hash** | `801734e` — `docs(platform): review owner published preview` |
| **Message** | `docs(platform): review owner published preview` |
| **Pushed to `origin/main`** | Yes — `801734e` on `main` |
| **Follow-up commits** | None expected |

## 12. Remaining Caveats / Follow-Up

- Signed-in browser QA of preview shell/nav/empty state still useful as a quick human spot-check before publish UI.
- Sprint 181 HTTP **200** publish route capture caveat unchanged.
- `pnpm prisma generate` Windows EPERM may still occur.

## 13. Recommended Next Sprint

**Verdict: Healthy Enough To Build On**

Publish stack through Sprint 188 complete (preview + publish UI review). **Next:** Sprint 189 — Public Route Model Planning.
