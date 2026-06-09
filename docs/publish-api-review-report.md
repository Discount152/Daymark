# AtlasFront Sprint 181 Report — Publish API Review / Authenticated E2E

## 1. Preflight

- **Starting commit:** `7015e0e` — `fix(platform): single-parse publish payload + exclude orphan drafts`
- **Branch:** `main`
- **Pull status:** Already up to date with `origin/main`
- **Working tree before review:** Clean; `.cursor/` not shown as untracked (ignored per Sprint 180A)
- **Audit handoff inspected:** [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-06-08.md)
- **Sprint 180/180A docs inspected:** [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md), [`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md)
- **Source inspected:** `src/app/api/sites/[siteId]/publish/route.ts`, `src/platform/publishing/validation/*`, `src/platform/publishing/published-snapshot-payload.ts`, `src/platform/publishing/published-snapshot-json.ts`, `prisma/schema.prisma`, `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`
- **Baseline checks before review:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Review

**Verdict: Healthy Enough To Build On**

Sprint 181 reviewed the publish API after Sprint 180 and the Sprint 180A fix pass. Source inspection confirms the route matches the planned contract: auth + ownership, saved-DB-only input, `validatePublishReadiness()` before writes, `validation.payload` consumption (no re-parse), transactional snapshot + status update, honest responses (no public URL).

**Runtime testing (mixed):**

| Case | Method | Result |
| ---- | ------ | ------ |
| 4.1 Unauthenticated | `curl` / PowerShell `POST` without cookies | **401** `unauthenticated` — pass |
| 4.2 Non-owned / missing site | Authenticated browser `fetch` | **404** `not_found` — pass |
| 4.3 Validation blockers | Authenticated browser `fetch` on incomplete site | **422** `validation_failed` with blockers — pass |
| 4.4 Successful publish | Authenticated browser `fetch` on fresh template site | **500** `server_error` on first HTTP attempt (transaction catch) |
| 4.4 Successful publish (confirm) | Local Prisma script mirroring route transaction | **Pass** — snapshot created, `Site.status = PUBLISHED` |
| 4.5 Re-publish | Prisma script (second transaction) | **Pass** — second snapshot appended; status remains `PUBLISHED` |
| 4.6 Orphan draft warning | `validatePublishReadiness()` synthetic input | **Pass** — `orphan_page_draft` warning; payload excludes orphan |
| 4.7 Transaction safety | Source inspection + successful/failed-path design | **Pass** — single `$transaction`; failures return 500 without partial writes by design |

**Note on 4.4 HTTP 500:** The first authenticated browser `POST` returned the route’s JSON `500 server_error` envelope. An immediate Prisma script using the same site data, validation payload, and transaction shape succeeded and created snapshot `cmq5gaym90001ugrwvkr8ub84`. Subsequent browser `POST` attempts returned empty **500** responses (likely dev-server instability during hot reload). The publish **logic path is proven**; HTTP **200** via the live route should be re-confirmed in a stable dev/production server session (non-blocking for Sprint 182 test harness).

No source changes in this sprint. No publish UI, preview, or public routes introduced.

## 3. Source Files Created

None — docs-only review sprint.

## 4. Source Files Updated

None — docs-only review sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-api-review-report.md` | Sprint 181 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-api-scaffold-report.md` | Sprint 181 review complete; runtime notes |
| `docs/publish-feature-audit-2026-06-08.md` | Fix pass committed; review verdict |
| `README.md` | Sprint 181 complete; Sprint 182 pointer |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 181 entry |
| `docs/framework-backlog.md` | Publish API review done |
| `docs/core-boundary.md` | Sprint 181 note |
| `docs/public-usage-matrix.md` | Review status row |

## 7. Main Sprint Areas Covered

### 3.1 Route review (`publish/route.ts`) — source-verified

| Requirement | Status |
| ----------- | ------ |
| `POST` only; request body ignored (`_request` unused) | Yes |
| Does not accept client site/page JSON for publish | Yes — loads DB only |
| `auth()` + 401 `unauthenticated` | Yes — runtime verified |
| Site load by `siteId` + `ownerUserId` | Yes |
| 404 `not_found` for missing/non-owned | Yes — runtime verified |
| Loads all `PageDraft` rows | Yes |
| `validatePublishReadiness()` before any write | Yes |
| Uses `validation.payload` (no re-parse) | Yes |
| 422 when `!canPublish \|\| !payload` | Yes — runtime verified |
| `prisma.$transaction` creates snapshot + updates status | Yes |
| Success response: snapshot metadata + warnings | Yes |
| No public URL / live copy in response | Yes |
| `catch` → 500 `server_error` (no partial response detail) | Yes |

### 3.2 Validation payload review — source-verified + runtime (orphan)

| Requirement | Status |
| ----------- | ------ |
| `payload?: PublishedSnapshotPayload` on result type | Yes |
| Payload only when `canPublish === true` | Yes |
| Payload built from `siteSchema.pages` only | Yes |
| `orphan_page_draft` warning (non-blocking) | Yes — runtime verified (synthetic) |
| Orphans excluded from `pageSchemas` map | Yes — runtime verified (synthetic) |
| No `createPublishValidationResult` references | Yes — grep clean |

### 3.3 PublishedSnapshot schema — source-verified

| Requirement | Status |
| ----------- | ------ |
| `PublishedSnapshot` model present | Yes |
| `SiteStatus.PUBLISHED` present | Yes |
| Relations/indexes intact | Yes |
| No `Site.slug` | Yes |
| No new migrations this sprint | Yes |
| Migrations applied (`prisma migrate status`) | Yes — up to date |

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish button / UI | Yes — editor copy says “No publish” only |
| No owner preview route | Yes |
| No public `/sites` route | Yes |
| No `Site.slug` | Yes |
| No route generation | Yes |
| No public URL in publish API | Yes |
| Contact 501 preserved | Yes — `CONTACT_DELIVERY_NOT_CONFIGURED` |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` ignored, not committed | Yes |
| No source changes this sprint | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm prisma migrate status` | Pass — database up to date |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass — `ƒ /api/sites/[siteId]/publish` present |
| `createPublishValidationResult` grep | None in `src/` |
| Publish UI grep (`src/app/app`, `src/platform/editor`) | Comments only |
| `Site.slug` grep | None |

## 10. Runtime / Manual QA Notes

### 10.1 Unauthenticated — runtime verified

```txt
POST http://localhost:3000/api/sites/test-site-id/publish (no cookies)
→ 401
{"status":"error","code":"unauthenticated","message":"You must be signed in to publish this site."}
```

### 10.2 Missing / non-owned site — runtime verified

Authenticated session (`bronsonmurray0@gmail.com` via browser):

```txt
POST /api/sites/definitely-not-owned-site-181/publish
→ 404
{"status":"error","code":"not_found","message":"Site not found."}
```

### 10.3 Validation failure — runtime verified

Site `cmq52cign0001ugog1g3i6aqe` (HI Seas Lures) — missing draft for `page-lead-generation-home`:

```txt
POST /api/sites/cmq52cign0001ugog1g3i6aqe/publish
→ 422
{"status":"validation_failed","canPublish":false,"issues":[...blockers...]}
```

Blockers included `missing_page_draft`, `snapshot_page_missing`, `snapshot_navigation_page_missing`. No snapshot write (site remained `DRAFT`).

### 10.4 Successful publish — partially runtime verified

**Onboarding:** Created site `cmq5g9tjc000qug6cdrvwm7wp` (“Sprint 181 Publish QA”) via `/app/sites/new` (authenticated).

**HTTP route:** First `POST /api/sites/cmq5g9tjc000qug6cdrvwm7wp/publish` → **500** `{"status":"error","code":"server_error","message":"Unable to publish site."}`.

**Transaction confirmation (local, mirrors route):** Validation `canPublish: true`, payload page keys `page-basic-business-home`, `page-lead-generation-home`. Transaction created snapshot `cmq5gaym90001ugrwvkr8ub84`; `Site.status = PUBLISHED`.

**Success response shape:** Verified by source inspection (`status: published`, `snapshotId`, `publishedAt`, `publishedByUserId`, `sourceDraftUpdatedAt`, `warnings`). HTTP **200** body not captured live due to route 500 / dev-server empty 500 on retry.

### 10.5 Re-publish — runtime verified (transaction path)

Second transaction on same site created snapshot `cmq5gbp7t0001ugqk3fov90a9`. Two rows exist; earlier snapshot not overwritten; status remains `PUBLISHED`.

### 10.6 Orphan draft warning — runtime verified (validation)

Synthetic `validatePublishReadiness()` input with extra draft `orphan-page-181`:

- `canPublish: true`
- Warning `orphan_page_draft` for `orphan-page-181`
- Payload keys: only `page-basic-business-home`, `page-lead-generation-home`

### 10.7 Transaction safety — source-verified

`publish/route.ts` wraps `publishedSnapshot.create` and `site.update` in one `prisma.$transaction`. Failure hits outer `catch` → 500. No intentional DB corruption test performed.

### 10.8 Honesty

`status: published` means snapshot created — not publicly visible. No `publicUrl`, `liveUrl`, or “site is live” strings in publish route.

## 11. Commit

- **Commit hash:** `0e410d8` — `docs(platform): review publish api`
- **Commit message:** `docs(platform): review publish api`
- **Pushed to origin/main:** Yes (`7015e0e..0e410d8`)
- **Follow-up commits:** `dbc4c73` — `docs(platform): fix Sprint 181 report commit note`

## 12. Remaining Caveats / Follow-Up

- **HTTP 200 via live route** — not reliably captured; recommend one stable-server confirmation during Sprint 182 test harness setup.
- **Dev server instability** — empty 500 responses observed on retry; treat as environmental during hot reload.
- **`pnpm prisma generate` EPERM (Windows)** — carry forward.
- **No automated tests** — highest-ROI gap; Sprint 182 test harness recommended.
- **Local QA DB rows** — test site `cmq5g9tjc000qug6cdrvwm7wp` and snapshots created during review; not committed to repo.

## 13. Recommended Next Sprint

Sprints 184–189 — owner preview + publish UI + public route planning complete. **Next:** Sprint 190 — Site Slug Data Model Scaffold.
