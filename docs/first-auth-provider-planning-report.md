# AtlasFront Sprint 154 Report — First Auth Provider Planning

## 1. Preflight

- **Starting commit:** `3801497` — `docs(platform): fix Sprint 153 report commit hash`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `pnpm-lock.yaml`, `.env.example`, `.gitignore`, `docker-compose.yml`, `prisma/schema.prisma`, `prisma/migrations/`, `src/lib/prisma.ts`, `auth.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/types/next-auth.d.ts`, `tsconfig.json`, `src/app/`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, `src/platform/editor/editing/editor-draft-workspace.tsx`, `src/platform/builder/editable-panel/editable-hero-section-panel.tsx`, `src/platform/builder/editable-panel/editable-page-hero-section-panel.tsx`
- **Docs inspected:** `docs/auth-foundation-review-route-boundary.md`, `docs/auth-foundation-review-route-boundary-report.md`, `docs/auth-foundation-scaffold-report.md`, `docs/auth-provider-session-strategy-planning.md`, `docs/prisma-migration-environment-setup-report.md`, `docs/prisma-schema-scaffold-report.md`, `docs/database-storage-strategy-planning.md`, `docs/database-schema-architecture-planning.md`, `docs/site-page-draft-data-model-planning.md`, `docs/draft-save-boundary-planning.md`, `docs/auth-site-ownership-architecture-planning.md`, `docs/draft-persistence-architecture-planning.md`, `docs/core-boundary.md`, `docs/public-usage-matrix.md`, `docs/framework-backlog.md`, `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/local-postgres-dev.md`
- **Current official docs checked:** Auth.js Google provider page, environment variables guide, v5 migration guide, deployment guide, Next.js reference (see durable doc § Official docs checked)
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm prisma generate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — all pass

## 2. Summary Of Planning

- **First provider decision: Google OAuth** — lowest friction for SMB/self-service business users; aligns with AtlasFront product direction.
- **GitHub deferred** (second provider later); **email magic link deferred** (needs outbound email infra); **Credentials avoided** for v1.
- Documented env vars (`AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`), callback URLs, Google Cloud setup boundary, default Auth.js sign-in for scaffold, and Sprint 155 implementation scope — **no source changes**.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/first-auth-provider-planning.md` | Durable Sprint 154 provider planning — all boundary areas |
| `docs/first-auth-provider-planning-report.md` | Sprint 154 evidence report |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 154 complete; Sprint 155 pointer |
| `docs/start-here.md` | Status and navigation update |
| `docs/documentation-map.md` | Sprint 154 planning doc entries |
| `docs/framework-backlog.md` | Sprint 154 planning marked done |
| `docs/auth-foundation-review-route-boundary.md` | Sprint 154 outcome cross-reference |
| `docs/auth-provider-session-strategy-planning.md` | First provider decided; Sprint 155 scaffold |
| `docs/core-boundary.md` | Sprint 154 planning note |
| `docs/public-usage-matrix.md` | First auth provider planning row |

## 5. Planning Areas Covered

### Provider Planning Purpose

- Real provider enables future sign-in, `User.id` via Prisma adapter, owned sites, authenticated editor, draft save authorization — none implemented in Sprint 154.

### Candidate Providers

- Google: first. GitHub: later. Email: defer. Credentials: avoid. Microsoft/Apple: optional future mention only.

### Google OAuth Review

- Selected as first provider — SMB familiarity, Auth.js built-in, env inference, no extra package.

### GitHub OAuth Review

- Useful for developer/admin later; not first for self-service product.

### Email Magic Link Review

- User-friendly but requires email delivery provider; conflicts with deferred contact/email work; defer.

### Credentials Provider Review

- Password/security burden; avoid for v1.

### Environment Variable Plan

- Existing: `AUTH_SECRET`, `DATABASE_URL`.
- Sprint 155: add `.env.example` placeholders `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`.
- Optional production: `AUTH_URL`, `AUTH_TRUST_HOST`.

### Google Cloud / OAuth App Setup Boundary

- OAuth client, consent screen, local redirect `http://localhost:3000/api/auth/callback/google`, production `https://<domain>/api/auth/callback/google` — configured outside repo.

