# Auth Foundation Review And Route Boundary

**Sprint 153 — durable review.** Confirms the Auth.js foundation from Sprint 152 is correctly scoped before first provider, login UI, route protection, persisted editor routes, save APIs, or editor persistence. Evidence: [`auth-foundation-review-route-boundary-report.md`](auth-foundation-review-route-boundary-report.md). Prerequisites: [`auth-foundation-scaffold-report.md`](auth-foundation-scaffold-report.md), [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md).

Related: [`core-boundary.md`](core-boundary.md), [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`local-postgres-dev.md`](local-postgres-dev.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Is Auth.js foundation healthy?** | **Yes** — packages, config, route handler, typing, and build pass |
| **Are providers configured?** | **Yes (Sprint 155)** — Google OAuth in `auth.ts`; sign-in when env + Postgres configured |
| **Is Prisma used outside auth scaffold?** | **No** — singleton imported only by `auth.ts` |
| **`/platform/editor` role?** | **Public, pre-auth, local-only draft** — unchanged |
| **`/platform/schema-demo` role?** | **Public dev proof bench** — read-only; no auth/editing |
| **`/api/auth/[...nextauth]` role?** | **Auth foundation route only** — GET/POST handlers |
| **Future persisted editor?** | **`/app/sites/[siteId]/editor`** — not created yet |
| **Middleware/proxy protection?** | **Deferred** — per-route `auth()` when app routes exist |
| **Save API / persistence?** | **Not started** — auth frame does not imply save |
| **First provider next?** | **Yes** — Sprint 154 should plan first real sign-in method |
| **Recommended Sprint 154** | **First Auth Provider Planning** — **complete** — see [`first-auth-provider-planning-report.md`](first-auth-provider-planning-report.md) |
| **First provider decision** | **Google OAuth** — see [`first-auth-provider-planning.md`](first-auth-provider-planning.md) |
| **Recommended Sprint 155** | **Google Auth Provider Scaffold** |

---

## 1. Auth package / dependency review

| Package | Version | Role |
| ------- | ------- | ---- |
| `next-auth` | `5.0.0-beta.31` (pinned) | Auth.js v5 App Router foundation |
| `@auth/prisma-adapter` | `^2.11.2` | Database adapter for User/Account/Session tables |
| `@prisma/client` | `^6.19.3` | Prisma client (matches `prisma` devDependency) |
| `prisma` | `^6.19.3` | Schema tooling — pinned to v6 (Prisma 7 validation change deferred) |

**Findings:**

- Package versions are coherent; no unexpected auth/OAuth provider packages in `package.json`.
- Auth.js v5 beta usage is intentional and documented in Sprint 152 report and hub docs.
- No `Credentials`, Google, GitHub, or email provider packages beyond core Auth.js + adapter.

---

## 2. Prisma client boundary

**File:** `src/lib/prisma.ts`

| Check | Result |
| ----- | ------ |
| Singleton safe for dev hot reload | Yes — `globalThis` reuse in non-production |
| Imported only by `auth.ts` | Yes — no other `src/` imports |
| Used in editor/save routes | No |
| Database queries from public app routes | No |

**Expected and confirmed:** Prisma singleton exists only as auth foundation scaffolding. No app data access yet.

---

## 3. Auth config boundary

**File:** `auth.ts` (root; `@/auth` path alias)

| Check | Result |
| ----- | ------ |
| `NextAuth` usage | Correct — exports `handlers`, `auth`, `signIn`, `signOut` |
| `PrismaAdapter(prisma)` | Yes |
| `session.strategy: "database"` | Yes |
| Session callback sets `session.user.id` | Yes — `session.user.id = user.id` |
| `providers` | Empty array at Sprint 153; **Google added Sprint 155** |
| Fake credentials provider | **None** |
| Builds cleanly | Yes — `pnpm build` passes |

`auth()`, `signIn`, and `signOut` were exported but unused at Sprint 153. **Update:** since Sprint 160, `src/app/sign-in/page.tsx` uses `signIn("google")` and `signOut()`, and `auth.ts` sets `pages.signIn: "/sign-in"`. See [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md).

---

## 4. Auth route handler boundary

**File:** `src/app/api/auth/[...nextauth]/route.ts`

```ts
export const { GET, POST } = handlers;
```

| Check | Result |
| ----- | ------ |
| GET and POST exported | Yes |
| Custom fake behavior | None |
| Route protection / redirect hacks | None |
| Re-exports handlers only | Yes |

Build output includes `ƒ /api/auth/[...nextauth]` as dynamic route.

---

## 5. Session typing review

**File:** `src/types/next-auth.d.ts`

- Augments `Session.user` with `id: string` alongside `DefaultSession["user"]`.
- Matches `auth.ts` session callback.
- Minimal augmentation; `pnpm typecheck` passes.

---

## 6. Environment / secret review

| Item | Status |
| ---- | ------ |
| `AUTH_SECRET` in `.env.example` | Documented with `npx auth secret` hint |
| `DATABASE_URL` in `.env.example` | Documented (Docker port 5433) |
| `.env` in `.gitignore` | Yes |
| `.env` staged | No |
| Real secrets committed | None observed |

Local `.env` may exist for development; must never be committed.

---

## 7. Route boundary review

| Route | Current role | Auth / persistence |
| ----- | ------------ | ------------------ |
| `/platform/editor` | Public local scaffold — layout tree, section selection, hero/page-hero local draft | No auth, no save |
| `/platform/schema-demo` | Public dev proof — read-only schema preview | No auth, no editing |
| `/api/auth/[...nextauth]` | Auth.js foundation — session/OAuth hooks when providers exist | Foundation only |
| `/app/sites/[siteId]/editor` | **Future** — authenticated persisted editor | Not created |

**Decision:** Route boundaries are healthy. No premature protection. Public editor and schema-demo remain independent of auth frame.

---

## 8. Provider boundary review

**Sprint 153 does not implement a provider.** Planning direction for Sprint 154:

| Candidate | Notes |
| --------- | ----- |
| **Google OAuth** | Strong default for self-service SMB users — low friction |
| **GitHub OAuth** | Useful for developer/admin workflows; optional second provider |
| **Email magic link** | Defer until email delivery provider planning (Resend/etc.) |
| **Credentials (password)** | **Avoid for v1** — password storage, reset flows, security burden |

**Decision:** Choose first real sign-in method in **Sprint 154 — First Auth Provider Planning** before route protection becomes meaningful. Provider planning should consider business/self-service users (Google likely first).

---

## 9. Route protection / middleware boundary

| Topic | Decision |
| ----- | -------- |
| Global middleware/proxy | **Defer** — not present; avoid half-app middleware walls |
| Per-route `auth()` checks | **Preferred** when `/app/sites/[siteId]/editor` is introduced |
| Protect `/platform/editor` | **No** — remains pre-auth scaffold per Sprint 146+ |
| Protection before provider | **Meaningless** — no keys without provider |

---

## 10. Save / persistence boundary review

| Check | Result |
| ----- | ------ |
| Save API exists | No |
| Auth implies save | No — foundation only |
| `PageDraft` persistence | Future — after auth + ownership routes |
| Order of work | Provider planning → authenticated route planning → save implementation |

Guardrail searches found only documentation/comments mentioning persistence — no `saveDraft`, draft API routes, server actions, or browser storage in `src/`.

---

## 11. Manual QA / runtime boundary

**Attempted:** `curl` to `http://localhost:3000/api/auth/session` with local `AUTH_SECRET` and `DATABASE_URL` in `.env`.

**Result:** Request timed out (~10s). Postgres/Docker was not confirmed running in the verification shell (`docker` not in PATH). Database-backed Auth.js session routes require a live Postgres connection at runtime.

**Static verification (passed):** `pnpm prisma validate`, `pnpm prisma generate`, `pnpm lint`, `pnpm typecheck`, `pnpm build`.

**Not performed:** Sign-in, fake users, or session creation — correctly out of scope.

**Expected when env + DB are healthy:** Unauthenticated empty session JSON from `/api/auth/session`; no crash.

---

## 12. Next sprint decision

**Recommended: AtlasFront Sprint 156 — Google Auth Runtime Verification**

Sprint 155 wired Google in `auth.ts`. Next: runtime sign-in verification — not route protection, save APIs, or persisted editor routes yet.

**Not recommended:** Auth Foundation Repair (no defects found), Persisted Editor Route Architecture Planning (can follow provider decision), Auth Route Protection Planning (premature without provider), Pause (no business blocker).

---

## 13. Deferrals

| Topic | Status |
| ----- | ------ |
| Provider implementation | Deferred — Sprint 154 planning first |
| Login/signup UI | Deferred |
| Middleware/proxy route protection | Deferred |
| Persisted editor route (`/app/sites/[siteId]/editor`) | Deferred |
| Save API / save button | Deferred |
| Editor persistence / autosave | Deferred |
| Publish | Deferred |
| Dashboard | Deferred |
| Teams / workspaces | Deferred |
| Billing | Deferred |
| CMS / admin / ecommerce | Deferred |
| Drag-and-drop | Deferred |
| Fake users / sessions / drafts | **Forbidden** — none added |

---

*Sprint 153 — review only. No providers, login UI, middleware, save APIs, or fake auth state implemented.*
