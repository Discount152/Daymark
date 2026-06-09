# AtlasFront Sprint 160 Report — Minimal Auth Entry Route Scaffold

## 1. Preflight

- **Starting commit:** `021e23d` — `docs(platform): note Sprint 159 follow-up commit in report`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `pnpm-lock.yaml`, `.env.example`, `.gitignore`, `docker-compose.yml`, `prisma/schema.prisma`, `prisma/migrations/`, `src/lib/prisma.ts`, `auth.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/types/next-auth.d.ts`, `tsconfig.json`, `src/app/page.tsx`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, `src/platform/editor/editing/editor-draft-workspace.tsx`, editable hero/page-hero panels
- **Docs inspected:** `auth-entry-ui-planning.md`, `auth-entry-ui-planning-report.md`, auth provider chain, persistence/ownership docs, hub docs
- **Current official docs checked:** Auth.js login guide, custom pages (`pages.signIn`), custom sign-in guide, Next.js App Router `auth()` reference
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm prisma migrate status`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — all pass

## 2. Summary Of Implementation

- Added public **`/sign-in`** route with minimal temporary **Atlas** umbrella copy and a **Sign in with Google** server action via `signIn("google")`.
- Signed-in visitors see their identity plus a **Sign out** button (`signOut({ redirectTo: "/sign-in" })`) so the Google login flow can be re-tested without manually clearing the session (follow-up commit `f2fb517`).
- Configured **`pages.signIn: "/sign-in"`** in `auth.ts` so `/api/auth/signin` redirects to the custom page.
- **No** nav links, `/account`, route protection, onboarding, persistence, or final self-service product branding.
- **Recommend Sprint 161 — Auth Entry Route Review And Navigation Boundary** — `/sign-in` works; next safe step is planning where entry links appear.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/app/sign-in/page.tsx` | Minimal public Atlas sign-in page with Google button and optional signed-in message |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `auth.ts` | Added `pages.signIn: "/sign-in"`; Google provider, Prisma adapter, database sessions, and session callback unchanged |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/minimal-auth-entry-route-scaffold-report.md` | Sprint 160 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 160 complete; Sprint 161 pointer |
| `docs/start-here.md` | `/sign-in` status |
| `docs/documentation-map.md` | Sprint 160 entries |
| `docs/framework-backlog.md` | Minimal auth entry route scaffold done |
| `docs/auth-entry-ui-planning.md` | `/sign-in` now exists — minimal temporary scaffold |
| `docs/auth-provider-review-sign-in-boundary-report.md` | Sprint 160 cross-reference |
| `docs/auth-provider-session-strategy-planning.md` | Sprint 160/161 alignment |
| `docs/core-boundary.md` | Sprint 160 note |
| `docs/public-usage-matrix.md` | Minimal auth entry route row |

## 7. Minimal Auth Entry Route Areas Covered

### `/sign-in` Route

- Public route at `src/app/sign-in/page.tsx`.
- Renders minimal Atlas copy; Google sign-in form; server-side signed-in message with a **Sign out** button.
- No dashboard, account, onboarding, or editor links.

### Auth.js Custom Page Config

- `auth.ts` sets `pages: { signIn: "/sign-in" }`.
- Google provider, `PrismaAdapter(prisma)`, `session.strategy: "database"`, and `session.user.id` callback unchanged.

### Google Sign-In Action

- Server action `signInWithGoogle` calls `await signIn("google")` from `@/auth`.
- Form submit button: **Sign in with Google**.

### Temporary Atlas Copy

- Headline: **Sign in to Atlas**
- Subcopy: **Use Google to continue.**
- Supporting: account foundation for future site editing and saved drafts.
- Avoids dashboard/onboarding/publish/editor promises.

### Branding Boundary

- Uses **Atlas** umbrella name only — not final self-service product name.
- Not polished marketing/login system.

### Signed-In State

- Server `auth()` check shows **You are signed in as {email/name}** when session exists.
- A **Sign out** button calls `signOut({ redirectTo: "/sign-in" })` (added in follow-up commit `f2fb517`) so sign-in can be re-tested.
- No links to dashboard, account, or editor.

### Login UI Boundary

- No custom sign-up flow.
- No `/account`.
- No nav links added anywhere.

### Route Protection Boundary

- No middleware/proxy.
- `/platform/editor` and `/platform/schema-demo` unchanged and public.

### Onboarding / Persistence Boundary

- No Site/PageDraft auto-creation.
- No save API or editor persistence.

### Runtime Result

- `GET /sign-in` → HTTP 200; **Sign in to Atlas** and **Sign in with Google** present.
- `GET /api/auth/signin` → HTTP 302 redirect to `/sign-in?callbackUrl=...`.
- Full Google OAuth redirect not re-tested in this sprint (Sprint 158 verified end-to-end).

### Source / Docs Reality

- `/sign-in` exists as minimal temporary Atlas auth entry.
- Not final self-service brand login.
- No nav links, route protection, persisted editor, onboarding, or save API.

## 8. Guardrail Confirmation

Confirm:

- **No /account route:** Yes
- **No auth nav links:** Yes
- **No custom sign-up flow:** Yes
- **No final self-service product branding:** Yes
- **No self-service product name invented:** Yes
- **No GitHub provider:** Yes
- **No Email provider:** Yes
- **No Credentials provider:** Yes
- **No fake credentials provider:** Yes
- **No fake users:** Yes
- **No fake accounts:** Yes
- **No fake sessions:** Yes
- **No fake sites:** Yes
- **No fake drafts:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No middleware/proxy route protection:** Yes
- **No persisted editor route:** Yes
- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No API save route:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No editor persistence:** Yes
- **No automatic site/onboarding creation:** Yes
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

- **git status:** Clean except untracked `.cursor/` and Sprint 160 changes before commit
- **prisma validate:** Pass
- **prisma generate:** EPERM on Windows DLL rename (non-blocking; build passed)
- **prisma migrate status:** Pass — database schema up to date
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]` present
- **auth/sign-in checks:** Pass — `pages.signIn`, `/sign-in`, `signIn("google")`, Google provider, PrismaAdapter
- **guardrail checks:** Pass — no `/account`, middleware, save API, or persistence in `src/`
- **provider boundary checks:** Pass — no GitHub/Email/Credentials/fake creds
- **fake data checks:** Pass — no fake users/sites/drafts
- **env safety checks:** `.env` exists locally; not staged; gitignored
- **schema-demo preservation search:** Pass
- **existing editor behavior preservation search:** Pass
- **agent handoff removal check:** Pass — `docs/agent-handoff.md` absent
- **contact/provider search:** 501 preserved

