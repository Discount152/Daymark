# AtlasFront Sprint 165 Report — Persisted Editor Route Read-Only Scaffold

## 1. Preflight

- **Starting commit:** `a175901` — `docs(platform): fix Sprint 164 report commit hash`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `pnpm-lock.yaml`, `.env.example`, `.gitignore`, `docker-compose.yml`, `prisma/schema.prisma`, `prisma/migrations/`, `src/lib/prisma.ts`, `auth.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/types/next-auth.d.ts`, `tsconfig.json`, `src/app/app/page.tsx`, `src/app/sign-in/page.tsx`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, schema types/defaults, editor shell/workspace, layout tree, section selection, editable panels, renderers
- **Docs inspected:** Sprint 164 onboarding planning, Sprint 162 persisted editor planning, auth/ownership/persistence chain, hub docs
- **Current official docs checked:** Auth.js `auth()` / App Router integration; Next.js dynamic routes (`params` Promise); `redirect()` / `notFound()`; Prisma `findFirst` / `findUnique` and `Json` fields
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck` — all pass

## 2. Summary Of Implementation

- Added authenticated persisted editor route **`/app/sites/[siteId]/editor`** — server-rendered, read/load only.
- **Signed-out** users redirect to **`/sign-in?callbackUrl=<encoded-relative-path>`** including `?page=` / `?section=` query preservation.
- **Ownership gate:** `prisma.site.findFirst({ id, ownerUserId })` — missing or non-owned → **`notFound()`**.
- Loads **`Site.siteSchema`** and **`PageDraft.pageSchema`** JSON with lightweight guards; missing draft shows honest message (no auto-create).
- Reuses **`ReadOnlyEditorShell`** with **`editorBasePath`** prop so layout tree links target persisted route; **`/platform/editor`** unchanged.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/app/app/sites/[siteId]/editor/page.tsx` | Persisted editor route entry — auth, ownership, preview resolve, shell render |
| `src/platform/editor/persisted-editor/require-site-owner.ts` | `auth()` + owner-scoped Site load; redirect / notFound |
| `src/platform/editor/persisted-editor/persisted-editor-schema-guards.ts` | Minimal `SiteSchema` / `PageSchema` JSON guards |
| `src/platform/editor/persisted-editor/persisted-editor-page-preview.ts` | DB-backed preview resolver parallel to static seed resolver |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/editor/read-only-editor-shell.tsx` | Optional `editorBasePath`; persisted top-bar copy |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | `editorBasePath`, `missingDraftMessage`, persisted preview copy |
| `src/platform/editor/editor-shell-page-preview.ts` | Extended preview result type for persisted fields |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/persisted-editor-route-read-only-scaffold-report.md` | Sprint 165 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 165 complete; Sprint 166 pointer |
| `docs/start-here.md` | Persisted editor status |
| `docs/documentation-map.md` | Sprint 165 entry |
| `docs/framework-backlog.md` | Persisted editor scaffold done |
| `docs/public-usage-matrix.md` | Persisted editor row |
| `docs/core-boundary.md` | Sprint 165 note |
| `docs/persisted-editor-route-architecture-planning.md` | Sprint 165 complete; `/app/sites/[siteId]/editor` exists |
| `docs/first-site-onboarding-architecture-planning.md` | Sprint 165 complete cross-ref |

## 7. Persisted Editor Read-Only Areas Covered

### Route Shape

- `src/app/app/sites/[siteId]/editor/page.tsx` — dynamic `[siteId]` segment under `/app`.
- Supports `?page=<pageId>` and `?section=<sectionId>` (same semantics as platform editor).
- `robots: { index: false, follow: false }` via `generateMetadata`.

### Signed-Out Redirect

- `requireSiteOwner` calls `auth()`; no session → `redirect(/sign-in?callbackUrl=...)`.
- Callback built server-side from `siteId` + current query params only (relative internal path).
- Verified: `GET /app/sites/fake-site-id/editor` → `307` → `/sign-in?callbackUrl=%2Fapp%2Fsites%2Ffake-site-id%2Feditor`.
- Verified with query: `callbackUrl` encodes `%3Fpage%3D...%26section%3D...`.

### Auth / Ownership Gate

