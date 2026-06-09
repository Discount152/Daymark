# Auth Entry UI Planning

**Sprint 159 — durable planning.** Defines how AtlasFront users reach sign-in now that Google OAuth works, before custom UI, route protection, persisted editor, onboarding, or save APIs. Evidence: [`auth-entry-ui-planning-report.md`](auth-entry-ui-planning-report.md). Prerequisites: [`auth-provider-review-sign-in-boundary-report.md`](auth-provider-review-sign-in-boundary-report.md), [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md).

Related: [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Current entry point** | **`/sign-in`** — minimal Atlas scaffold (Sprint 160); `/api/auth/signin` redirects here |
| **Temporary sign-in** | **Minimal `/sign-in`** — not final product branding |
| **Future product route** | **`/sign-in`** evolves to final branded login; same Auth.js wrapper |
| **`/account`** | **Deferred** until persisted app shell exists |
| **Nav sign-in links now** | **No** — not on marketing routes or `/platform/editor` |
| **Signed-in UX now** | Minimal — `/sign-in` shows identity + **Sign out** (Sprint 160); none elsewhere in app chrome |
| **Onboarding on sign-in** | **No** — no Site/PageDraft auto-creation |
| **`/platform/editor`** | **Stays public** — no sign-in link yet |
| **Route protection** | **Deferred** until `/app/sites/[siteId]/editor` planning |
| **Recommended Sprint 160** | **Auth Entry UI Scaffold** — **complete** ([`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md)); **Sprint 161** review + roadmap also complete ([`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md)); next: **Sprint 162 — Persisted Editor Route Architecture Planning** |

---

## Official docs checked (Sprint 159)

Summarized from current Auth.js documentation:

| Source | Notes |
| ------ | ----- |
| [authjs.dev/getting-started/session-management/login](https://authjs.dev/getting-started/session-management/login) | `signIn()` / `signOut()` from `@/auth`; `signIn("google")` direct provider; default sign-in at `/api/auth/signin` when no custom page |
| [authjs.dev/getting-started/session-management/custom-pages](https://authjs.dev/getting-started/session-management/custom-pages) | `pages: { signIn: "/sign-in" }` overrides default; route must exist |
| [authjs.dev/guides/pages/signin](https://authjs.dev/guides/pages/signin) | Custom page uses server action + `signIn()`; provider map pattern for buttons |
| [authjs.dev/reference/nextjs](https://authjs.dev/reference/nextjs) | `auth()` for session in App Router; `redirectTo` option on sign-in |

**Implementation-relevant notes for future scaffold:**

- Default: unconfigured `signIn()` redirects to `/api/auth/signin`.
- Custom: set `pages.signIn: "/sign-in"` in `auth.ts` and build `src/app/sign-in/page.tsx`.
- Branded button: server action calling `await signIn("google", { redirectTo: "/" })` (or future onboarding path).
- Session: server `const session = await auth()` — never trust client-reported user id.
- Sign-out: server action `await signOut()` from app shell later; no dedicated `/sign-out` page needed.

---

## 1. Auth entry planning purpose

Google sign-in works (Sprint 158). Users need a **planned path** from marketing/product surfaces to auth without:

- protecting `/platform/editor` too early,
- implying dashboard/onboarding exists,
- or adding save/persistence.

Auth entry planning connects verified sign-in → future `/sign-in` → future onboarding → owned Site → persisted editor → draft save.

**Sprint 159 does not implement any UI.**

---

## 2. Current auth entry state

| Surface | Status |
| ------- | ------ |
| `/api/auth/signin` | Redirects to `/sign-in` via `pages.signIn` |
| `/sign-in` | **Exists** — minimal Atlas scaffold (Sprint 160) |
| `/account` | **Does not exist** |
| Marketing header sign-in link | **None** |
| `/platform/editor` sign-in link | **None** |
| Account menu / signed-in chrome | **None** |
| Protected app area | **None** |

`auth.ts` exports `signIn` / `signOut`; `/sign-in` uses `signIn("google")` server action.

---

## 3. Temporary vs final auth entry

| Phase | Entry | When |
| ----- | ----- | ---- |
| **Now (Sprint 158–159)** | `/api/auth/signin` default page | Acceptable scaffolding |
| **Next (Sprint 160)** | Branded `/sign-in` + `pages.signIn` in `auth.ts` | Product-friendly minimum |
| **Later** | App shell nav + account menu | After persisted editor / onboarding planning |

**Decision:** Default Auth.js sign-in is **acceptable temporarily**. Branded `/sign-in` should ship **before** persisted editor routes, but **after** this planning sprint — not in Sprint 159.

---

## 4. Future `/sign-in` route boundary

| Question | Decision |
| -------- | -------- |
| Public route? | **Yes** |
| Redirect if already signed in? | **Yes, later** — e.g. to `/` or future dashboard (not Sprint 160) |
| Auth mechanism? | `signIn("google")` via server action or form post |
| Providers shown? | **Google only** for v1 |
| Product copy? | **Yes** — simple self-service builder messaging |
| Separate from `/api/auth/signin`? | **Yes** — branded UX; Auth.js still handles OAuth under `/api/auth/*` |

**`/sign-in` is a branded UI wrapper** around Auth.js — not a custom OAuth implementation.

**Do not implement in Sprint 159.**

---

## 5. Future `/account` boundary

| Question | Decision |
| -------- | -------- |
| Needed soon? | **No** |
| Depends on route protection? | **Yes** — only meaningful with authenticated app routes |
| Profile/settings? | Defer until persisted app exists |

**`/account` deferred** until after persisted editor shell and onboarding planning.

---

## 6. Navigation / entry point boundary

| Location | Sign-in link now? | Future? |
| -------- | ----------------- | ------- |
| Marketing site header (`/`, `/about`, …) | **No** | Yes — product landing phase |
| `/platform/editor` | **No** | No until editor is authenticated product |
| Future app shell top bar | N/A | **Yes** — primary product entry |
| Framework docs / recipes | **No** | Stay separate from product auth |

**Decision:** Do not add nav links in Sprint 160 without scope — scaffold `/sign-in` route first; link from one intentional entry (e.g. future product CTA or minimal header) in a follow-on sprint if needed.

---

## 7. Signed-in / signed-out UX boundary

**Signed out (future `/sign-in`):**

- Headline: simple, non-technical (“Sign in to build your site”)
- Primary CTA: **Sign in with Google**
- Short trust copy (account required for saved sites — honest, not overselling)

**Signed in (future app shell):**

- Show user name or email (from session)
- **Continue** → future onboarding or site list (not implemented)
- **Sign out** → `signOut()` server action

**Do not implement in Sprint 159.**

---

## 8. Sign-out boundary

- No branded `/sign-out` page.
- **Sprint 160 update:** `/sign-in` itself now calls Auth.js `signOut({ redirectTo: "/sign-in" })` for signed-in visitors; future account menu / app shell will reuse the same helper.
- Default Auth.js sign-out behavior remains for direct `/api/auth/signout` visits.

---

## 9. Onboarding handoff boundary

**Future flow (not implemented):**

```txt
sign in
  → if no Site records → onboarding / create site
  → create Site + initial PageDraft
  → open /app/sites/[siteId]/editor
```

**Sprint 159+ guardrails:**

- No Site/PageDraft creation on sign-in.
- No onboarding wizard.
- No auto-redirect to editor after sign-in (Sprint 160 scaffold may redirect to `/` only).

---

## 10. Persisted editor route boundary

| Route | Role |
| ----- | ---- |
| `/platform/editor` | Public local scaffold — **unchanged** |
| `/app/sites/[siteId]/editor` | Future authenticated persisted editor |

**Order:** Auth entry UI scaffold (Sprint 160) **before** persisted editor route architecture — users need a product sign-in surface before protected app routes matter.

---

## 11. Route protection boundary

- **No middleware/proxy** in Sprint 159 or 160 scaffold.
- **No protection** of `/platform/editor`.
- Future `/app/*` routes: per-route `auth()` + ownership checks.
- Route protection waits until persisted editor route planning.

---

## 12. UI tone / product copy boundary

Auth entry should be:

- Simple, non-technical, self-service oriented
- Google-first (one button for v1)
- Honest — no “dashboard ready” or “your site is saved” messaging yet

Avoid framework jargon, developer OAuth terminology in user-facing copy, and fake product completeness.

---

## 13. Implementation scope preview (Sprint 160)

**Possible Sprint 160 — Auth Entry UI Scaffold:**

| In scope | Out of scope |
| -------- | ------------ |
| `src/app/sign-in/page.tsx` branded layout | `/account` |
| `pages: { signIn: "/sign-in" }` in `auth.ts` | Route protection / middleware |
| Google button via `signIn("google")` server action | Onboarding |
| Simple product copy | Save API / persistence |
| Build/lint/typecheck pass | Nav links across whole site (optional minimal link only if justified) |

---

## 14. Security / privacy boundary

- No provider secrets in UI or docs.
- No client-trusted `user.id` — server `auth()` only.
- No fake identity or test users in repo.
- Session cookies HTTP-only (Auth.js default).

---

## 15. Next sprint decision

**Recommended: AtlasFront Sprint 160 — Auth Entry UI Scaffold** — **complete** ([`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md)).

`/sign-in` scope was clear and bounded — shipped without route protection, onboarding, or save APIs. **Sprint 161** (review + destination roadmap) is complete; **next: Sprint 162 — Persisted Editor Route Architecture Planning.**

---

## 16. Deferrals

| Topic | Status |
| ----- | ------ |
| Custom sign-up funnel | Deferred |
| `/account` page | Deferred |
| Dashboard | Deferred |
| Middleware / route protection | Deferred |
| Persisted editor route | Deferred |
| Onboarding / site creation on sign-in | Deferred |
| Draft save/load | Deferred |
| Publish / billing / teams | Deferred |
| CMS / admin / ecommerce | Deferred |
| DnD | Deferred |

---

*Sprint 159 — planning only. Sprint 160 shipped minimal `/sign-in` scaffold — see [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md). No `/account`, nav links, or route protection.*