## 10. Runtime / Manual QA

- **Local Google credentials available:** Yes (`.env` present locally; not committed)
- **Postgres running:** Yes (`localhost:5433`; migrate status up to date)
- **`/sign-in` result:** HTTP 200 — **Sign in to Atlas**, **Use Google to continue.**, **Sign in with Google** button
- **`/api/auth/signin` result:** HTTP 302 → `/sign-in?callbackUrl=http%3A%2F%2Flocalhost%3A3000`
- **Google sign-in from `/sign-in`:** Not re-tested in browser this sprint (Sprint 158 verified OAuth end-to-end)
- **Session after sign-in:** Not re-tested this sprint
- **Site/PageDraft auto-creation:** Not tested — expected 0 (no onboarding hook added)
- **Issues found:** None for route render or Auth.js redirect wiring
- **Reason if not fully tested:** Automated fetch confirmed page and redirect; full OAuth browser flow deferred to prior Sprint 158 verification

## 11. Commit

- **Commit created:** Yes
- **Commit hash:** `eb96b76`
- **Commit message:** `feat(platform): scaffold minimal auth entry route`
- **Follow-up commits, if any:** `91e5a80` — `docs(platform): fix Sprint 160 report commit hash`
- **Pushed to main:** Yes

## 12. Remaining Caveats / Follow-Up

- `/sign-in` is minimal temporary Atlas copy — not final product branding.
- No nav links point to `/sign-in` yet; users must know the URL or hit `/api/auth/signin`.
- Signed-in users see identity text plus a **Sign out** button — no continue/dashboard/onboarding CTA yet.
- Full OAuth browser re-test recommended when changing auth wiring.

## 13. Recommended Sprint 161

**AtlasFront Sprint 161 — Auth Entry Route Review And Navigation Boundary**

**Reason:** `/sign-in` renders and `/api/auth/signin` redirects correctly. Next safe step is reviewing whether and where sign-in entry links should appear (marketing header, future app shell) — without adding route protection, onboarding, or save APIs yet.
