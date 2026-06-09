# AtlasFront Sprint 159 Report — Auth Entry UI Planning

## 1. Preflight

- **Starting commit:** `cae8d9d` — `docs(platform): fix Sprint 158 report commit hash`
- **Working tree clean before changes:** No — `.cursor/` untracked (intentionally not committed)
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `pnpm-lock.yaml`, `.env.example`, `.gitignore`, `docker-compose.yml`, `prisma/schema.prisma`, `prisma/migrations/`, `src/lib/prisma.ts`, `auth.ts`, `src/app/api/auth/[...nextauth]/route.ts`, `src/types/next-auth.d.ts`, `tsconfig.json`, `src/app/page.tsx`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, editor draft workspace, editable panels
- **Docs inspected:** Sprint 158 report, Google auth chain, auth foundation/planning, persistence/ownership docs, hub docs
- **Current official docs checked:** Auth.js login/signIn/signOut guide, custom pages, custom signin guide, Next.js reference
- **Baseline checks run before edits:** `pnpm prisma validate`, `pnpm prisma migrate status`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — all pass

## 2. Summary Of Planning

- Planned **auth entry UX boundary** now that Google sign-in works: keep `/api/auth/signin` temporarily; plan branded **`/sign-in`** for Sprint 160; defer `/account`, nav links, onboarding, and route protection.
- **`/platform/editor` stays public** — no sign-in link on editor yet.
- **Recommend Sprint 160 — Auth Entry UI Scaffold** — bounded `/sign-in` with `signIn("google")`, no protection or save APIs.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/auth-entry-ui-planning.md` | Durable Sprint 159 auth entry planning |
| `docs/auth-entry-ui-planning-report.md` | Sprint 159 evidence report |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 159 complete; Sprint 160 pointer |
| `docs/start-here.md` | Auth entry planning status |
| `docs/documentation-map.md` | Sprint 159 entries |
| `docs/framework-backlog.md` | Auth entry UI planning done |
| `docs/auth-provider-review-sign-in-boundary-report.md` | Sprint 159 cross-reference |
| `docs/auth-provider-session-strategy-planning.md` | Auth entry planning alignment |
| `docs/core-boundary.md` | Sprint 159 note |
| `docs/public-usage-matrix.md` | Auth entry planning row |

## 5. Planning Areas Covered

### Auth Entry Planning Purpose

- Connect verified Google sign-in to future product entry, onboarding, persisted editor, and save — without implying those exist now.

### Current Auth Entry State

- Only `/api/auth/signin` (default Auth.js); no `/sign-in`, `/account`, nav links, or signed-in chrome.

### Temporary Vs Final Auth Entry

- **Temporary:** default Auth.js page (acceptable).
- **Final (near-term):** branded `/sign-in` via Sprint 160 scaffold.

### Future `/sign-in` Route Boundary

- Public branded page; `signIn("google")`; Google-only v1; `pages.signIn: "/sign-in"` in `auth.ts` when implemented.

### Future `/account` Boundary

- Deferred until persisted app shell.

### Navigation / Entry Point Boundary

- No nav links now; future app shell owns product auth nav; `/platform/editor` gets no sign-in link yet.

### Signed-In / Signed-Out UX Boundary

- Planned copy and CTAs documented; not implemented.

### Sign-Out Boundary

- `signOut()` from future app shell; no `/sign-out` page.

### Onboarding Handoff Boundary

- Future: sign-in → site creation → persisted editor; no auto Site/PageDraft on sign-in.

### Persisted Editor Route Boundary

- `/platform/editor` public; `/app/sites/[siteId]/editor` future; auth entry before persisted route planning.

### Route Protection Boundary

- No middleware; per-route `auth()` later; protection waits for persisted editor.

### UI Tone / Product Copy Boundary

- Simple, self-service, Google-first, honest about what exists.

### Implementation Scope Preview

- Sprint 160: `/sign-in` page, `pages.signIn`, Google button, no protection/onboarding/save.

### Security / Privacy Boundary

- Server-side `auth()` trust model; no secrets in UI.

### Next Sprint Decision

- **AtlasFront Sprint 160 — Auth Entry UI Scaffold**

### Deferrals

- Account, dashboard, middleware, persisted editor, onboarding, save, publish, billing, teams, CMS, DnD.

## 6. Guardrail Confirmation

Confirm:

- **No /sign-in route implemented:** Yes
- **No /account route implemented:** Yes
- **No custom login/signup UI:** Yes
- **No auth nav links:** Yes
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
- **No server actions:** Yes (no new app server actions; `auth.ts` exports unchanged)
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
- **prisma generate:** Not re-run (build passed; optional)
- **prisma migrate status:** Pass
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]` — no `/sign-in`
- **auth/provider checks:** Pass
- **implementation guardrail checks:** Pass — no auth entry UI in `src/`
- **provider boundary checks:** Pass
- **fake data checks:** Pass
- **env safety checks:** `.env` not staged
- **schema-demo preservation search:** Pass
- **existing editor behavior preservation search:** Pass
- **agent handoff removal check:** Pass
- **contact/provider search:** 501 preserved

## 8. Runtime / Docs Check Notes

- **Official docs checked:** Auth.js login, custom pages, custom signin guide, Next.js reference
- **Auth.js default sign-in notes:** `/api/auth/signin` when no `pages.signIn` configured
- **Custom page/signIn notes:** `pages.signIn: "/sign-in"` + `signIn("google")` server action pattern
- **Session/signOut notes:** `auth()` server-side; `signOut()` from exported helpers
- **Local runtime tested:** No — docs-only planning sprint; Sprint 158 confirmed sign-in works

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `1879dbb`
- **Commit message:** `docs(platform): plan auth entry ui`
- **Follow-up commits, if any:** `5c138cd` — `docs(platform): fix Sprint 159 report commit hash`
- **Pushed to main:** Yes

## 10. Remaining Caveats / Follow-Up

- Users must know `/api/auth/signin` URL until `/sign-in` scaffold ships.
- No signed-in state visible in app chrome yet.
- `/platform/editor` remains public and disconnected from auth entry.

## 11. Recommended Sprint 160

**AtlasFront Sprint 160 — Auth Entry UI Scaffold**

**Reason:** Planning scope is clear — branded `/sign-in`, `pages.signIn` in `auth.ts`, Google button via `signIn("google")`, simple product copy. Can ship without route protection, onboarding, site creation, or save APIs.