- `requireSiteOwner(siteId, callbackUrl)` — `findFirst` where `id` + `ownerUserId === session.user.id`.
- Missing or non-owned → `notFound()` (404, no leak).

### Site Loading

- Owned `Site` row loaded after ownership check.
- `siteSchema` parsed via `parseSiteSchemaJson`; malformed → `notFound()`.
- `homePageId` from Prisma column overrides JSON for resolution consistency.

### PageDraft Loading

- `prisma.pageDraft.findUnique({ siteId_pageId: { siteId, pageId } })` — scoped by site + page.
- No lookup by `pageId` alone.

### JSON Guard / Invalid Schema Behavior

- `parseSiteSchemaJson` — requires id, name, homePageId, pages array (stubs OK; sections optional).
- `parsePageSchemaJson` — requires id, title, slug, sections array for renderable drafts.
- Invalid site JSON → route `notFound()`.
- Invalid draft JSON → honest `missingDraftMessage` in shell.

### Missing Draft / Invalid Page Behavior

- No `PageDraft` row → message: `No saved draft for page "..." yet.` — shell renders, no auto-create.
- Unknown `?page=` → fallback home + `invalidPageMessage` (mirrors platform editor).
- No silent fallback without message.

### Editor Shell Reuse

- `ReadOnlyEditorShell`, `EditorDraftWorkspace`, `SchemaPageRenderer`, `EditorLayoutTree`, builder panels, section selection — unchanged render path.
- Persisted copy: "Loaded from your saved draft · … Not saved to database".

### Route Base Path / Tree Links

- `editorBasePath` prop on `ReadOnlyEditorShell` (default `/platform/editor`).
- Passed to `getEditorLayoutTree` and `EditorDraftWorkspace` / `SchemaPreviewShell`.
- Persisted route passes `/app/sites/${siteId}/editor`.

### Local Draft Boundary

- Hero/page-hero local `useState` edits remain; copy states temporary / not saved to database.
- No save button.

### No Save / Publish Boundary

- No create/update/delete on Site/PageDraft from route.
- No save API, autosave, publish, or draft write routes.

### Onboarding / Auto-Creation Boundary

- No `/app/sites/new`, onboarding, or automatic record repair.

### Runtime Result

- Build includes `/app/sites/[siteId]/editor`.
- Signed-out redirect verified via HTTP.
- Signed-in owned-site browser QA: local manual row available after one-off local DB insert (not committed); requires Google sign-in session.

### Source / Docs Reality

- Docs updated: persisted route exists, read-only, `/platform/editor` still public static-seed.

## 8. Guardrail Confirmation

Confirm:

- **No /app/sites/new route:** Yes
- **No /app/onboarding route:** Yes
- **No /app/start route:** Yes
- **No Site creation in app code:** Yes
- **No PageDraft creation in app code:** Yes
- **No Prisma seed scripts:** Yes
- **No fake sites in source:** Yes
- **No fake drafts in source:** Yes
- **No dashboard:** Yes
- **No site list:** Yes
- **No template picker:** Yes
- **No /account route:** Yes
- **No auth nav links:** Yes
- **No middleware/proxy route protection:** Yes
- **No protected /platform/editor:** Yes
- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No API save route:** Yes
- **No draft write API:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No editor persistence writes:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No wizard UI:** Yes
- **No editing for schema-demo:** Yes
- **No new editable section types:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonials editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No real client work:** Yes
- **docs/agent-handoff.md not recreated:** Yes
- **.env not committed:** Yes
- **.cursor not committed unless justified:** Yes
- **/app preserved:** Yes
- **/sign-in preserved:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **/api/auth/[...nextauth] preserved:** Yes
- **Google provider preserved:** Yes
- **Prisma adapter preserved:** Yes
- **Editable hero scaffold preserved:** Yes
- **Editable page-hero scaffold preserved:** Yes
- **Existing page selection preserved:** Yes
- **Existing section selection preserved:** Yes
- **Existing selected preview feedback preserved:** Yes
- **Existing selected panel highlight/context preserved:** Yes
- **Existing panel layout order preserved:** Yes
- **Existing static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 9. Verification Results

