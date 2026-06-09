# AtlasFront Sprint 169 Report — Draft Save API Scaffold

## 1. Preflight

- **Starting commit:** `7d32315` — `docs(platform): fix Sprint 168 report follow-up commit note`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, Prisma schema, `auth.ts`, `/app` routes, persisted editor stack, `persisted-editor-schema-guards.ts`, onboarding helper, contact API pattern
- **Docs inspected:** `draft-save-api-architecture-planning.md`, Sprint 165–168 reports, ownership/data-model docs, hub docs
- **Current official docs checked:** Next.js Route Handlers, `Response.json()`, dynamic `params` Promise, Auth.js `auth()` in route handlers, Prisma `findFirst`/`findUnique`/`update`, Prisma Json fields
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Implementation

- Implemented **`PUT /api/sites/[siteId]/pages/[pageId]/draft`** — first authenticated PageDraft save boundary.
- Route uses **`auth()`**, owned **`Site`** lookup, **`site.siteSchema.pages`** membership, existing **`PageDraft`** row, **`parsePageSchemaJson`** validation, content **warnings**, and **`pageDraft.update`** only.
- Returns **401/404/400/200 JSON** per Sprint 168 contract; **409 conflict deferred**.
- **No save button**, **no dirty state**, **no editor fetch wiring**, **no `/platform/editor` changes**.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts` | PUT draft save API — auth, ownership, validation, update |
| `src/platform/editor/persisted-editor/draft-save-content-warnings.ts` | Lightweight content warnings (hero/page-hero empty text, unknown section types) |

## 4. Source Files Updated

None.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/draft-save-api-scaffold-report.md` | Sprint 169 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 169 complete; API route; Sprint 170 pointer |
| `docs/start-here.md` | Save API scaffold status |
| `docs/documentation-map.md` | Sprint 169 scaffold report entry |
| `docs/framework-backlog.md` | Save API scaffold done |
| `docs/public-usage-matrix.md` | PUT route shipped row |
| `docs/core-boundary.md` | Sprint 169 API note |
| `docs/draft-save-api-architecture-planning.md` | Sprint 169 implemented note |
| `docs/draft-save-boundary-planning.md` | Sprint 169 cross-ref |
| `docs/draft-persistence-architecture-planning.md` | Related link |
| `docs/persisted-editor-route-read-only-scaffold-report.md` | Save API exists; editor UI not wired |

## 7. Draft Save API Areas Covered

### Route Shape

- `PUT /api/sites/[siteId]/pages/[pageId]/draft` at `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`.

### HTTP Methods

- **PUT only** — no GET/POST/PATCH/DELETE on draft save route.

### Auth Boundary

- `const session = await auth()`; missing `session.user.id` → **401** `{ code: "unauthenticated" }`.

### Ownership Boundary

- `prisma.site.findFirst({ where: { id: siteId, ownerUserId: session.user.id } })`; missing → **404** `{ code: "not_found" }`.

### Page Belongs To Site Boundary

- `parseSiteSchemaJson(site.siteSchema)`; `pageId` must exist in `siteSchema.pages[]`; else **404**.

### PageDraft Lookup

- `prisma.pageDraft.findUnique({ where: { siteId_pageId: { siteId, pageId } } })`; missing → **404**. No upsert.

### Request Body Parsing

- Safe JSON parse; requires `pageSchema`; accepts optional `clientLastKnownSavedAt` (ignored v1).

### PageSchema Validation

- Reuses `parsePageSchemaJson`; requires `pageSchema.id === pageId` (URL); malformed → **400** `{ code: "invalid_payload" }`.

### Draft Content Warnings

- `collectDraftSaveContentWarnings` — empty hero/page-hero title/description, unknown section types; included in 200 response when present; do not block save.

### Database Update

- `prisma.pageDraft.update` — `pageSchema`, `lastSavedAt`, `updatedByUserId` only.

### Success Response

- **200** `{ status: "saved", pageId, lastSavedAt, updatedByUserId, warnings? }`.

### Error Responses

