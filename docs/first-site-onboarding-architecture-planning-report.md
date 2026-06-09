# AtlasFront Sprint 164 Report — First Site Onboarding Architecture Planning

## 1. Preflight

- **Starting commit:** `344c233` — `docs(platform): note Sprint 163 follow-up commit in report`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `pnpm-lock.yaml`, `.env.example`, `.gitignore`, `docker-compose.yml`, `prisma/schema.prisma`, `prisma/migrations/`, `src/lib/prisma.ts`, `auth.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/types/next-auth.d.ts`, `tsconfig.json`, `src/app/`, `src/app/app/page.tsx`, `src/app/sign-in/page.tsx`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, `src/platform/schema/site-schema.ts`, `src/platform/schema/page-schema.ts`, `src/platform/schema/defaults/site-schema-defaults.ts`, `src/platform/schema/defaults/page-schema-defaults.ts`, `src/platform/schema/defaults/get-site-schema-default.ts`, `src/platform/schema/defaults/site-page-collection.ts`, `src/platform/editor/read-only-editor-shell.tsx`, `src/platform/editor/editor-shell-page-preview.ts`, `src/platform/editor/editing/editor-draft-workspace.tsx`, `src/platform/builder/editable-panel/editable-hero-section-panel.tsx`, `src/platform/builder/editable-panel/editable-page-hero-section-panel.tsx`
- **Docs inspected:** `docs/minimal-signed-in-landing-scaffold-report.md`, `docs/persisted-editor-route-architecture-planning.md`, `docs/persisted-editor-route-architecture-planning-report.md`, `docs/auth-entry-route-review-navigation-boundary-planning.md`, `docs/auth-entry-ui-planning.md`, `docs/minimal-auth-entry-route-scaffold-report.md`, `docs/auth-provider-review-sign-in-boundary-report.md`, `docs/google-auth-runtime-setup-repair-report.md`, `docs/google-auth-provider-setup.md`, `docs/auth-site-ownership-architecture-planning.md`, `docs/site-page-draft-data-model-planning.md`, `docs/draft-persistence-architecture-planning.md`, `docs/draft-save-boundary-planning.md`, `docs/database-schema-architecture-planning.md`, `docs/database-storage-strategy-planning.md`, `docs/auth-provider-session-strategy-planning.md`, `docs/core-boundary.md`, `docs/public-usage-matrix.md`, `docs/framework-backlog.md`, `README.md`, `docs/start-here.md`, `docs/documentation-map.md`
- **Current official docs checked:** Next.js Server Actions / `redirect()`; Auth.js `auth()` reference; Prisma interactive transactions
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — all pass

## 2. Summary Of Planning

