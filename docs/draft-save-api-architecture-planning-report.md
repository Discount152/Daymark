# AtlasFront Sprint 168 Report — Draft Save API Architecture Planning

## 1. Preflight

- **Starting commit:** `bcf0b31` — `docs(platform): note Sprint 167 push in report`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, Prisma schema, `auth.ts`, `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `EditorDraftWorkspace`, `update-section-prop-path`, editable panels, `persisted-editor-schema-guards`, onboarding helper, hub docs
- **Docs inspected:** Sprint 147 `draft-save-boundary-planning`, Sprint 143–146 persistence chain, Sprint 165–167 reports, ownership/data-model docs, hub docs
- **Current official docs checked:** Next.js Route Handlers; Server Actions (comparison); Auth.js `auth()`; Prisma `update` / Json fields
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Planning

- Planned first **PageDraft save API** for authenticated persisted editor — closes the gap where hero/page-hero edits are local-only.
- **Route Handler v1:** `PUT /api/sites/[siteId]/pages/[pageId]/draft` with full `PageSchema` body.
- **Auth/ownership:** `auth()` + `Site.ownerUserId` match; **404** for missing/non-owned (Sprint 162 alignment).
- **DB:** `PageDraft.update` only — `pageSchema`, `lastSavedAt`, `updatedByUserId`.
- **Client dirty state + save UI** deferred to Sprint 170; **API scaffold** recommended Sprint 169.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/draft-save-api-architecture-planning.md` | Durable planning — all 22 save API areas |
| `docs/draft-save-api-architecture-planning-report.md` | Sprint 168 evidence report |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 168 complete; Sprint 169 pointer |
| `docs/start-here.md` | Save API planning status |
| `docs/documentation-map.md` | Sprint 168 entries |
| `docs/framework-backlog.md` | Save API planning done |
| `docs/public-usage-matrix.md` | Save API planning row |
| `docs/core-boundary.md` | Sprint 168 note |
| `docs/draft-save-boundary-planning.md` | Sprint 168/169 cross-refs |
| `docs/draft-persistence-architecture-planning.md` | Related link |
| `docs/app-site-list-scaffold-report.md` | Sprint 168 outcome |
| `docs/persisted-editor-route-read-only-scaffold-report.md` | Sprint 168 follow-up section |
| `docs/auth-site-ownership-architecture-planning.md` | Related link |
| `docs/site-page-draft-data-model-planning.md` | Related link |

## 5. Planning Areas Covered

### Draft Save Purpose

- Real auth, sites, PageDrafts, and editor load exist; local edits lost on refresh — save persists `draftPage` → `PageDraft.pageSchema`.

### Current State Review

- Full product loop through persisted editor; no save API, button, autosave, or PageDraft updates.

### Save Boundary Choice

- **Route Handler** over Server Action — explicit HTTP contract, testable, matches Sprint 147.

### Save Route Shape

- `PUT /api/sites/[siteId]/pages/[pageId]/draft` → `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`.

### Request Body Shape

- `{ pageSchema, clientLastKnownSavedAt? }` — full snapshot; URL carries ids.

### Response Body Shape

- Success: `{ status: "saved", pageId, lastSavedAt, updatedByUserId, warnings? }`.
- Errors: 401, 404, 400, 500; 409 deferred.

### Auth / Ownership Boundary

- `session.user.id` only; `findFirst` owned Site; owned PageDraft required.

### Page Belongs To Site Boundary

- PageDraft `(siteId, pageId)` + stub in `site.siteSchema.pages`.

### PageSchema Payload Validation

- Reuse `parsePageSchemaJson`; require `pageSchema.id === pageId`.

### Draft Content Validation

- Permissive save with warnings; publish stricter later.

### Database Update Boundary

- `pageDraft.update` only — no Site update in v1.

### Dirty State Boundary

- Future: `lastSavedDraftPage`, `isDirty`, `isSaving`, `saveError`, `lastSavedAt`.

### Editor UI Save Boundary

- Save button on persisted editor only; Sprint 169 API without button.

### Save Button Copy / Honesty

- Unsaved / Saving / Draft saved / Save failed — no Published/Autosaved.

### Error Handling Boundary

- Save failure keeps local `draftPage`.

### Conflict / Stale Draft Boundary

- `clientLastKnownSavedAt` accepted; **last-write-wins v1**; 409 deferred v2.

### Autosave Boundary

- Manual save only.

### Publish Boundary

- Save ≠ publish; no route generation.

### Security / Privacy Boundary

- No client user id; 404 for non-owner; private drafts.

### `/platform/editor` Boundary

- No save API, button, or auth.

### First Implementation Scope Preview

- **Sprint 169:** PUT API scaffold.
- **Sprint 170:** Editor save UI + dirty state.

### Deferrals

- Autosave, publish, conflict UI, GET API, patches, Zod — documented.

## 6. Guardrail Confirmation

All guardrails confirmed — no save API, save button, autosave, publish, PageDraft writes, fake data, or source changes. Existing app/editor/onboarding preserved.

## 7. Verification Results

- **git status:** Docs changes; `.cursor/` untracked
- **prisma validate:** Pass
- **prisma generate:** EPERM rename on Windows during parallel run; **build** regenerates client successfully
- **prisma migrate status:** Up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`
- **save-planning guardrail checks:** Pass — no save implementation in `src/`
- **route guardrail checks:** Pass
- **provider boundary checks:** Pass
- **fake data checks:** Pass
- **env safety checks:** `.env` gitignored; not staged
- **schema-demo preservation search:** Pass
- **platform editor preservation search:** Pass
- **existing persisted editor behavior checks:** Pass
- **app site list/onboarding preservation checks:** Pass
- **agent handoff removal check:** `agent-handoff absent as expected`
- **contact/provider search:** Pass — 501 preserved

## 8. Runtime / Docs Check Notes

- **Official docs:** Route Handlers, Auth.js `auth()`, Prisma update/Json — summarized in planning doc
- **Auth/session notes:** Same `session.user.id` as onboarding and editor ownership
- **Route Handler notes:** `PUT` + `Response.json()`; async `params` Promise
- **Server Action comparison:** Deferred — less explicit contract for save
- **Prisma update/Json notes:** Update by `siteId_pageId` unique; assign validated object to `pageSchema`
- **Local runtime tested:** No — docs-only sprint
- **Reason if not tested:** No source changes

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `959547a`
- **Commit message:** `docs(platform): plan draft save api architecture`
- **Follow-up commits, if any:** `aad521e` — `docs(platform): note Sprint 168 push in report`
- **Pushed to main:** Yes (`959547a`, `aad521e`)

## 10. Remaining Caveats / Follow-Up

- Save UI and dirty state still unimplemented.
- 409 conflict detection deferred.
- Site `updatedAt` not bumped on page save in v1.

## 11. Recommended Sprint 169

**AtlasFront Sprint 169 — Draft Save API Scaffold**

**Reason:** Sprint 147 + 168 define a clear PUT contract, auth flow, validation reuse (`parsePageSchemaJson`), and `PageDraft.update` shape. Implement the API first without save button so it can be tested with HTTP before wiring `EditorDraftWorkspace` client state in Sprint 170.
