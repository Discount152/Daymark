# AtlasFront Sprint 158 Report — Auth Provider Review And Sign-In Boundary

## 1. Preflight

- **Starting commit:** `e598bd9` — `docs(platform): fix Sprint 157 report commit hash`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `auth.ts`, `src/lib/prisma.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/types/next-auth.d.ts`, `prisma/schema.prisma`, `prisma/migrations/`, `.env.example`, `.gitignore`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, `src/platform/editor/editing/editor-draft-workspace.tsx`, `src/platform/builder/editable-panel/`
- **Docs inspected:** Google auth docs chain (Sprint 155–157 reports, setup guide), auth foundation/planning docs, persistence/ownership planning, hub docs
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm prisma migrate status`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass (`pnpm prisma generate` EPERM once on Windows DLL lock; non-blocking)

## 2. Summary Of Review

- **Google sign-in verified end-to-end** after human OAuth setup completed post–Sprint 157.
- Auth.js Prisma adapter created **1 User, 1 Account (google), 1 Session** from real sign-in; **0 Site, 0 PageDraft** — correct auth-only boundary.
- **No source changes** — docs-only review; `/platform/editor` remains public; no route protection, save API, or custom login UI.
- **Recommend Sprint 159 — Auth Entry UI Planning** before persisted routes or onboarding.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/auth-provider-review-sign-in-boundary-report.md` | Sprint 158 evidence — Google sign-in verified, boundaries confirmed |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 158 complete; Google sign-in verified; Sprint 159 pointer |
| `docs/start-here.md` | Auth runtime verified status |
| `docs/documentation-map.md` | Sprint 158 report entry |
| `docs/framework-backlog.md` | Auth provider review sprint recorded |
| `docs/google-auth-provider-setup.md` | Sign-in verification note |
| `docs/google-auth-runtime-setup-repair-report.md` | Post-setup success cross-reference |
| `docs/core-boundary.md` | Sprint 158 sign-in boundary note |
| `docs/public-usage-matrix.md` | Auth provider review row |

## 5. Review Areas Covered

### Google Sign-In Runtime Status

- Google OAuth works end-to-end via `/api/auth/signin` with local credentials configured.
- Sprint 157 blocker (missing `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`) resolved by human setup after Sprint 157 report.

### Auth.js Adapter Row Creation

| Table | Count | Notes |
| ----- | ----- | ----- |
| User | 1 | Real sign-in via Google |
| Account | 1 | `provider: google` |
| Session | 1 | Database session strategy |

### Cookie / Session Endpoint Interpretation

- Plain `curl` to `/api/auth/session` returns `null` — **expected** (no browser cookies).
- Signed-in browser session should return session JSON with `user.id` via `session` callback.
- Auth uses HTTP-only cookies; server-side `auth()` is the trust boundary for future app routes.

### Site / PageDraft Boundary

- Site rows: **0**
- PageDraft rows: **0**
- **Correct** — sign-in creates auth records only; no automatic site/onboarding.

### Route Boundary

| Route | Role |
| ----- | ---- |
| `/platform/editor` | Public, local-only draft scaffold — unchanged |
| `/platform/schema-demo` | Public, read-only dev bench — unchanged |
| `/api/auth/[...nextauth]` | Auth foundation + Google OAuth |
| `/app/sites/[siteId]/editor` | Future persisted editor — not created |

No middleware or route protection added.

### Save / Persistence Boundary

- No save API, draft loading, editor persistence, or server actions.
- Auth success does not imply save capability.

### Source / Docs Reality

- `auth.ts`: Google only provider; Prisma adapter; database sessions; `session.user.id` callback.
- No hardcoded credentials; `.env` not staged.
- User PII (email, etc.) in **local Postgres only** — not in git or docs.

### Next Roadmap Step

- **AtlasFront Sprint 159 — Auth Entry UI Planning**

## 6. Guardrail Confirmation

Confirm:

- **No custom login/signup UI:** Yes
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
- **No server actions:** Yes
- **No API save route:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No editor persistence:** Yes
- **No automatic site/onboarding creation:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No drag/drop:** Yes
- **No real client work:** Yes
- **docs/agent-handoff.md not recreated:** Yes
- **.env not committed:** Yes
- **.cursor not committed:** Yes — untracked only
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **/api/auth/[...nextauth] preserved:** Yes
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

- **git status:** Clean except untracked `.cursor/`
- **prisma validate:** Pass
- **prisma generate:** EPERM once (Windows file lock); non-blocking
- **prisma migrate status:** Pass
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]` present
- **auth/provider checks:** Google configured; env placeholders in `.env.example`
- **provider boundary checks:** Pass
- **forbidden implementation search:** Pass
- **env safety checks:** `.env` not staged
- **agent handoff removal check:** Pass
- **contact/provider search:** 501 preserved

## 8. Runtime / Manual QA Confirmation

- **AUTH_GOOGLE_ID present:** Yes
- **AUTH_GOOGLE_SECRET present:** Yes
- **DATABASE_URL present:** Yes
- **Google sign-in completed:** Yes (user-confirmed browser test at `/api/auth/signin`)
- **Session after sign-in:** Present in browser (curl without cookies returns `null` — expected)
- **User rows:** 1
- **Account rows:** 1 (google)
- **Session rows:** 1
- **Site rows:** 0
- **PageDraft rows:** 0
- **Issues found:** None — auth boundary correct

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `cf3a636`
- **Commit message:** `docs(platform): review google sign-in boundary`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes

## 10. Remaining Caveats / Follow-Up

- Default Auth.js sign-in at `/api/auth/signin` was the only entry point at Sprint 158 — **superseded by the `/sign-in` route in Sprint 160** (see §13). No app navigation link yet.
- `/platform/editor` remains public — sign-in does not gate editor access.
- Test user data (email, etc.) lives in local Postgres only — not in git; deletable via Prisma Studio.
- Google password is never stored — OAuth only.

## 11. Recommended Sprint 159

**AtlasFront Sprint 159 — Auth Entry UI Planning** — **complete** — see [`auth-entry-ui-planning-report.md`](auth-entry-ui-planning-report.md).

**Reason:** Google sign-in works and auth records are created correctly. Before protecting persisted app routes or building site onboarding, plan the user-facing sign-in entry: keep default Auth.js page vs `/sign-in`, branded auth screen, and how sign-in leads into future onboarding — without jumping straight to route protection.

## 12. Sprint 159 outcome

Auth entry planned: temporary `/api/auth/signin`; future branded `/sign-in` in Sprint 160. **Recommended Sprint 160:** Auth Entry UI Scaffold.

## 13. Sprint 160 outcome

Minimal `/sign-in` scaffold shipped — see [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md). **`pages.signIn: "/sign-in"`** configured; `/api/auth/signin` redirects to custom page. **Recommended Sprint 161:** Auth Entry Route Review And Navigation Boundary.