- **git status:** Source + docs changes; `.cursor/` untracked
- **prisma validate:** Pass
- **prisma generate:** Pass (via build)
- **prisma migrate status:** Up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/app`, `/app/sites/[siteId]/editor`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`
- **persisted route checks:** Pass — route, `requireSiteOwner`, `editorBasePath`, Prisma load present
- **no-write guardrail checks:** Pass — no create/upsert/update/save in `src/app/app` or persisted editor modules
- **route guardrail checks:** Pass
- **provider boundary checks:** Pass
- **fake data checks:** Pass — no seed scripts in repo
- **env safety checks:** `.env` gitignored; not staged
- **schema-demo preservation search:** Pass
- **platform editor preservation search:** Pass — static seed path unchanged
- **existing editor behavior preservation search:** Pass
- **agent handoff removal check:** `agent-handoff absent as expected`
- **contact/provider search:** Pass — 501 preserved

## 10. Runtime / Manual QA

- **Local Google credentials available:** Yes (`.env` present locally)
- **Postgres running:** Yes (`localhost:5433`)
- **Signed-out persisted editor result:** `307` redirect to `/sign-in?callbackUrl=%2Fapp%2Fsites%2Ffake-site-id%2Feditor` — **pass**
- **Missing site result:** Not curl-tested (requires signed-in session cookie); code path returns `notFound()` via `findFirst` miss — **structurally verified**
- **Non-owned site result:** Same as missing — `notFound()` when `ownerUserId` mismatch — **structurally verified**
- **Owned site test data available:** Yes — one local manual row inserted for QA only (not committed; deleted one-off script; not a repo seed)
- **Owned site editor result:** Browser sign-in required; local row `siteId` available for human QA at `/app/sites/<id>/editor`
- **?page result:** Callback encoding verified signed-out; signed-in behavior follows platform editor resolution rules
- **?section result:** Section selection resolver reused; callback encoding verified
- **Missing draft result:** Code path returns `missingDraftMessage` without auto-create — **structurally verified**
- **Local edit temporary/not-saved behavior:** Copy updated for persisted mode; same `useState` scaffold as platform editor
- **Site/PageDraft auto-creation:** None from route visits
- **Site/PageDraft update/write behavior:** None from route visits
- **Issues found:** None blocking
- **Reason if not fully tested:** Signed-in E2E requires OAuth browser session; unsigned redirect and build verification complete

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `bd192ac`
- **Commit message:** `feat(platform): scaffold persisted editor read route`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes (`bd192ac`, `3c1c362`)

## 12. Remaining Caveats / Follow-Up

- `/app` still has no link to persisted editor or site list.
- Multi-page persisted sites need a `PageDraft` per page — missing pages show honest message.
- Signed-in browser QA of owned-site render recommended with local manual row.
- Save API and onboarding remain Sprint 166+.

## 13. Recommended Sprint 166

**AtlasFront Sprint 166 — First Site Onboarding Scaffold** — **complete** — see [`first-site-onboarding-scaffold-report.md`](first-site-onboarding-scaffold-report.md).

**Reason:** Persisted editor read path is implemented — auth redirect, ownership gate, DB load, shell reuse, and `editorBasePath` work. Sprint 164 planned `/app/sites/new` + transactional Site/PageDraft creation with redirect to this route. Onboarding is the natural next step so users do not depend on manual Prisma Studio rows.

## 14. Sprint 168 follow-up

**AtlasFront Sprint 168 — Draft Save API Architecture Planning** — **complete** — see [`draft-save-api-architecture-planning-report.md`](draft-save-api-architecture-planning-report.md).

Persisted editor remains read/load only; local hero/page-hero edits still do not save. Sprint 168 planned `PUT /api/sites/[siteId]/pages/[pageId]/draft` for Sprint 169 implementation.

## 15. Sprint 169 follow-up

**AtlasFront Sprint 169 — Draft Save API Scaffold** — **complete** — see [`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md).

`PUT /api/sites/[siteId]/pages/[pageId]/draft` now exists with auth, ownership, and PageDraft update. **Sprint 170 — Editor Save UI wired** — see [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md). Persisted editor has Save draft UI, dirty state, and PUT `fetch`; `/platform/editor` unchanged; no autosave or publish.
