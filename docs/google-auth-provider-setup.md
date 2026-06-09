# Google Auth Provider Setup

**Sprint 155 — durable setup guide.** Configures Google OAuth for AtlasFront Auth.js outside the repo. Prerequisites: [`auth-foundation-scaffold-report.md`](auth-foundation-scaffold-report.md), [`first-auth-provider-planning.md`](first-auth-provider-planning.md). Evidence: [`google-auth-provider-scaffold-report.md`](google-auth-provider-scaffold-report.md).

Related: [`local-postgres-dev.md`](local-postgres-dev.md).

---

## What is configured in code

- `auth.ts` imports `Google` from `next-auth/providers/google` and sets `providers: [Google]`.
- Auth.js v5 **auto-infers** `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` — do not hardcode client id/secret in `auth.ts`.
- Prisma adapter and **database sessions** remain unchanged.

---

## Required environment variables

| Variable | Purpose |
| -------- | ------- |
| `AUTH_SECRET` | Session signing — `npx auth secret` |
| `DATABASE_URL` | Postgres for Prisma adapter (see [`local-postgres-dev.md`](local-postgres-dev.md)) |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |

Copy `.env.example` to `.env` and replace placeholders locally. **Never commit `.env`.**

---

## Google Cloud Console setup

1. Open [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials.
2. Configure **OAuth consent screen** (app name, support email, scopes as needed).
3. Create **OAuth 2.0 Client ID** → type **Web application**.
4. Add **Authorized redirect URIs**:

| Environment | Redirect URI |
| ----------- | ------------ |
| Local dev | `http://localhost:3000/api/auth/callback/google` |
| Production | `https://<your-production-domain>/api/auth/callback/google` |

5. Optionally add **Authorized JavaScript origins**: `http://localhost:3000` and production origin.
6. Copy **Client ID** and **Client secret** into local `.env` as `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`.

If the app is in **Testing** publishing state, add test users on the consent screen.

Google allows **multiple redirect URIs** on one OAuth client — local and production can share one client.

---

## Runtime prerequisites

Before testing sign-in:

```bash
docker compose up -d
```

Ensure `.env` has **all four** variables set to real values (not placeholders):

| Variable | Required |
| -------- | -------- |
| `AUTH_SECRET` | Yes — `npx auth secret` |
| `DATABASE_URL` | Yes — Postgres on port 5433 |
| `AUTH_GOOGLE_ID` | Yes — from Google Cloud Console |
| `AUTH_GOOGLE_SECRET` | Yes — from Google Cloud Console |

Sprint 156–157 verified: without `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`, `/api/auth/signin` renders Google but OAuth redirect/callback cannot complete. See [`google-auth-runtime-verification-report.md`](google-auth-runtime-verification-report.md) and [`google-auth-runtime-setup-repair-report.md`](google-auth-runtime-setup-repair-report.md).

**Human checklist (must complete before full sign-in test):**

1. Create OAuth 2.0 Web client in Google Cloud Console
2. Add redirect URI `http://localhost:3000/api/auth/callback/google`
3. Copy Client ID → `AUTH_GOOGLE_ID` in local `.env`
4. Copy Client secret → `AUTH_GOOGLE_SECRET` in local `.env`
5. Restart dev server and sign in at `/api/auth/signin`

**Sprint 158 verified:** Real Google sign-in creates User, Account (google), and Session rows only — no Site or PageDraft. See [`auth-provider-review-sign-in-boundary-report.md`](auth-provider-review-sign-in-boundary-report.md).

Start the app:

```bash
pnpm dev
```

---

## Runtime test checklist

| Step | Expected |
| ---- | -------- |
| `GET /api/auth/session` (logged out) | Empty / null session JSON |
| `GET /api/auth/signin` | Redirects (302) to the custom `/sign-in` page (Sprint 160); `/sign-in` lists the Google button |
| Click Google sign-in | Redirect to Google consent |
| After consent | Redirect to `/api/auth/callback/google` then app |
| Database | `User`, `Account`, `Session` rows created via Prisma adapter |

Use a **real Google account** only — no fake users or seed scripts.

---

## What this sprint does not include

- Custom login/signup UI
- Middleware or route protection
- `/app/sites/[siteId]/editor`
- Save API or editor persistence
- Automatic site creation on sign-in
- Fake users or sessions

---

*Sprint 155 — Google provider in `auth.ts`; setup credentials outside the repo.*
