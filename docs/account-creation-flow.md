# Email and password account creation

Daymark supports **Google sign-in** and **email/password accounts** side by side. Email accounts must complete verification, password creation, and profile setup before reaching `/app`.

Related: [`google-auth-provider-setup.md`](google-auth-provider-setup.md), [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md).

---

## Auth strategy checkpoint

| Decision | Choice |
| -------- | ------ |
| Session strategy | **Database sessions** (unchanged) — `Session` rows via Prisma adapter |
| Google | Auth.js Google provider + Prisma adapter |
| Email/password sign-in | Shared `authenticateWithPassword()` helper — Argon2id verify, then **`establishDatabaseSession()`** writes a Prisma `Session` row and Auth.js session cookie |
| Email verification / reset | Custom `EmailAuthToken` table — hashed single-use tokens, not Auth.js `VerificationToken` |
| Password storage | `PasswordCredential.passwordHash` — Argon2id via `@node-rs/argon2` |

Auth.js **Credentials** `signIn()` always stores a JWT session cookie, which does not work with `session: { strategy: "database" }`. Email/password server actions therefore bypass Credentials sign-in and create database sessions explicitly (same cookie name and shape as Google OAuth).

---

## User-facing flow

```txt
/sign-in — returning users
  ├─ Continue with Google → OAuth → callbackUrl
  └─ Sign in with email
        ├─ existing password account → /sign-in/password → database session → callbackUrl
        ├─ google-only email → error + Google CTA
        └─ unknown email → error + link to /create-account

/create-account — new users
  ├─ Continue with Google → OAuth → callbackUrl (new or existing Google account)
  └─ Continue with email
        ├─ existing password account → /sign-in/password (same callbackUrl)
        ├─ google-only email → error + Google CTA
        └─ new email → verification email → /create-account/check-email
              → link → /api/auth/email/verify-signup
              → /create-account/create-password → /create-account/profile → callbackUrl
```

Legacy aliases under `/sign-in/check-email`, `/sign-in/create-password`, and `/sign-in/profile` remain working for old links.

Password reset:

```txt
/forgot-password → generic success copy → email (if password account exists)
/reset-password?token=… → new password → /sign-in/password
```

---

## Routes

| Path | Purpose |
| ---- | ------- |
| `/sign-in` | Returning users — Google + email/password sign-in |
| `/create-account` | New users — Google + email account creation |
| `/create-account/check-email` | After requesting email verification |
| `/create-account/create-password` | New verified users set password |
| `/create-account/profile` | New email users complete profile before `/app` |
| `/sign-in/password` | Password sign-in for existing email accounts |
| `/sign-in/check-email` | Legacy alias → redirects to `/create-account/check-email` |
| `/sign-in/create-password` | Legacy alias for password setup tokens |
| `/sign-in/profile` | Legacy alias for profile setup |
| `/forgot-password` | Start reset (generic response) |
| `/reset-password` | Consume reset token |
| `/api/auth/email/verify-signup` | Verify signup email, issue password-setup token |
| `/api/auth/[...nextauth]` | Auth.js (Google + Credentials) |

### Unauthenticated redirects

| Destination | Auth entry |
| ----------- | ---------- |
| `/app/sites/new` (with or without `?template=`) | `/create-account?callbackUrl=…` |
| Other `/app` and editor routes | `/sign-in?callbackUrl=…` |

---

## callbackUrl and template preservation

- `safeCallbackUrl()` only allows same-site relative paths.
- Every auth step carries `callbackUrl` through links and hidden form fields.
- Example: `/app/sites/new?template=service-business` survives sign-in → verify → password → profile → wizard.

---

## Data model

- `PasswordCredential` — one row per user with Argon2id hash
- `EmailAuthToken` — hashed tokens with `SIGNUP_VERIFY`, `PASSWORD_SETUP`, `PASSWORD_RESET`
- `User.profileCompletedAt`, `workspaceName`, `roleIntent` — email onboarding gate

Google-only users are not required to complete `profileCompletedAt`.

---

## Email sending

Local development:

```env
EMAIL_PROVIDER=console
```

Verification and reset links are logged to the server console **and**, for signup only, shown on `/create-account/check-email` when `NODE_ENV=development` (no real inbox required).

Production requires wiring a real provider in `src/lib/auth/send-email.ts` and documenting env vars. The app does **not** pretend email is sent when no provider is configured.

---

## Security notes

- Password rules: minimum 8 characters; at least one capital letter, one number, and one symbol (shown on create/reset password forms).
- Passwords and raw tokens are never stored in plain text.
- Reset/forgot flows use generic copy — no account enumeration.
- Resend cooldown: **60 seconds** per email + token purpose (see `RESEND_COOLDOWN_MS` in `tokens.ts`).
- Password reset invalidates active sessions for that user.

---

## Verification

```bash
pnpm db:validate
pnpm db:generate   # required after schema changes; restart dev server if generate fails on Windows (EPERM)
pnpm prisma migrate deploy   # apply migrations when DATABASE_URL is available
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Tests live under `src/lib/auth/__tests__/`.