### Login UI Boundary

- Default Auth.js `/api/auth/signin` acceptable for Sprint 155 scaffold; custom UI later.

### Route Protection Boundary

- `/platform/editor` stays public; middleware deferred; `/app/sites/[siteId]/editor` not created; per-route `auth()` future.

### Database / User Creation Boundary

- Real sign-in creates User/Account/Session via adapter; no seed users; no auto Site creation in provider sprint.

### Runtime Testing Boundary

- Sprint 155 tests: env + Postgres + Google creds, empty session, sign-in flow, DB rows after real sign-in — no fake auth.

### Provider Implementation Scope Preview

- Sprint 155: add `Google` to `auth.ts`, `.env.example` placeholders, docs, build verify, optional runtime test — no login polish, protection, save, or site creation.

### Security / Privacy Boundary

- No secrets in git; no passwords; server-side `auth()` trust model; no fake users.

### Next Sprint Decision

- **AtlasFront Sprint 155 — Google Auth Provider Scaffold**

### Deferrals

- GitHub, email, credentials, custom login UI, middleware, persisted editor, save, onboarding, publish, dashboard, teams, billing, CMS, DnD — all deferred.

## 6. Guardrail Confirmation

Confirm:

- **No auth provider implemented:** Yes
- **No Google provider implemented:** Yes
- **No GitHub provider implemented:** Yes
- **No Email provider implemented:** Yes
- **No Credentials provider implemented:** Yes
- **No login/signup UI:** Yes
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

- **git status:** Clean except untracked `.cursor/`; on `main`, up to date with `origin/main`
- **prisma validate:** Pass
- **prisma generate:** Pass
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]` present
- **package/auth checks:** Auth.js foundation present in `package.json`, `auth.ts`, route handler
- **provider/fake-auth checks:** `auth.ts` still `providers: []`; no `AUTH_GOOGLE` in source; planning docs mention Google as future only
- **forbidden implementation search:** No middleware, save API, server actions, or browser persistence in `src/`
- **fake data checks:** No seed/fake users/sites/drafts in source
- **env safety checks:** `.env` exists locally; gitignored; not staged
- **schema-demo preservation search:** No auth/editing/persistence in schema-demo
- **existing editor behavior preservation search:** Selection, preview feedback, panel order, editable scaffolds present
- **agent handoff removal check:** `agent-handoff absent as expected`
- **contact/provider search:** `CONTACT_DELIVERY_NOT_CONFIGURED` / 501 preserved

## 8. Runtime / Docs Check Notes

- **Official docs checked:** Auth.js Google provider, environment variables, v5 migration, deployment, Next.js reference (June 2026)
- **Provider env var notes:** `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` auto-inferred; `AUTH_SECRET` required at runtime
- **Callback / redirect notes:** Next.js callback `http://localhost:3000/api/auth/callback/google` (local); `/api/auth/callback/google` on production origin
- **Local runtime auth tested:** No — docs-only sprint; `auth.ts` unchanged; no Google credentials configured
- **Reason if not tested:** Provider not implemented; Sprint 154 is planning only

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `9e29194`
- **Commit message:** `docs(platform): plan first auth provider`
- **Follow-up commits, if any:** None
- **Pushed to main:** Yes

## 10. Remaining Caveats / Follow-Up

- Google OAuth app must be created manually in Google Cloud Console before Sprint 155 runtime testing.
- `.env.example` Google placeholders deferred to Sprint 155 implementation sprint.
- Sign-in still impossible until Sprint 155 adds Google to `auth.ts`.
- Real sign-in test requires Postgres running (`docker compose up -d`) and valid Google OAuth credentials locally.

## 11. Recommended Sprint 155

**AtlasFront Sprint 155 — Google Auth Provider Scaffold**

**Reason:** Google is selected as first provider; Auth.js v5 docs confirm straightforward integration with existing Prisma adapter and database sessions. Scope is bounded: add provider to `auth.ts`, document env/callback setup, verify build — no login polish, route protection, or save APIs yet.
