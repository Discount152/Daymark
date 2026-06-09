# AtlasFront Sprint 166 Report — First Site Onboarding Scaffold

## 1. Preflight

- **Starting commit:** `1bec4e2` — `docs(platform): note Sprint 165 push in report`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, Prisma schema/migrations, `auth.ts`, `/app`, `/app/sites/[siteId]/editor`, persisted editor modules, schema defaults (`basic-business-site`), `clone-page-schema`, editor shell chain, hub docs
- **Docs inspected:** Sprint 164/165 planning and reports, ownership/persistence docs, hub docs
- **Current official docs checked:** Auth.js `auth()`; Next.js Server Actions + `redirect()`; Prisma `create` / `createMany` / `$transaction` / `Json` fields
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Implementation

- Added protected **`/app/sites/new`** — minimal site name form for signed-in users.
- **Server Action** creates **Site + PageDraft rows** from **`basic-business-site`** default in **`prisma.$transaction`**.
- **`ownerUserId`** and **`updatedByUserId`** from **`session.user.id`** only — never from client.
- **`Site.siteSchema`** persisted as shell with page stubs; full **`PageSchema`** in each **PageDraft**.
- Success → **`redirect(/app/sites/[siteId]/editor)`**.
- **`/app`** updated with honest copy + **Start a first site** link (no site list).

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/app/app/sites/new/page.tsx` | Protected create-site route + Server Action |
| `src/platform/onboarding/create-first-site.ts` | Validation, template copy, transactional create |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/app/app/page.tsx` | Start-a-first-site link + honest copy |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/first-site-onboarding-scaffold-report.md` | Sprint 166 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 166 complete; Sprint 167 pointer |
| `docs/start-here.md` | Onboarding status |
| `docs/documentation-map.md` | Sprint 166 entry |
| `docs/framework-backlog.md` | Onboarding scaffold done |
| `docs/public-usage-matrix.md` | `/app/sites/new` row |
| `docs/core-boundary.md` | Sprint 166 note |
| `docs/first-site-onboarding-architecture-planning.md` | Sprint 166 complete |
| `docs/persisted-editor-route-read-only-scaffold-report.md` | Sprint 166 follow-up |

## 7. First Site Onboarding Areas Covered

### `/app/sites/new` Route

- `src/app/app/sites/new/page.tsx` — server-rendered, protected.

### Auth Gate

- Page: `auth()` → unsigned `redirect("/sign-in?callbackUrl=/app/sites/new")`.
- Action: re-checks `auth()` before create.

### Site Name Form

- Single `siteName` input, **Create site** submit, explanatory copy.
- No template picker, dashboard, or wizard steps.

### Server-Side Validation

- `validateSiteName`: trim, non-empty, max 80 chars.
- Invalid → redirect with `?error=` — no DB writes.

### Template Source

- `getSiteSchemaDefault("basic-business-site")` via `SCHEMA_DEMO_SITE_DEFAULT_ID`.
- `clonePageSchema` per page — seeds never mutated.

### Site.siteSchema Shape

- `buildPersistedSiteShell`: id, name (user input), homePageId, navigation, metadata, **page stubs** (id/title/slug, empty sections).

### PageDraft Creation

- One row per template page (2 for basic-business-site).
- Full `pageSchema` JSON; `updatedByUserId` + `lastSavedAt` at creation.

### Transaction Boundary

- `prisma.$transaction`: `site.create` then `pageDraft.createMany` — atomic.

### Redirect After Creation

- `redirect(\`/app/sites/${site.id}/editor\`)` — outside try/catch (Next.js redirect throw safe).

### `/app` Entry Link

- **Start a first site** button → `/app/sites/new`.
- Copy: site list not connected; no false “no sites exist” claim without query.

### No Save / Publish Boundary

- No save API, autosave, publish, or PageDraft updates after creation.

### No Fake Data / No Seed Script Boundary

- No seed scripts or fake rows in repo; real creates only via signed-in flow.

### Runtime Result

- Build includes `/app/sites/new`.
- Signed-out redirect verified via HTTP.

### Source / Docs Reality

- Docs updated: onboarding exists, transactional create, redirect to editor, no save/list/picker.

## 8. Guardrail Confirmation

Confirm:

- **No dashboard:** Yes
- **No site list:** Yes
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
- **No editor persistence writes outside first creation:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No wizard UI beyond minimal create-site form:** Yes
- **No editing for schema-demo:** Yes
- **No new editable section types:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonials editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No fake users:** Yes
- **No fake accounts:** Yes
- **No fake sessions:** Yes
- **No fake sites in source:** Yes
- **No fake drafts in source:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No seed scripts:** Yes
- **No real client work:** Yes
- **docs/agent-handoff.md not recreated:** Yes
- **.env not committed:** Yes
- **.cursor not committed unless justified:** Yes
- **/app preserved:** Yes
- **/sign-in preserved:** Yes
- **/app/sites/[siteId]/editor preserved:** Yes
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
- **build route output:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`
- **onboarding route checks:** Pass — route, auth, template, `$transaction`, redirect
- **write-scope checks:** Pass — writes only in `create-first-site.ts`
- **forbidden write checks:** Pass — no PageDraft update/save/publish
- **route guardrail checks:** Pass
- **provider boundary checks:** Pass
- **fake data checks:** Pass — no seed scripts
- **env safety checks:** `.env` gitignored; not staged
- **schema-demo preservation search:** Pass
- **platform editor preservation search:** Pass
- **existing persisted editor behavior checks:** Pass
- **agent handoff removal check:** `agent-handoff absent as expected`
- **contact/provider search:** Pass — 501 preserved

## 10. Runtime / Manual QA

- **Local Google credentials available:** Yes (`.env` present locally)
- **Postgres running:** Yes
- **Signed-out /app/sites/new result:** `307` → `/sign-in?callbackUrl=/app/sites/new` — **pass**
- **Signed-in /app/sites/new result:** Form renders after Google sign-in — **browser QA**
- **Empty-name validation result:** Server redirect `?error=name-required`; HTML `required` on input — **structurally verified**
- **Valid creation result:** Transaction creates Site + 2 PageDrafts — **structurally verified**
- **Redirect after creation:** `/app/sites/[siteId]/editor` — **structurally verified**
- **Persisted editor load after creation:** Uses existing Sprint 165 route — **structurally verified**
- **Site row result:** `ownerUserId` from session, `status: DRAFT` — **by implementation**
- **PageDraft row result:** One per default page, `updatedByUserId` set — **by implementation**
- **PublishedSnapshot row result:** None created
- **Platform editor preservation:** Unchanged static-seed path
- **Issues found:** None blocking
- **Reason if not fully tested:** Full signed-in create flow requires OAuth browser session; unsigned redirect verified

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `111f9e6`
- **Commit message:** `feat(platform): scaffold first site onboarding`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes (`111f9e6`, `580f7c2`)

## 12. Remaining Caveats / Follow-Up

- `/app` has no owned-site list — users must remember editor URLs or create via `/app/sites/new`.
- No save API — editor local edits still lost on refresh.
- Site name uniqueness not enforced (deferred).

## 13. Recommended Sprint 167

**AtlasFront Sprint 167 — App Site List Scaffold** — **complete** — see [`app-site-list-scaffold-report.md`](app-site-list-scaffold-report.md).

**Reason:** `/app/sites/new` creates records and redirects to the working persisted editor. Users should not need to memorize `/app/sites/[siteId]/editor` URLs. Next step: query owned sites on `/app` and link to editor — still no dashboard, save API, or template picker.
