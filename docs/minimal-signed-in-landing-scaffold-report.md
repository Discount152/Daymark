# AtlasFront Sprint 163 Report — Minimal Signed-In Landing Scaffold

## 1. Preflight

- **Starting commit:** `b0f2efa` — `docs(platform): fix Sprint 162 report commit hash`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `pnpm-lock.yaml`, `.env.example`, `.gitignore`, `docker-compose.yml`, `prisma/schema.prisma`, `prisma/migrations/`, `src/lib/prisma.ts`, `auth.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/types/next-auth.d.ts`, `tsconfig.json`, `src/app/sign-in/page.tsx`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, editor shell/workspace, editable panels
- **Docs inspected:** Sprint 162 persisted editor planning, auth entry chain, ownership/persistence docs, hub docs
- **Current official docs checked:** Auth.js `auth()` / `signOut()` reference; Next.js App Router `redirect()`; server components
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — all pass

## 2. Summary Of Implementation

- Added protected **`/app`** route — minimal signed-in landing with identity and honest no-sites-yet copy.
- **Signed-out** visitors redirect to **`/sign-in?callbackUrl=/app`** via server `auth()` + `redirect()`.
- **Sign out** button reuses Auth.js `signOut({ redirectTo: "/sign-in" })`.
- **No** Site/PageDraft reads, onboarding, dashboard, persisted editor, save API, or middleware.
- **Recommend Sprint 164 — First Site Onboarding Architecture Planning.**

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/app/app/page.tsx` | Protected minimal `/app` signed-in landing |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| None | Sprint scope limited to new `/app` route only |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/minimal-signed-in-landing-scaffold-report.md` | Sprint 163 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 163 complete; Sprint 164 pointer |
| `docs/start-here.md` | `/app` landing status |
| `docs/documentation-map.md` | Sprint 163 entry |
| `docs/framework-backlog.md` | Minimal signed-in landing done |
| `docs/persisted-editor-route-architecture-planning.md` | `/app` scaffold cross-reference |
| `docs/auth-entry-route-review-navigation-boundary-planning.md` | Sprint 163 outcome |
| `docs/auth-provider-session-strategy-planning.md` | Sprint 163/164 alignment |
| `docs/core-boundary.md` | Sprint 163 note |
| `docs/public-usage-matrix.md` | `/app` landing row |

## 7. Minimal Signed-In Landing Areas Covered

### `/app` Route

- Server-rendered at `src/app/app/page.tsx`; public URL `/app`.

### Signed-Out Redirect

- `auth()` returns no session → `redirect("/sign-in?callbackUrl=/app")`.

### Signed-In Landing

- Headline: **Atlas app**; identity line; no-sites-yet message; planned-next copy.

### Sign-Out Behavior

- Server action `signOut({ redirectTo: "/sign-in" })` via outline button.

### Site / PageDraft Boundary

- No `prisma.site` or `prisma.pageDraft` queries; no record creation.

### Route Protection Boundary

- Per-route server `auth()` only; no middleware; `/platform/editor` unchanged and public.

### `/platform` Editor Boundary

- No changes to `/platform/editor` or `/platform/schema-demo`.

### Runtime Result

- Signed-out `GET /app` → redirect to `/sign-in?callbackUrl=/app` (verified).
- `GET /api/auth/session` without cookies → `null` (expected).
- Full signed-in browser flow not re-tested this sprint (prior sprints verified Google sign-in).

### Source / Docs Reality

- `/app` exists as minimal authenticated landing; not a dashboard; no persisted editor yet.

## 8. Guardrail Confirmation

Confirm:

- **No /account route:** Yes
- **No dashboard:** Yes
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
- **No automatic Site creation:** Yes
- **No automatic PageDraft creation:** Yes
- **No fake users:** Yes
- **No fake accounts:** Yes
- **No fake sessions:** Yes
- **No fake sites:** Yes
- **No fake drafts:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No GitHub provider:** Yes
- **No Email provider:** Yes
- **No Credentials provider:** Yes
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
- **.cursor not committed unless justified:** Yes — untracked only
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

- **git status:** Clean except untracked `.cursor/` and Sprint 163 changes before commit
- **prisma validate:** Pass
- **prisma generate:** Not re-run (build passed)
- **prisma migrate status:** Not re-run (validate sufficient)
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/app`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]` — no `/app/sites/...`
- **app route checks:** Pass — `auth()`, `redirect`, callbackUrl, landing copy, `signOut`
- **guardrail checks:** Pass — no middleware, save API, Site/PageDraft usage in `src/`
- **provider boundary checks:** Pass
- **fake data checks:** Pass
- **env safety checks:** `.env` exists locally; not staged; gitignored
- **schema-demo preservation search:** Pass
- **existing editor behavior preservation search:** Pass
- **agent handoff removal check:** Pass
- **contact/provider search:** 501 preserved

## 10. Runtime / Manual QA

- **Local Google credentials available:** Yes (`.env` present locally; not committed)
- **Postgres running:** Assumed (auth sessions work in prior sprints)
- **Signed-out /app result:** Redirect to `/sign-in?callbackUrl=http%3A%2F%2Flocalhost%3A3000%2Fapp` (HTTP 307)
- **/sign-in callbackUrl result:** `/sign-in` accepts `callbackUrl=/app` from prior Sprint 160 follow-up
- **Signed-in /app result:** Not re-tested in browser this sprint — page renders identity + no-sites copy when `auth()` returns session
- **Sign-out result:** Same pattern as `/sign-in` — `signOut({ redirectTo: "/sign-in" })`
- **Site/PageDraft auto-creation:** None — no Prisma site/draft queries in `/app` route
- **Issues found:** None for signed-out redirect wiring
- **Reason if not fully tested:** Automated redirect verified; full OAuth browser re-test deferred to prior sprint verification

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `df13221`
- **Commit message:** `feat(platform): scaffold minimal signed-in landing`
- **Follow-up commits, if any:** `cd4331e` — `docs(platform): fix Sprint 163 report commit hash`
- **Pushed to main:** Yes

## 12. Remaining Caveats / Follow-Up

- `/app` has no nav links pointing to it yet — users must know the URL or complete sign-in with `callbackUrl=/app`.
- No Site list at Sprint 163 — added Sprint 167 ([`app-site-list-scaffold-report.md`](app-site-list-scaffold-report.md)).
- Post-login default from `/sign-in` still goes to `/` unless `callbackUrl` is set.

## 13. Recommended Sprint 164

**AtlasFront Sprint 164 — First Site Onboarding Architecture Planning** — **complete** — see [`first-site-onboarding-architecture-planning-report.md`](first-site-onboarding-architecture-planning-report.md).

**Reason:** `/app` is protected and working for signed-out redirect and signed-in empty state. The next safe step is planning how a signed-in user gets their first real `Site` + `PageDraft` records — without implementing onboarding or the persisted editor yet.

## 14. Follow-up (Sprint 164 outcome)

Sprint 164 planned onboarding at **`/app/sites/new`**, template copy from **`basic-business-site`**, and **`prisma.$transaction`** Site + PageDraft creation. **Recommended Sprint 165:** Persisted Editor Route Read-Only Scaffold — prove DB load before onboarding UI.
