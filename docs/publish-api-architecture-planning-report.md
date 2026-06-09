# AtlasFront Sprint 179 Report — Publish API Architecture Planning

## 1. Preflight

- **Starting commit:** `d81a07c` — `docs(platform): fix Sprint 178 report commit note`
- **Working tree before changes:** `.cursor/` untracked (intentionally not committed); otherwise clean
- **Pull status:** Already up to date with `origin/main`
- **Sprint 178 report inspected:** [`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md)
- **Sprint 177 planning inspected:** [`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md), [`publish-validation-architecture-planning-report.md`](publish-validation-architecture-planning-report.md)
- **Sprint 176/175 docs inspected:** [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md), [`publish-architecture-planning-report.md`](publish-architecture-planning-report.md)
- **Source inspected (no changes):** `src/platform/publishing/`, `src/platform/publishing/validation/`, `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`, `src/app/app/sites/[siteId]/editor/page.tsx`, `src/app/app/page.tsx`, `src/app/app/sites/new/page.tsx`, `prisma/schema.prisma`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass
- **`pnpm prisma generate`:** Not run; Sprint 176 EPERM caveat carries forward

## 2. Summary Of Planning

- **Docs-only planning sprint** — no publish API route, button, writes, preview, or public routes.
- **Recommended route:** `POST /api/sites/[siteId]/publish` — intentional state-changing publish action.
- **Auth/ownership:** Match draft save — `auth()`, owner-scoped `Site` load, **404** for non-owned.
- **Request body:** Empty `{}` or no body — publish reads saved `Site` + `PageDraft` from DB only.
- **Validation:** `validatePublishReadiness()` before any write; **422** on blockers; warnings allowed on success.
- **Transaction:** `prisma.$transaction` — `PublishedSnapshot.create` + `Site.status = PUBLISHED`.
- **`sourceDraftUpdatedAt`:** `max(PageDraft.updatedAt)` at publish time.
- **Re-publish:** New snapshot row each success; latest by `publishedAt`.
- **Recommended Sprint 180:** Publish API Scaffold.

## 3. Source Files Created

None — docs-only planning sprint.

## 4. Source Files Updated

None — docs-only planning sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-api-architecture-planning.md` | Durable publish API blueprint |
| `docs/publish-api-architecture-planning-report.md` | Sprint 179 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-validation-scaffold-report.md` | Sprint 179 forward pointer |
| `docs/publish-validation-architecture-planning.md` | API planning status |
| `docs/publish-architecture-planning.md` | Sprint 179 + Sprint 180 pointer |
| `README.md` | Sprint 179 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 179 entries |
| `docs/framework-backlog.md` | API planning done; scaffold next |
| `docs/core-boundary.md` | Sprint 179 note |
| `docs/public-usage-matrix.md` | Publish API planning row |

## 7. Main Sprint Areas Covered

### API route boundary

- `POST /api/sites/[siteId]/publish` — plan only; file `src/app/api/sites/[siteId]/publish/route.ts` deferred.

### Auth and ownership

- Session required; owner-scoped site load; 404 convention matches draft save.

### Database loading

- `Site` + all `PageDraft` rows; no client page schema payload.

### Validation call

- `validatePublishReadiness({ siteId, siteStatus, homePageId, siteSchema, pageDrafts })` before write.

### Validation failure / success responses

- 422 `validation_failed` with issues; 200 `published` with `snapshotId`, `publishedAt`, warnings.

### Snapshot payload + transaction

- `createPublishedSnapshotPayload()` after validation; `$transaction` for snapshot + status.

### SiteStatus.PUBLISHED + sourceDraftUpdatedAt

- Status set only on successful transaction; max draft `updatedAt` on snapshot.

### Re-publish, errors, honesty

- Append snapshots; error codes aligned with draft save; honest copy until public routes exist.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish API route | Yes |
| No publish button / UI | Yes |
| No PublishedSnapshot writes | Yes |
| No owner preview / public routes | Yes |
| No `Site.slug` | Yes |
| No Prisma schema / migration changes | Yes |
| No `src/**` changes | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

**Grep summary:**

- No `publishedSnapshot.create` in `src/`
- No `/publish` under `src/app/api`
- Build routes unchanged

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass |
| No source/schema changes | Confirmed |

## 10. Runtime / Docs Check Notes

- **No browser QA required** — docs-only sprint.
- **Build routes:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`, `/api/contact`, `/api/sites/[siteId]/pages/[pageId]/draft` — no publish route.

## 11. Commit

- **Commit hash:** `c00cf48` — `docs(platform): plan publish api architecture`
- **Commit message:** `docs(platform): plan publish api architecture`
- **Pushed to origin/main:** Yes (`d81a07c..c00cf48`)
- **Follow-up commits:** None

## 12. Remaining Caveats / Follow-Up

- **`pnpm prisma generate` EPERM** (Windows) — carry forward from Sprint 176.
- Publish API not implemented — Sprint 180 scaffold next.
- No publish UI, preview, or public routes.
- Success response must not imply site is publicly visible until routes exist.

## 13. Recommended Next Sprint

**AtlasFront Sprint 180 — Publish API Scaffold**

Implement `POST /api/sites/[siteId]/publish` per [`publish-api-architecture-planning.md`](publish-api-architecture-planning.md) — no publish button, no preview, no public routes.

**Not recommended next:** Publish UI or public routes.

**Alternative:** Sprint 180 — Publish API Planning Follow-Up — **not needed** if this plan is accepted.
