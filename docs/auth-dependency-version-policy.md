# Auth Dependency Version Policy

**Decision record.** Captures AtlasFront's posture on the `next-auth` (Auth.js v5) **beta** dependency and the surrounding bleeding-edge stack, surfaced by the Sprint 160 full-project audit. Prerequisites: [`first-auth-provider-planning.md`](first-auth-provider-planning.md), [`auth-foundation-scaffold-report.md`](auth-foundation-scaffold-report.md).

Related: [`google-auth-provider-setup.md`](google-auth-provider-setup.md), [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md).

---

## Decision (summary)

| Question | Decision |
| -------- | -------- |
| **Stay on `next-auth` v5 beta?** | **Yes — for now.** `5.0.0-beta.31` is the current canonical Auth.js v5 line; v5 stable is not yet released. |
| **Downgrade to v4?** | **No.** v4 is a backward step; the database-session + App Router patterns we use are v5-native. |
| **Pin strategy?** | **Exact pin** — `next-auth` and `@auth/prisma-adapter` are not floated with `^` on the auth-critical line; bump only deliberately. |
| **Upgrade now?** | **No.** Defer to a dedicated upgrade sprint triggered by v5.0.0 stable or a security advisory. |
| **Who decides a bump?** | Deliberate sprint with a sign-in smoke test, not an incidental dependency change. |

---

## Why this is acceptable today

- **The API surface we use is small and stable across late v5 betas:** `NextAuth({...})`, the exported `handlers`/`auth`/`signIn`/`signOut`, `PrismaAdapter`, `session.strategy: "database"`, the `session` callback, and `pages.signIn` / `pages.error`. These have not churned between recent betas.
- **No deep/internal APIs are used** — no custom adapters, no edge middleware auth, no experimental callbacks. Less surface area means less breakage risk on a bump.
- **Auth.js v5 is the supported path** for Next.js App Router + database sessions. v4 would require rewriting to the legacy `getServerSession` model.

## Risks (acknowledged)

| Risk | Notes |
| ---- | ----- |
| Beta API changes between releases | A future beta could rename options or change defaults. |
| Adapter/version skew | `@auth/prisma-adapter` and `next-auth` must move together. |
| Stable release migration | `5.0.0` stable may include final breaking changes vs beta. |
| Runtime dependency on DB | `strategy: "database"` means sign-in needs a live `DATABASE_URL`; `pnpm build` can pass without one, masking misconfig. |
| Surrounding stack is bleeding-edge | Next.js 16, React 19, and the React Compiler (`reactCompiler: true`) compound upgrade-timing risk. |

## Mitigations (in force)

1. **Exact version pins** on `next-auth` and `@auth/prisma-adapter` — no silent minor/patch drift on auth.
2. **Minimal API surface** — keep custom auth logic thin so upgrades are low-effort.
3. **Sign-in smoke test on any bump** — verify `/sign-in` → Google → session created, plus `/api/auth/signin` redirect and `/api/auth/signout`.
4. **No production deploy without** a real `DATABASE_URL`, generated `AUTH_SECRET`, and (behind a proxy) explicit `AUTH_URL` / `trustHost` — tracked, not yet set in code.

## Upgrade triggers (watch list)

- `next-auth` **5.0.0 stable** released → schedule an auth upgrade sprint.
- A **security advisory** affecting `next-auth` or `@auth/prisma-adapter`.
- A required feature only available in a newer beta/stable.

When triggered: bump in isolation, read the v5 migration notes, run the sign-in smoke test, and record the result.

---

*Decision record — no code change. Captures the version posture for the Auth.js v5 beta dependency as of Sprint 160.*
