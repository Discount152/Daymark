# AtlasFront Sprint 167 Report — App Site List Scaffold

## 1. Preflight

- **Starting commit:** `113b346` — `fix(platform): default sign-in destination to app`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, Prisma schema/migrations, `auth.ts`, `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/sign-in`, persisted editor modules, onboarding helper, hub docs
- **Docs inspected:** Sprint 166/165/164 reports and planning, ownership/persistence docs, hub docs
- **Current official docs checked:** Auth.js `auth()`; Prisma `findMany` / `select` / `orderBy`; Next.js App Router server components; `Button` `href` pattern (project convention)
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Implementation

- Updated **`/app`** to **`prisma.site.findMany`** for **`ownerUserId = session.user.id`**, ordered by **`updatedAt` desc**.
- **Empty state:** honest copy + **Start a first site** → `/app/sites/new`.
- **Owned sites:** minimal list (name, status, updated date) + **Open editor** → `/app/sites/[siteId]/editor`.
- **Create another site** link when sites exist.
- **Sign-out** preserved; **no PageDraft** query on `/app`.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| None | Site list implemented in existing `/app` page only |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/app/app/page.tsx` | Owned-site query, empty/list UI, editor + create links |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/app-site-list-scaffold-report.md` | Sprint 167 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 167 complete; Sprint 168 pointer |
| `docs/start-here.md` | Site list status |
| `docs/documentation-map.md` | Sprint 167 entry |
| `docs/framework-backlog.md` | Site list done |
| `docs/public-usage-matrix.md` | `/app` site list row |
| `docs/core-boundary.md` | Sprint 167 note |
| `docs/first-site-onboarding-scaffold-report.md` | Sprint 167 outcome |
| `docs/minimal-signed-in-landing-scaffold-report.md` | Historical note |

## 7. App Site List Areas Covered

### Owned Site Query

- `prisma.site.findMany({ where: { ownerUserId }, select: { id, name, description, status, homePageId, createdAt, updatedAt }, orderBy: { updatedAt: "desc" } })`.

### Empty State

- Copy: "No sites are connected here yet." + **Start a first site** → `/app/sites/new`.

### Owned-Site List

- One card per site: name, optional description, status + updated timestamp.

### Editor Links

- **Open editor** → `/app/sites/${site.id}/editor` per site.

### Create Another Site Link

- **Create another site** (ghost button) → `/app/sites/new` when list non-empty.

### Sign-Out Preservation

- Existing `signOut({ redirectTo: "/sign-in" })` form unchanged.

### PageDraft Boundary

- No `PageDraft` queries on `/app`.

### No Site Creation On `/app`

- Creation remains `/app/sites/new` only.

### Runtime Result

- Signed-out `/app` → `307` → `/sign-in?callbackUrl=/app` — verified via HTTP.
- Owned/empty states require signed-in browser session.

### Source / Docs Reality

- Docs updated: `/app` lists owned sites; no dashboard/settings/save.

## 8. Guardrail Confirmation

Confirm:

- **No dashboard:** Yes
- **No analytics/recent activity:** Yes
- **No site settings:** Yes
- **No rename/delete/duplicate:** Yes
- **No template picker:** Yes
- **No multi-step wizard:** Yes
- **No business category wizard:** Yes
- **No /account route:** Yes
- **No marketing nav links:** Yes
- **No middleware/proxy route protection:** Yes
- **No protected /platform/editor:** Yes
- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No draft update API:** Yes
- **No editor persistence writes:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No editing for schema-demo:** Yes
- **No new editable section types:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonials editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No fake users:** Yes
- **No fake accounts:** Yes
- **No fake sessions:** Yes
- **No fake sites:** Yes
- **No fake drafts:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No seed scripts:** Yes
- **No real client work:** Yes
- **docs/agent-handoff.md not recreated:** Yes
- **.env not committed:** Yes
- **.cursor not committed unless justified:** Yes
- **/app preserved:** Yes
- **/app/sites/new preserved:** Yes
- **/app/sites/[siteId]/editor preserved:** Yes
- **/sign-in preserved:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **/api/auth/[...nextauth] preserved:** Yes
- **Google provider preserved:** Yes
- **Prisma adapter preserved:** Yes
- **First-site onboarding preserved:** Yes
- **Persisted editor route preserved:** Yes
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
- **build route output:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`
- **app site list checks:** Pass — `findMany`, `ownerUserId`, editor/create links, empty copy
- **forbidden PageDraft/list checks:** Pass — no PageDraft on `/app`
- **forbidden write checks:** Pass — no writes on `/app` page
- **route guardrail checks:** Pass
- **provider boundary checks:** Pass
- **fake data checks:** Pass
- **env safety checks:** `.env` gitignored; not staged
- **schema-demo preservation search:** Pass
- **platform editor preservation search:** Pass
- **existing persisted editor behavior checks:** Pass
- **agent handoff removal check:** `agent-handoff absent as expected`
- **contact/provider search:** Pass — 501 preserved

## 10. Runtime / Manual QA

- **Local Google credentials available:** Yes (`.env` present locally)
- **Postgres running:** Yes
- **Signed-out /app result:** `307` → `/sign-in?callbackUrl=/app` — **pass**
- **Empty state result:** Renders when `sites.length === 0` — **structurally verified**
- **Owned site list result:** Renders when owned rows exist — **structurally verified**
- **Persisted editor link result:** `/app/sites/${id}/editor` — **by implementation**
- **Create another site link result:** `/app/sites/new` — **by implementation**
- **Sign-out result:** Unchanged
- **Site/PageDraft creation from /app:** None
- **Site/PageDraft update/write from /app:** None
- **Issues found:** None blocking
- **Reason if not fully tested:** Signed-in list/empty browser QA requires OAuth session

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `983dd2f`
- **Commit message:** `feat(platform): scaffold app site list`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes (`983dd2f`, `f7bee38`)

## 12. Remaining Caveats / Follow-Up

- No shared app shell nav across `/app`, `/app/sites/new`, and editor routes.
- No save API — editor local edits still lost on refresh.
- No site rename/delete/settings.

## 13. Recommended Sprint 168

**AtlasFront Sprint 168 — Draft Save API Architecture Planning** — **complete** — see [`draft-save-api-architecture-planning-report.md`](draft-save-api-architecture-planning-report.md).

**Reason:** The discovery loop is complete — sign in → `/app` → list or create → persisted editor. The largest remaining product gap is honest draft persistence (hero/page-hero edits and future sections). App shell navigation can wait; save architecture should be planned before implementation so it does not collide with read-only boundaries or `/platform/editor`.