- Defined how a signed-in user with **zero sites** will eventually get **real `Site` + `PageDraft` rows** — without implementing routes, forms, or DB writes in Sprint 164.
- Recommended future onboarding route **`/app/sites/new`** with **site name** form, fixed **`basic-business-site`** template, and **`prisma.$transaction`** atomic create.
- Chose **editor-before-onboarding** sequencing: Sprint 165 persisted editor read-only scaffold first (manual dev row via Prisma Studio), then Sprint 166 onboarding scaffold with redirect to working editor.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/first-site-onboarding-architecture-planning.md` | Durable planning — all 20 onboarding architecture areas |
| `docs/first-site-onboarding-architecture-planning-report.md` | Sprint 164 evidence report |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 164 complete; Sprint 165 pointer |
| `docs/start-here.md` | Onboarding planning status |
| `docs/documentation-map.md` | Sprint 164 entries |
| `docs/framework-backlog.md` | Onboarding planning done; next sprint |
| `docs/public-usage-matrix.md` | Onboarding planning row |
| `docs/core-boundary.md` | Sprint 164 platform note |
| `docs/persisted-editor-route-architecture-planning.md` | `/app` state fix; Sprint 164/165 cross-refs |
| `docs/minimal-signed-in-landing-scaffold-report.md` | Sprint 164 outcome follow-up |
| `docs/site-page-draft-data-model-planning.md` | Related link to onboarding plan |
| `docs/auth-site-ownership-architecture-planning.md` | Related link |
| `docs/draft-persistence-architecture-planning.md` | Related link |

## 5. Planning Areas Covered

### First-Site Onboarding Purpose

- Persisted editor requires real DB rows; `/app` today has no sites to open.
- Onboarding bridges: sign-in → `/app` → create records → `/app/sites/[siteId]/editor` → (later) save/publish.
- Sprint 164 plans only — no implementation.

### Current State Review

- Auth works (Google, Prisma adapter, database sessions).
- `/app` protected with `auth()`; honest no-sites-yet copy.
- Prisma `Site` / `PageDraft` models exist; **zero** `prisma.site` / `prisma.pageDraft` in `src/`.
- No onboarding, persisted editor, save API, middleware, seed scripts, or fake data.

### Route Boundary Options

- Evaluated `/app`, `/app/new`, `/app/sites/new`, `/app/onboarding`, `/app/start`.
- **Recommendation:** `/app/sites/new` — clear intent, app namespace, aligns with editor URL.

### Entry Point From `/app`

- Zero sites: empty state + **Start first site** → `/app/sites/new` (future).
- One+ sites: site list later.
- `/app` remains static until list or onboarding scaffold sprint.

### Template / Seed Source Boundary

- Source: `basic-business-site` from `SITE_SCHEMA_DEFAULTS`.
- Deep copy via `clonePageSchema` / `structuredClone`; never mutate seed files.
- Preserve page/section IDs; catalog id ≠ `Site.id`.

### SiteRecord Creation Shape

- New cuid `Site.id`; `ownerUserId` from `auth()`; `name` from form; `homePageId` from copy; `status: DRAFT`.
- `siteSchema` JSON = shell + page stubs (id, title, slug only).

### PageDraft Creation Shape

- One row per seed page (2 for basic-business-site).
- Full `pageSchema` JSON; `pageId` = `PageSchema.id`; `updatedByUserId` + `lastSavedAt` at creation.

### Transaction Boundary

- Single `prisma.$transaction` — Site + all PageDrafts or rollback.
- No partial site without drafts.

### Auth / Ownership Boundary

- Server `auth()` only; `ownerUserId` never from client.
- Editor ownership check per Sprint 162 (`notFound()` for non-owner).

### Minimal Form Boundary

- v1: **site name** only; hidden default template.
- Server Action submit; no wizard.

### Template Choice Boundary

- One template first (`basic-business-site`); picker deferred.

### Redirect After Creation

- Steady state: `/app/sites/[siteId]/editor?page=<homePageId>`.
- **Do not** ship creation UI without real destination.
- Sequencing: editor read scaffold (165) before onboarding create (166).

### Data Validation Boundary

- Server: site name trim/length; template exists; schema shape before insert.
- Save/publish validation deferred.

### Duplicate / Repeated Onboarding Boundary

- `/app/sites/new` remains valid for additional sites.
- Empty state only when owned count = 0.

### `/app` Landing Integration

- Future: `prisma.site.findMany({ ownerUserId })` for list vs empty state.
- Not in Sprint 164/165.

### Persisted Editor Dependency

- Editor loads Site + PageDraft created by onboarding; no auto-create on editor visit.

### Save API Boundary

- Initial PageDraft insert = onboarding bootstrap, not save API.
- Save/autosave remain later sprints.

### Security / Privacy Boundary

- No client `ownerUserId`; `notFound()` for IDOR; no secrets in docs.

### First Implementation Scope Preview

- **Sprint 165:** Persisted editor read-only scaffold; manual Prisma Studio test row.
- **Sprint 166:** `/app/sites/new` + transaction + redirect to editor.

### Deferrals

- Implementation, template picker, dashboard, site list, save API, publish, billing, teams, CMS, DnD — all deferred.

## 6. Guardrail Confirmation

Confirm:

- **No onboarding implementation:** Yes
- **No /app/sites/new route:** Yes
- **No /app/onboarding route:** Yes
- **No /app/start route:** Yes
- **No Site creation:** Yes
- **No PageDraft creation:** Yes
- **No Prisma Site/PageDraft app queries:** Yes
- **No Prisma seed scripts:** Yes
- **No fake sites:** Yes
- **No fake drafts:** Yes
- **No dashboard:** Yes
- **No site list:** Yes
- **No template picker:** Yes
- **No /account route:** Yes
- **No auth nav links:** Yes
- **No middleware/proxy route protection:** Yes
- **No protected /platform/editor:** Yes
- **No /app/sites/[siteId]/editor:** Yes
- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No API save route:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No editor persistence:** Yes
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

## 7. Verification Results

- **git status:** Clean except new docs; `.cursor/` untracked
- **prisma validate:** Pass
- **prisma generate:** Not re-run (validate + build sufficient)
- **prisma migrate status:** 1 migration; database schema up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/app`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`
- **planning guardrail checks:** Pass — no `prisma.site`/`prisma.pageDraft` in `src/`; only seed copy strings in defaults/docs
- **route guardrail checks:** Pass — no `/account`, dashboard, middleware, save/draft API in source
- **provider boundary checks:** Pass — Google only; no fake users/sessions in `auth.ts`/`src`
- **fake data checks:** Pass — no seed scripts or fake site/draft creation in `prisma`/`src`
- **env safety checks:** `.env` exists locally; gitignored; not staged
- **schema-demo preservation search:** Pass — no auth/persistence/editable inputs in schema-demo
- **existing editor behavior preservation search:** Pass — selection, tree, panels, editable scaffolds present
- **agent handoff removal check:** `agent-handoff absent as expected`
- **contact/provider search:** Pass — 501 `CONTACT_DELIVERY_NOT_CONFIGURED`; no provider SDK in `package.json`

## 8. Runtime / Docs Check Notes

- **Official docs checked:** Next.js Server Actions + `redirect()`; Auth.js `auth()`; Prisma `$transaction`
- **Auth/session notes:** `session.user.id` is the sole source for `ownerUserId` and `updatedByUserId`; unsigned routes redirect with `callbackUrl`
- **Prisma transaction notes:** Interactive transaction wraps Site create + PageDraft `createMany`; failure rolls back entire operation
- **Next.js future form/action/route notes:** Prefer Server Action on `/app/sites/new` over public POST; `redirect()` after successful create
- **Local runtime tested:** No — docs-only sprint; build verification sufficient
- **Reason if not tested:** No source or route changes; planning-only scope

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `5bcc28d`
- **Commit message:** `docs(platform): plan first site onboarding architecture`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes (`5bcc28d`)

## 10. Remaining Caveats / Follow-Up

- `/app` still has no **Start first site** link — waits for onboarding or editor scaffold sprint.
- Sprint 165 dev testing may use **one manual** Site + PageDraft row in Prisma Studio — not a repo seed script.
- `siteSchema.pages` stub vs full-page duplication policy follows Sprint 145 — implementation must strip sections from site JSON on insert.
- Post-login default from `/sign-in` still `/` unless `callbackUrl` set.

## 11. Recommended Sprint 165

**AtlasFront Sprint 165 — Persisted Editor Route Read-Only Scaffold**

**Reason:** Onboarding that creates Site + PageDraft rows without a working editor destination is an honest dead-end. Sprint 162 already designed `/app/sites/[siteId]/editor` read/load-first. Proving the DB load path with one manual dev row (Prisma Studio) validates ownership gates and `ReadOnlyEditorShell` reuse before adding creation complexity. Sprint 166 can then ship `/app/sites/new` with a real redirect to a working editor — no imaginary success message.
