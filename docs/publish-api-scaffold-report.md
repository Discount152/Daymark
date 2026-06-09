# AtlasFront Sprint 180 Report — Publish API Scaffold

## 1. Preflight

- **Starting commit:** `bf41dec` — `docs(platform): fix Sprint 179 report commit note`
- **Working tree before changes:** `.cursor/` untracked (intentionally not committed); otherwise clean
- **Pull status:** Already up to date with `origin/main`
- **Sprint 179 planning inspected:** [`publish-api-architecture-planning.md`](publish-api-architecture-planning.md), [`publish-api-architecture-planning-report.md`](publish-api-architecture-planning-report.md)
- **Sprint 178 docs inspected:** [`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md), [`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md)
- **Sprint 176/175 docs inspected:** [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md)
- **Source inspected:** draft save API route, `src/platform/publishing/`, validation module, `prisma/schema.prisma`, persisted editor page
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Implementation

- Implemented **`POST /api/sites/[siteId]/publish`** at `src/app/api/sites/[siteId]/publish/route.ts`.
- **Auth + ownership** match draft save — `auth()`, owner-scoped `Site` load, **404** if not found.
- **Loads** saved `Site` + all `PageDraft` rows from DB — no client page JSON.
- **Calls** `validatePublishReadiness()` before any write; **422** on blockers with full `issues`.
- **On success:** `prisma.$transaction` creates `PublishedSnapshot`, sets `Site.status = PUBLISHED`, sets `sourceDraftUpdatedAt` to max draft `updatedAt`.
- **Response:** `200` with `status: published`, `snapshotId`, `publishedAt`, `warnings` — no public URL.
- **No** publish button, UI, owner preview, or public routes.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/app/api/sites/[siteId]/publish/route.ts` | Owner-only publish API (POST) |

## 4. Source Files Updated

None.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-api-scaffold-report.md` | Sprint 180 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-api-architecture-planning.md` | Sprint 180 shipped status |
| `docs/publish-validation-scaffold-report.md` | API integration pointer |
| `docs/publish-architecture-planning.md` | Publish API exists; Sprint 181 pointer |
| `README.md` | Sprint 180 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 180 entry |
| `docs/framework-backlog.md` | API scaffold done; review next |
| `docs/core-boundary.md` | Sprint 180 note |
| `docs/public-usage-matrix.md` | Publish API row |

## 7. Main Sprint Areas Covered

### Route contract

- `POST` only; request body ignored (saved DB state only).

### Auth and ownership

- 401 unauthenticated; 404 non-owned/missing site.

### Validation integration

- `validatePublishReadiness({ siteId, siteStatus, homePageId, siteSchema, pageDrafts })`.
- 422 `validation_failed` when `!canPublish`.

### Snapshot + transaction

- Snapshot payload is returned by `validatePublishReadiness` as `result.payload` (built once, inside validation, from `siteSchema.pages` so orphan drafts are excluded). The route does **not** re-parse schemas.
- `$transaction`: `publishedSnapshot.create` + `site.update({ status: PUBLISHED })`.
- Post-Sprint-180 refinement: validation now exposes the snapshot payload (removing the route's redundant second parse) and emits an `orphan_page_draft` warning for drafts not referenced by `siteSchema.pages`.

### Success / error responses

- 200 `published` with snapshot metadata and warnings.
- 500 generic on transaction failure — no partial state.

### Re-publish

- Each success appends new snapshot row; no overwrite.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish button / UI | Yes |
| No owner preview route | Yes |
| No public `/sites` route | Yes |
| No `Site.slug` | Yes |
| No route generation | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass — route `ƒ /api/sites/[siteId]/publish` present |
| `validatePublishReadiness` in publish route | Confirmed |
| `publishedSnapshot.create` in transaction | Confirmed |
| No publish UI in editor | Confirmed (comments only) |

## 10. Runtime / Manual QA Notes

### 18.1 Unauthenticated request — verified

```txt
POST /api/sites/test-site-id/publish
→ 401 { status: "error", code: "unauthenticated", ... }
```

### 18.2–18.5 Authenticated flows — Sprint 181 review

Sprint 181 runtime QA: **401/404/422 verified** via HTTP; **successful publish + re-publish** confirmed via transaction path (local Prisma mirror); **orphan warning** verified via synthetic validation input. First authenticated HTTP publish on a fresh site returned **500** once; identical transaction succeeded immediately after — see [`publish-api-review-report.md`](publish-api-review-report.md).

**Honesty:** `status: published` means snapshot created — not publicly visible until preview/public routes exist.

## 11. Commit

- **Commit hash:** `b5d0c2e` — `feat(platform): scaffold publish api`
- **Commit message:** `feat(platform): scaffold publish api`
- **Pushed to origin/main:** Yes (`bf41dec..b5d0c2e`)
- **Follow-up commits:** None

## 12. Remaining Caveats / Follow-Up

- **`pnpm prisma generate` EPERM** (Windows) — carry forward; may affect local Prisma client refresh.
- **No publish UI** — API callable only via manual/API testing until UI sprint.
- **No owner preview or public routes** — snapshots exist in DB only.
- **Authenticated E2E publish** — deferred to Sprint 181 review.
- Success response must not be shown as "live on the internet" in future UI.

## 13. Recommended Next Sprint

**AtlasFront Sprint 182 — Publish Validation Test Harness** — see [`publish-api-review-report.md`](publish-api-review-report.md) (Sprint 181 complete; healthy enough to build on).
