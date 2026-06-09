# First Auth Provider Planning

**Sprint 154 — durable planning.** Chooses AtlasFront's first real Auth.js sign-in provider and defines implementation boundaries before provider scaffold, login UI, route protection, persisted editor routes, save APIs, or editor persistence. Evidence: [`first-auth-provider-planning-report.md`](first-auth-provider-planning-report.md). Prerequisites: [`auth-foundation-review-route-boundary.md`](auth-foundation-review-route-boundary.md), [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md).

Related: [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`local-postgres-dev.md`](local-postgres-dev.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **First provider** | **Google OAuth** |
| **Why Google first** | Lowest friction for SMB/self-service business users |
| **GitHub** | Second provider later — developer/admin use cases |
| **Email magic link** | Defer until outbound email provider strategy exists |
| **Credentials (password)** | **Avoid for v1** |
| **Future env vars** | `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` (+ existing `AUTH_SECRET`, `DATABASE_URL`) |
| **Local callback** | `http://localhost:3000/api/auth/callback/google` |
| **Production callback** | `https://<production-domain>/api/auth/callback/google` |
| **Login UI for scaffold** | Auth.js **default sign-in page** acceptable temporarily |
| **Custom login UI** | Later — after provider scaffold proves flow |
| **Route protection** | Still deferred — `/platform/editor` stays public |
| **Recommended Sprint 155** | **Google Auth Provider Scaffold** — **complete** — see [`google-auth-provider-scaffold-report.md`](google-auth-provider-scaffold-report.md) |
| **Recommended Sprint 156** | **Google Auth Runtime Verification** |

---

## Official docs checked (Sprint 154)

Summarized from current Auth.js documentation — not pasted in full:

| Source | Checked for |
| ------ | ----------- |
| [authjs.dev/getting-started/providers/google](https://authjs.dev/getting-started/providers/google) | Google provider import, env vars, callback URL pattern |
| [authjs.dev/guides/environment-variables](https://authjs.dev/guides/environment-variables) | `AUTH_[PROVIDER]_ID` / `AUTH_[PROVIDER]_SECRET` inference |
| [authjs.dev/getting-started/migrating-to-v5](https://authjs.dev/getting-started/migrating-to-v5) | v5 config shape, `AUTH_SECRET`, `AUTH_URL` / host auto-detect |
| [authjs.dev/getting-started/deployment](https://authjs.dev/getting-started/deployment) | Production callback URLs, `AUTH_TRUST_HOST` behind proxy |
| [authjs.dev/reference/nextjs](https://authjs.dev/reference/nextjs) | Next.js App Router integration, env inference rules |

**Relevant implementation notes:**

- Google provider ships inside `next-auth` — `import Google from "next-auth/providers/google"`; **no extra npm package** for Sprint 155.
- With `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` set, Auth.js v5 **auto-infers** client id/secret — config can be `providers: [Google]` without manual `clientId`/`clientSecret` unless custom names are used.
- Next.js callback URL pattern: **`/api/auth/callback/google`** (full URL = origin + that path).
- `AUTH_SECRET` is required at runtime in production (`MissingSecretError` if absent).
- `AUTH_URL` is often auto-detected from request headers in v5; set explicitly or use `AUTH_TRUST_HOST=true` when behind a reverse proxy.
- Database sessions (already configured) work with OAuth providers via Prisma adapter — `User` / `Account` / `Session` rows created on first real sign-in.

---

## 1. Provider planning purpose

AtlasFront needs a **real provider** next so future work can:

```txt
User signs in with Google
  → Auth.js + Prisma adapter creates User / Account / Session
  → session.user.id available server-side
  → future: list owned SiteRecords
  → future: authorize /app/sites/[siteId]/editor
  → future: authorize draft save with owner check
```

**Sprint 154 does not implement any of this.** It only chooses the first provider and documents boundaries for Sprint 155.

---

## 2. Candidate providers

| Provider | Fit for v1 | Notes |
| -------- | ---------- | ----- |
| **Google OAuth** | **Best first** | Familiar to SMB users; Auth.js built-in; no extra package |
| **GitHub OAuth** | Defer | Good for developers; weak default for everyday business customers |
| **Email magic link** | Defer | User-friendly but needs outbound email infra (contact email still deferred) |
| **Credentials** | Avoid | Passwords, reset flows, abuse controls — wrong first step |
| Microsoft / Entra | Optional later | Enterprise customers; not v1 default |
| Apple | Optional later | Mobile-heavy audiences; extra Apple developer setup |

---

## 3. Google OAuth review

| Question | Answer |
| -------- | ------ |
| Lowest friction for SMB/self-service? | **Yes** — "Sign in with Google" is widely understood |
| Aligns with self-service product direction? | **Yes** — non-technical business owners typically have Google accounts |
| Auth.js env inference? | **Yes** — `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` |
| Login UI required now? | **No** — default Auth.js sign-in page sufficient for scaffold |
| Route protection required now? | **No** |

**Decision:** **Google OAuth is the first provider.**

---

## 4. GitHub OAuth review

| Question | Answer |
| -------- | ------ |
| Useful for developer/admin users? | Yes — good for internal tooling or future admin layer |
| Appropriate first provider for SMB product? | No — skews toward technical users |
| Second provider later? | Yes — when developer/admin workflows need it |

**Decision:** **Defer GitHub** until after Google scaffold and product need is clear.

---

## 5. Email magic link review

| Question | Answer |
| -------- | ------ |
| User-friendly? | Yes |
| Requires email provider? | Yes — Resend/SendGrid/etc. (contact delivery still 501 / unselected) |
| Infrastructure overlap? | Would duplicate deferred email-provider planning |
| Right for first provider? | No — too much external setup for v1 |

**Decision:** **Defer email magic link** until outbound email strategy is chosen.

---

## 6. Credentials provider review

| Question | Answer |
| -------- | ------ |
| Password storage burden? | Yes |
| Reset / verification / abuse controls? | Yes — significant scope |
| Appropriate for v1? | No |

**Decision:** **Avoid Credentials provider for v1.**

---

## 7. Environment variable plan

**Already required (Sprint 152+):**

```txt
AUTH_SECRET=replace-with-generated-secret
DATABASE_URL=postgresql://atlasfront:atlasfront@localhost:5433/atlasfront?schema=public
```

**Add in Sprint 155 scaffold** (placeholders in `.env.example` only — no real secrets):

```txt
AUTH_GOOGLE_ID=replace-with-google-client-id
AUTH_GOOGLE_SECRET=replace-with-google-client-secret
```

**Optional later (production / proxy):**

```txt
AUTH_URL=https://your-production-domain.com
AUTH_TRUST_HOST=true
```

Sprint 154 does **not** update `.env.example` — that belongs to the implementation sprint.

---

## 8. Google Cloud / OAuth app setup boundary

Configured **outside the repo** when Sprint 155 runs (human setup in Google Cloud Console):

| Step | Detail |
| ---- | ------ |
| Create OAuth 2.0 Client ID | Web application type |
| **Authorized redirect URI (local)** | `http://localhost:3000/api/auth/callback/google` |
| **Authorized redirect URI (production)** | `https://<production-domain>/api/auth/callback/google` |
| **Authorized JavaScript origins (if required)** | `http://localhost:3000`, production origin |
| OAuth consent screen | Configure app name, support email, scopes |
| Test users | Add during development if app is in "Testing" publishing state |

Google allows **multiple redirect URIs** on one OAuth client — local and production can share one client or use separate clients per environment.

**Do not commit** client IDs or secrets to git.

---

## 9. Login UI boundary

| Option | When |
| ------ | ---- |
| **Auth.js default sign-in** (`/api/auth/signin`) | **Sprint 155 scaffold** — acceptable temporary entry |
| Minimal internal `/login` route linking to `signIn("google")` | Optional polish sprint |
| Polished self-service login UI | Later — before or with persisted editor launch |

**Decision:** Provider scaffold may use **default Auth.js pages** first. Custom login UI is **not** a blocker for Sprint 155.

---

## 10. Route protection boundary

| Route / mechanism | Sprint 155+ boundary |
| ----------------- | -------------------- |
| `/platform/editor` | **Stays public** — local-only scaffold |
| `/platform/schema-demo` | **Stays read-only** dev bench |
| `/api/auth/[...nextauth]` | Auth foundation + provider callbacks only |
| `/app/sites/[siteId]/editor` | **Not created** until persisted editor sprint |
| Middleware / proxy | **Deferred** |
| Per-route `auth()` | **Future** preferred pattern for app routes |

Adding Google does **not** imply protecting `/platform/editor` or adding middleware.

---

## 11. Database / user creation boundary

When Google is implemented and a **real user** signs in:

- Prisma adapter creates **`User`** row (internal `id` → `session.user.id`).
- **`Account`** row links Google provider + `providerAccountId`.
- **`Session`** row for database session strategy (already configured).

**Not in provider sprint:**

- Fake / seed users
- Automatic `Site` creation on sign-in
- Onboarding wizard
- Default site provisioning

Site creation remains a **later** sprint after authenticated routes are planned.

---

## 12. Runtime testing boundary

Sprint 155 should test (with real Google OAuth app + local credentials):

| Prerequisite | Check |
| ------------ | ----- |
| `AUTH_SECRET` set | Yes |
| `DATABASE_URL` set + Postgres running | Yes (`docker compose up -d`) |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` set locally | Yes |
| `/api/auth/session` before sign-in | Empty / null session |
| Visit `/api/auth/signin` | Default sign-in page lists Google |
| Complete Google sign-in | Redirect through `/api/auth/callback/google` |
| After sign-in | `User` + `Account` + `Session` rows in database |
| `/api/auth/session` after sign-in | Session with `user.id` |

**No fake auth.** No seed users. Real Google test account only.

---

## 13. Provider implementation scope preview (Sprint 155)

If Google is chosen (this planning doc confirms it), Sprint 155 may:

| In scope | Out of scope |
| -------- | ------------ |
| Add `Google` to `providers` in `auth.ts` | Login UI polish |
| Update `.env.example` with Google placeholders | Route protection / middleware |
| Document Google Cloud setup steps | `/app/sites/[siteId]/editor` |
| `pnpm lint` / `typecheck` / `build` | Save API / persistence |
| Runtime test if local OAuth credentials exist | Fake users / sessions |
| No new npm packages (Google from `next-auth`) | Site creation on sign-in |

---

## 14. Security / privacy boundary

- **No secrets** in git — `.env` only locally.
- **No Credentials provider** — no password storage.
- **No fake users** or test sessions committed.
- **No route protection** without meaningful authenticated routes.
- **Server-side `auth()`** remains the trust boundary for future app routes — never trust client-reported user id.
- Google `email_verified` available in profile for future domain restrictions if needed (not required v1).

---

## 15. Next sprint decision

**Recommended: AtlasFront Sprint 156 — Google Auth Runtime Verification**

Sprint 155 added Google to `auth.ts`. Next: verify sign-in flow with real Google OAuth credentials and Postgres.

---

## 16. Deferrals

| Topic | Status |
| ----- | ------ |
| GitHub / email / credentials providers | Deferred |
| Custom login/signup UI polish | Deferred |
| Middleware / proxy route protection | Deferred |
| Persisted editor route | Deferred |
| Save API / editor persistence | Deferred |
| Onboarding / site creation after sign-in | Deferred |
| Publish / dashboard | Deferred |
| Teams / workspaces / billing | Deferred |
| CMS / admin / ecommerce | Deferred |
| Drag-and-drop | Deferred |

---

*Sprint 154 — planning only. No provider, login UI, middleware, save APIs, or fake auth state implemented.*