- **401** unauthenticated; **404** not_found; **400** invalid_payload; **500** server_error on incomplete metadata.

### No Editor UI Wiring

- `EditorDraftWorkspace`, persisted editor page, `ReadOnlyEditorShell` unchanged — no fetch, save button, or dirty state.

### `/platform/editor` Boundary

- Unchanged — public static seed; no save API calls.

### No Publish / Route Generation

- No publish, PublishedSnapshot, or route generation.

### Runtime Result

- Unauthenticated PUT returns **401 JSON** (verified via curl). Authenticated 404/400/200 require OAuth session cookies — not curl-tested; code paths implemented per Sprint 168 plan.

### Source / Docs Reality

- PUT route exists and is listed in build output; editor UI still local-only; docs updated.

## 8. Guardrail Confirmation

All guardrails confirmed — API only; no save UI, autosave, publish, PageDraft create/upsert/delete, Site update, or editor wiring.

## 9. Verification Results

- **git status:** Source + docs changes; `.cursor/` untracked
- **prisma validate:** Pass
- **prisma generate:** Pass (via build)
- **prisma migrate status:** Up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/api/sites/[siteId]/pages/[pageId]/draft`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`
- **save API route checks:** Pass — PUT, `auth()`, ownership, `pageDraft.update`, `parsePageSchemaJson`, `Response.json`
- **no-UI guardrail checks:** Pass — no save UI/dirty state/fetch in editor
- **forbidden save-scope checks:** Pass — no create/upsert/delete in API route
- **API method checks:** Pass — PUT only under `src/app/api/sites`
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

## 10. Runtime / Manual QA

- **Local Google credentials available:** Yes (`.env` present locally)
- **Postgres running:** Yes (`localhost:5433`, migrate status up to date)
- **Unauthenticated PUT result:** **401** — `{"status":"error","code":"unauthenticated","message":"You must be signed in to save this draft."}`
- **Missing/non-owned site result:** Not curl-tested — requires authenticated session cookie; returns 401 without session before ownership check
- **Invalid payload result:** Not curl-tested with auth — unauthenticated requests return 401 first
- **Page ID mismatch result:** Not curl-tested with auth — same blocker
- **Successful save test data available:** Yes — DB site `cmq52cign0001ugog1g3i6aqe`, page `page-basic-business-home`
- **Successful save result:** Not HTTP-tested — OAuth database session cookie not exported to curl
- **PageDraft pageSchema update result:** Not HTTP-tested — deferred to authenticated manual QA in Sprint 170 wiring
- **lastSavedAt update result:** Not HTTP-tested
- **updatedByUserId update result:** Not HTTP-tested
- **Warning response result:** Code path implemented; not HTTP-tested
- **No UI change result:** Structurally verified — no editor UI source changes
- **Site/PageDraft create/upsert/delete behavior:** Verified absent from save route
- **Issues found:** None blocking
- **Reason if not fully tested:** Auth.js database sessions require browser OAuth cookies; unauthenticated 401 verified; authenticated E2E deferred honestly

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `9fa5780`
- **Commit message:** `feat(platform): scaffold draft save api`
- **Follow-up commits, if any:** `de9069b` — `docs(platform): note Sprint 169 push in report`
- **Pushed to main:** Yes (`9fa5780`, `de9069b`)

## 12. Remaining Caveats / Follow-Up

- ~~Editor still does not call save API~~ — **Sprint 170 wired** Save draft UI + dirty state + PUT `fetch` on persisted editor ([`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md)); `/platform/editor` unchanged.
- ~~Authenticated HTTP save E2E not curl-verified~~ — **Sprint 171 browser E2E verified** via persisted editor UI — see [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md).
- 409 conflict detection still deferred.

## 13. Recommended Sprint 170

**AtlasFront Sprint 170 — Editor Save UI And Dirty State Scaffold** — **complete** — see [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md).

**Reason:** PUT route is implemented per Sprint 168 contract; unauthenticated behavior verified; build includes the API route. Sprint 170 wired `EditorDraftWorkspace` with save button, dirty state, and `fetch` to the API on persisted editor only.
