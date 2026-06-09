# Auth Entry Route Review And Navigation Boundary Planning

**Sprint 161 — durable planning.** Reviews the shipped `/sign-in` route and decides **where sign-in links appear**, **where login leads after success**, and the **sequenced roadmap** from a working sign-in to a real authenticated destination — without implementing route protection, onboarding, save APIs, or persistence in this sprint. Prerequisites: [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md), [`auth-entry-ui-planning.md`](auth-entry-ui-planning.md).

Related: [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md), [`auth-dependency-version-policy.md`](auth-dependency-version-policy.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Does `/sign-in` work?** | **Yes** — Google sign-in, sign-out, `pages.signIn`/`pages.error`, `callbackUrl` forwarding all verified (Sprint 160 + follow-ups). |
| **Post-login destination now?** | **Keep `/` (home)** as the default `redirectTo`; honor a relative `callbackUrl` when present. |
| **A real signed-in destination?** | **Deferred to the roadmap below** — needs an owned Site + persisted editor, which do not exist yet. |
| **Add nav sign-in links now?** | **No.** Decide placement here; implement in a small, separate follow-up once a destination exists. |
| **Where will links eventually live?** | Future **app shell** top bar (primary); optionally a single marketing entry point. **Not** on `/platform/editor` or recipes. |
| **Protect `/platform/editor` now?** | **No** — stays public local scaffold. |
| **Route protection?** | **Deferred** until the first authenticated app route exists (per-route `auth()` + owner checks; middleware later). |
| **Does Sprint 161 implement anything?** | **No** — planning only. |
| **Recommended Sprint 162** | **Persisted Editor Route Architecture Planning** (concrete `/app/sites/[siteId]/editor` design). |

---

## 1. Purpose

Sprint 160 gave AtlasFront a working, honest `/sign-in`. The audit surfaced that **sign-in currently leads nowhere** — after login the user lands back on the marketing home with no signed-in product surface. This is expected (no protected area exists), but it means the auth investment has no payoff yet.

This sprint does **not** rush to build that surface. It **reviews the entry route**, **decides link placement and the post-login destination**, and **sequences** the remaining work so each future step stays small and within guardrails.

---

## 2. Current auth entry state (verified)

| Surface | State |
| ------- | ----- |
| `/sign-in` | Public; Google button; signed-in identity + **Sign out**; honors `?callbackUrl`; shows retry message on `?error` |
| `/api/auth/signin` | 302 → `/sign-in?callbackUrl=...` (via `pages.signIn`) |
| `/api/auth/error` | → `/sign-in` (via `pages.error`) |
| Post-login redirect | Relative `callbackUrl` if safe, else `/` |
| Nav sign-in link | **None** anywhere |
| Protected app area | **None** |

---

## 3. Post-login destination decision

| Phase | Destination | Rationale |
| ----- | ----------- | --------- |
| **Now** | `/` (home), or a safe relative `callbackUrl` | No authenticated surface exists; home is honest and safe. |
| **Next** | A minimal **signed-in landing** (e.g. `/app`) showing identity + "no sites yet" | Gives login a real, honest payoff before the editor exists. |
| **Later** | First-site **onboarding** → **persisted editor** (`/app/sites/[siteId]/editor`) | The true product destination; depends on Site/PageDraft wiring. |

**Decision:** keep the current default for Sprint 161. A minimal `/app` landing is the **smallest** next step that makes login meaningful; it is a candidate for Sprint 163 (see roadmap) and must not auto-create Site/PageDraft rows.

---

## 4. Navigation / entry-link boundary

| Location | Link now? | Future? |
| -------- | --------- | ------- |
| Marketing header (`/`, `/about`, …) | **No** | Optional single "Sign in" entry once a destination exists |
| `/platform/editor` | **No** | **No** until the editor is an authenticated product surface |
| `/platform/schema-demo`, `/recipes` | **No** | **No** — dev/reference surfaces stay separate |
| Future app shell top bar | N/A | **Yes** — primary product auth nav (sign-in/out, account) |

**Decision:** do not add links in Sprint 161. When a destination exists, add **one** intentional entry point (app shell first), not scattered marketing links.

---

## 5. Route protection boundary

- **No middleware/proxy** in this sprint.
- First protected route arrives **with** the persisted editor; protect it **per-route** with server-side `auth()` + ownership checks (consistent with [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md)).
- Global middleware remains **deferred** until multiple protected routes justify it.
- `callbackUrl` forwarding is already in place, so "log in and return here" will work when protection lands.

---

## 6. Roadmap — from working sign-in to a real destination

This sequences the audit's strategic gaps (post-login destination; unused `Site`/`PageDraft` tables) into **small, guard-railed, individually shippable** sprints. Each builds on prior planning docs; **none are implemented in Sprint 161.**

| Step | Candidate sprint | Scope | Guardrail |
| ---- | ---------------- | ----- | --------- |
| 1 | **162 — Persisted Editor Route Architecture Planning** | Concrete design for `/app/sites/[siteId]/editor`: params, data load, auth/ownership gate, relation to `/platform/editor` | Planning only |
| 2 | **163 — Minimal Signed-In Landing (`/app`)** | Server-rendered landing: identity + "no sites yet"; protected by `auth()`; sign-out | No Site creation, no editor, no save |
| 3 | **164 — First-Site Onboarding Architecture Planning** | How a signed-in user creates their first `Site` + `PageDraft` (from a seed `PageSchema`) | Planning only |
| 4 | **165 — Persisted Editor Route Scaffold** | Build `/app/sites/[siteId]/editor`, read-only first, loading a real `PageDraft`; per-route ownership | Read/load only; no save yet |
| 5 | **166 — Draft Save API** | Implement the planned `PUT /api/sites/.../draft` contract ([`draft-save-boundary-planning.md`](draft-save-boundary-planning.md)) | Owner-only; no publish |
| 6 | **167 — Editor Persistence Wiring** | Connect the editable hero/page-hero drafts to save/load via the API | No publish, no DnD, no new section types |

This is the path that finally **uses `Site`/`PageDraft`** — deliberately, one safe step at a time, rather than in a single high-risk change.

---

## 7. Dependency / stack posture

Auth runs on the `next-auth` v5 **beta**; the version posture and upgrade triggers are recorded in [`auth-dependency-version-policy.md`](auth-dependency-version-policy.md). No upgrade is part of this roadmap unless a trigger fires.

---

## 8. Deferrals

`/account`, dashboard, teams/workspaces, publish, billing, CMS/admin, ecommerce, DnD/reorder, inline preview editing, new editable section types, global middleware, marketing sign-in links, and any auto-creation of Site/PageDraft on sign-in — all remain deferred.

---

## 9. Next sprint decision

**Recommended: AtlasFront Sprint 162 — Persisted Editor Route Architecture Planning.**

Sign-in is solid and its boundaries are now decided. The highest-value, lowest-risk next step is to design the authenticated `/app/sites/[siteId]/editor` route concretely, so the subsequent landing/onboarding/save steps have a target. Implementation stays deferred until that design exists.

---

*Sprint 161 — planning only. No nav links, route protection, persisted editor route, onboarding, save API, or persistence implemented. `/platform/editor` and `/platform/schema-demo` unchanged.*

## 10. Sprint 162 outcome

Persisted editor route architecture planned — see [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md). **`/app/sites/[siteId]/editor`** designed with auth/ownership gate and Prisma load path.

## 11. Sprint 163 outcome

Minimal `/app` landing shipped — see [`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md). **Recommended Sprint 164:** First Site Onboarding Architecture Planning.
