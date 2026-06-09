# AtlasFront Sprint 162 Report — Persisted Editor Route Architecture Planning

## 1. Preflight

- **Starting commit:** `c9d95bb` — `docs(platform): plan Sprint 161 auth entry route review + destination roadmap`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `auth.ts`, `src/app/sign-in/page.tsx`, `src/app/platform/editor/page.tsx`, `src/platform/editor/read-only-editor-shell.tsx`, `src/platform/editor/editor-shell-page-preview.ts`, `src/platform/editor/editing/editor-draft-workspace.tsx`, `src/platform/editor/layout-tree/get-editor-layout-tree.ts`, `src/platform/rendering/*`, `src/platform/schema/**`, `prisma/schema.prisma`, `src/lib/prisma.ts`, `src/app/api/auth/[...nextauth]/route.ts`
- **Docs inspected:** `auth-entry-route-review-navigation-boundary-planning.md`, `auth-site-ownership-architecture-planning.md`, `site-page-draft-data-model-planning.md`, `draft-persistence-architecture-planning.md`, `draft-save-boundary-planning.md`, `database-schema-architecture-planning.md`, `editor-shell-architecture-planning.md`, `core-boundary.md`, hub docs
- **Current official docs checked:** Next.js dynamic routes, `notFound()`, `redirect()`; Auth.js `auth()` in App Router
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — all pass

## 2. Summary Of Planning

- Designed **`/app/sites/[siteId]/editor`** as the canonical authenticated persisted editor: `?page=` / `?section=` reuse, per-route `auth()` + owner check, Prisma `Site`/`PageDraft` load path.
- **`/platform/editor` stays public** on static seeds — no Prisma, no auth coupling.
- **Read-only-first** for Sprint 165 scaffold: load/render DB drafts; no save API or write-back until later sprints.
- **Recommend Sprint 163 — Minimal Signed-In Landing (`/app`)** before editor scaffold.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/persisted-editor-route-architecture-planning.md` | Durable Sprint 162 persisted editor architecture |
| `docs/persisted-editor-route-architecture-planning-report.md` | Sprint 162 evidence report |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 162 complete; Sprint 163 pointer |
| `docs/start-here.md` | Persisted editor planning status |
| `docs/documentation-map.md` | Sprint 162 entries |
| `docs/framework-backlog.md` | Sprint 162 row + footer |
| `docs/public-usage-matrix.md` | Persisted editor planning row |
| `docs/auth-entry-route-review-navigation-boundary-planning.md` | Sprint 162 outcome cross-reference |
| `docs/auth-provider-session-strategy-planning.md` | Sprint 162/163 alignment |
| `docs/core-boundary.md` | Sprint 162 note |

## 5. Architecture Areas Covered

### Route Shape

- `/app/sites/[siteId]/editor` with optional `?page=` and `?section=`; planned file `src/app/app/sites/[siteId]/editor/page.tsx`; `robots: noindex`.

### Auth + Ownership Gate

- `auth()` → redirect to `/sign-in?callbackUrl=...` if unsigned; `prisma.site.findFirst({ id, ownerUserId })` → `notFound()` if missing/non-owned.

### Data Loading Path

- Parse `Site.siteSchema` and `PageDraft.pageSchema` JSON into existing types; resolve page from `?page=` or `homePageId`; feed `ReadOnlyEditorShell`.

### Read-Only-First Boundary

- Sprint 165 loads/renders only; local `useState` edits allowed in memory; no save button or API until Sprints 166–167.

### Edge States

- Unsigned redirect; non-owner 404; missing PageDraft honest empty state; no auto-create; zero-site users handled at future `/app` landing.

### Reuse Strategy

- Reuse `ReadOnlyEditorShell`, `EditorDraftWorkspace`, `getEditorLayoutTree`, section selection, render registry; new `resolvePersistedEditorPagePreview` + `requireSiteOwner`; parameterize `editorBasePath` (small refactor).

### Route Protection Sequencing

- Per-route gate in Sprint 165; optional `/app` layout auth in Sprint 163; middleware deferred.

### Open Questions / Risks

- Beta `next-auth`, JSON parsing, local-edit confusion, schema/draft drift, runtime Postgres requirement — mitigations documented.

### Deferrals

- Save API, persistence wiring, onboarding implementation, publish, middleware, nav links, auto record creation.

## 6. Guardrail Confirmation

Confirm:

- **No `/app` route implemented:** Yes
- **No `prisma.site` / `prisma.pageDraft` in `src/`:** Yes
- **No middleware/route protection:** Yes
- **No save/draft API:** Yes
- **No persistence wiring:** Yes
- **No automatic Site/PageDraft creation:** Yes
- **No onboarding implementation:** Yes
- **No fake users/sites/drafts:** Yes
- **No schema-demo editing/persistence/auth:** Yes
- **No new editable section types:** Yes
- **No new providers:** Yes
- **docs/agent-handoff.md not recreated:** Yes
- **.env not committed:** Yes
- **.cursor not committed unless justified:** Yes — untracked only
- **`/platform/editor` preserved:** Yes
- **`/platform/schema-demo` preserved:** Yes
- **`/sign-in` preserved:** Yes
- **`/api/auth/[...nextauth] preserved:** Yes
- **Google provider preserved:** Yes
- **Editable hero/page-hero scaffolds preserved:** Yes
- **Selection/preview feedback preserved:** Yes
- **Panel layout order preserved:** Yes
- **Static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 7. Verification Results

- **git status:** Clean except untracked `.cursor/` and Sprint 162 doc changes before commit
- **prisma validate:** Pass
- **prisma migrate status:** Not re-run (validate + build sufficient)
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]` — **no `/app` route**
- **guardrail greps:** No `/app/sites`, no `prisma.site`/`pageDraft` in `src/`, no middleware, no save API
- **provider boundary checks:** Pass
- **agent handoff removal check:** Pass

## 8. Runtime / Docs Check Notes

- **Official docs checked:** Next.js dynamic routes, `redirect`, `notFound`; Auth.js `auth()` reference
- **Local runtime tested:** No — docs-only planning sprint
- **Reason if not tested:** No source changes; design verified against existing editor/auth/prisma source

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `3484c82`
- **Commit message:** `docs(platform): plan persisted editor route architecture`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes

## 10. Remaining Caveats / Follow-Up

- Sprint 165 requires a **real** Site + PageDraft row for manual testing — no fake seed script; onboarding or Prisma Studio only.
- `ReadOnlyEditorShell` needs a small `editorBasePath` prop refactor before persisted tree links work.
- Users with no sites need Sprint 163 `/app` landing before the editor route is reachable in product flow.

## 11. Recommended Sprint 163

**AtlasFront Sprint 163 — Minimal Signed-In Landing (`/app`)**

**Reason:** Persisted editor architecture is designed. The next smallest step is a protected `/app` landing (identity + "no sites yet") that establishes the `/app` namespace and `auth()` pattern before building `/app/sites/[siteId]/editor` in Sprint 165.
