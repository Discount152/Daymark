# Auth Provider And Session Strategy Planning

**Sprint 146 — durable planning.** Defines how AtlasFront will eventually authenticate users and map sessions to `ownerUserId` for site/draft authorization — before auth packages, login UI, middleware, database, or save APIs. Prerequisites: [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md).

Related: [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **What must auth provide?** | Stable **`userId`**, server-verifiable session, owner checks for SiteRecord |
| **Session minimum?** | `userId` + `email` (email for account recovery/support) |
| **Internal UserRecord?** | **Yes** — `ownerUserId` references internal id; provider id stored separately |
| **Planned provider direction?** | **Auth.js (NextAuth v5)** — preferred; alternatives documented |
| **Protect `/platform/editor`?** | **No** — remains pre-auth static seed scaffold |
| **Authenticated editor route?** | **`/app/sites/[siteId]/editor`** — session + ownership required |
| **Route protection pattern?** | Server-side session check in route/layout + ownership verify per request |
| **Middleware?** | **Optional later** — per-route server checks first; defer global middleware |
| **Anonymous persisted drafts?** | **No** |
| **Owner-only v1?** | **Yes** — teams/workspaces deferred |
| **Auth before database?** | **Plan auth direction first**; database adapter wired when storage sprint runs |
| **Sprint 146 implements anything?** | **No** — planning only |
| **Recommended Sprint 148** | **Database And Storage Strategy Planning** — **complete** — see [`database-storage-strategy-planning.md`](database-storage-strategy-planning.md) |
| **Recommended Sprint 149** | **Database Schema Architecture Planning** — **complete** — see [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md) |
| **Recommended Sprint 150** | **Prisma Schema Scaffold** — **complete** — see [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) |
| **Recommended Sprint 151** | **Prisma Migration Environment Setup** — **complete** |
| **Recommended Sprint 152** | **Auth Foundation Scaffold** — **complete** — see [`auth-foundation-scaffold-report.md`](auth-foundation-scaffold-report.md) |
| **Recommended Sprint 153** | **Auth Foundation Review And Route Boundary** — **complete** — see [`auth-foundation-review-route-boundary-report.md`](auth-foundation-review-route-boundary-report.md) |
| **Recommended Sprint 154** | **First Auth Provider Planning** — **complete** — see [`first-auth-provider-planning-report.md`](first-auth-provider-planning-report.md) |
| **First provider (Sprint 154)** | **Google OAuth** |
| **Recommended Sprint 155** | **Google Auth Provider Scaffold** — **complete** — see [`google-auth-provider-scaffold-report.md`](google-auth-provider-scaffold-report.md) |
| **Recommended Sprint 159** | **Auth Entry UI Planning** — **complete** — see [`auth-entry-ui-planning-report.md`](auth-entry-ui-planning-report.md) |
| **Recommended Sprint 160** | **Auth Entry UI Scaffold** — **complete** — see [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md) |
| **Recommended Sprint 161** | **Auth Entry Route Review And Navigation Boundary** — **complete** — see [`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md) |
| **Recommended Sprint 162** | **Persisted Editor Route Architecture Planning** — **complete** — see [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md) |
| **Recommended Sprint 163** | **Minimal Signed-In Landing (`/app`)** — **complete** — see [`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md) |
| **Recommended Sprint 164** | **First Site Onboarding Architecture Planning** |

---

## 1. Auth strategy purpose

### What auth must eventually enable

```txt
User signs in
  → server resolves session → internal userId
  → list/load SiteRecords where ownerUserId === userId
  → authorize /app/sites/[siteId]/editor
  → authorize draft load/save with owner check
  → set PageDraftRecord.updatedByUserId on save
  → (future) authorize publish
```

### Questions auth must answer

| Question | Future answer |
| -------- | ------------- |
| Who is the current user? | Session → internal `UserRecord.id` |
| Stable user ID for ownership? | **`ownerUserId`** = internal id, not raw provider subject alone |
| Can user load this site editor? | `SiteRecord.ownerUserId === session.userId` |
| Can user save this page draft? | Same owner check + page belongs to site |
| Can user publish? | Owner check + stricter validation (deferred) |

### What Sprint 146 does not do

No packages, login pages, middleware, sessions, fake users, or save APIs.

---

## 2. Required session capabilities

### Minimum session shape (server-accessible)

```txt
SessionUser
  userId: string          // internal UserRecord.id — used for ownerUserId checks
  email: string           // required — account identity, recovery
  displayName?: string    // optional — UI deferral OK
```

### Rules

| Question | Decision |
| -------- | -------- |
| Is userId enough for owner checks? | **Yes** — primary authorization key |
| Email required? | **Yes** — self-service SaaS baseline |
| Profile/display deferred? | **Yes** — name/avatar not blocking v1 |
| Provider IDs normalized? | **Yes** — map provider account → internal UserRecord |

**Verdict:** Server code uses **`session.userId`** (internal) for all ownership checks — never trust client-supplied ids.

---

## 3. Provider evaluation criteria

Architecture-level evaluation — **nothing installed in Sprint 146**.

| Criterion | Weight for AtlasFront |
| --------- | --------------------- |
| Next.js App Router compatibility | **Required** |
| Server-side session in Route Handlers / RSC | **Required** |
| Works before database chosen (JWT or minimal adapter) | **High** |
| Self-service SaaS fit (email + social) | **High** |
| Avoid hard vendor lock-in | **Medium** |
| Local dev simplicity | **Medium** |
| Future team/workspace support | **Low v1** — defer |
| Cost at small scale | **Medium** |

### Options evaluated

| Provider | Pros | Cons | Verdict |
| -------- | ---- | ---- | ------- |
| **Auth.js (NextAuth v5)** | Native Next.js; server `auth()`; flexible adapters; OSS | Config surface; adapter needed for DB sessions | **Preferred direction** |
| **Clerk** | Fast UI components; hosted sessions | Vendor lock-in; cost; less control over UserRecord mapping | Alternative — not preferred v1 |
| **Supabase Auth** | Integrated if Supabase stack | Couples auth to Supabase choice prematurely | Defer unless DB sprint picks Supabase |
| **Better Auth** | Modern API; self-hosted | Younger ecosystem; less AtlasFront-specific precedent | Watch — not primary recommendation |
| **Custom credentials** | Full control | Security burden; not v1 | Defer |

---

## 4. Session access boundary

### Routes that eventually need session

| Route / operation | Session required |
| ----------------- | ---------------- |
| `/app/sites/[siteId]/editor` | **Yes** |
| GET page draft (future API) | **Yes** |
| PUT page draft save (future API) | **Yes** |
| POST create site from template (future) | **Yes** |
| Future dashboard / site list | **Yes** |
| Future publish | **Yes** |

### Routes that remain session-free

| Route | Reason |
| ----- | ------ |
| `/platform/editor` | Pre-auth static seed scaffold |
| `/platform/schema-demo` | Dev proof bench |
| `/`, `/recipes`, marketing pages | Public |
| `/api/contact` | Public form — 501 stub unchanged |

**Verdict:** **Do not retrofit auth onto `/platform/editor`.** Shared editor components; different data loaders.

---

## 5. Route protection strategy

### Planned pattern (no implementation)

```txt
/app/sites/[siteId]/editor/page.tsx (server component)
  1. const session = await auth()
  2. if (!session?.userId) redirect('/login')   // future
  3. load SiteRecord(siteId)
  4. if (!site || site.ownerUserId !== session.userId) notFound() or 403
  5. load PageDraftRecord → render editor shell
```

### Middleware vs per-route

| Approach | Verdict |
| -------- | ------- |
| Global middleware on `/app/*` | **Optional later** — can redirect unauthenticated users |
| Per-route server auth + ownership | **Required minimum** — ownership cannot live in middleware alone |
| Client-only route guard | **Forbidden** — security must be server-side |

### Error behavior

| Case | Response |
| ---- | -------- |
| Not authenticated | Redirect to login (future) / 401 for API |
| Authenticated, not owner | **404 or 403** — do not leak site existence |
| Invalid siteId | 404 |

---

## 6. Owner authorization flow

### Load editor

```txt
session.userId
  → SiteRecord(siteId)
  → assert site.ownerUserId === session.userId
  → PageDraftRecord(siteId, pageId from ?page= or homePageId)
  → pass siteSchema + pageSchema to EditorDraftWorkspace (same props as today)
```

### Save draft (future)

```txt
session.userId
  → SiteRecord(siteId)
  → assert site.ownerUserId === session.userId
  → assert pageId in site.siteSchema.pages OR existing PageDraftRecord
  → validate PageSchema shape (warnings OK)
  → upsert PageDraftRecord { pageSchema, updatedByUserId: session.userId, lastSavedAt: now }
```

**Verdict:** **Same owner check** for load and save; siteId alone never authorizes.

---

## 7. Internal user model boundary

### Conceptual UserRecord (future persistence)

```txt
UserRecord
  id: string                 // internal userId — ownerUserId references this
  email: string
  displayName?: string
  createdAt: ISO8601
  updatedAt: ISO8601

AuthProviderIdentity (future — optional separate table)
  userId: string             // FK → UserRecord.id
  provider: string           // e.g. "google", "credentials"
  providerAccountId: string  // provider's subject
```

### Rules

| Question | Decision |
| -------- | -------- |
| Internal UserRecord? | **Yes** — decouple ownership from provider |
| ownerUserId references? | **UserRecord.id** |
| Provider id stored? | **Yes** — mapping table or Auth.js adapter accounts |
| Account/team entity? | **Deferred** |

---

## 8. Account / team deferral

| Capability | v1 |
| ---------- | -- |
| Owner-only sites | **Yes** |
| Collaborator roles | **No** |
| Workspace/org model | **No** |
| Billing-linked account | **No** |

**Verdict:** **Owner-only v1.** Teams and billing may introduce Account/Workspace later without changing `ownerUserId` on SiteRecord.

---

## 9. Anonymous / demo boundary

| Mode | Allowed |
| ---- | ------- |
| `/platform/editor` local draft | Yes — ephemeral client state |
| Anonymous server-side drafts | **No** |
| Fake guest accounts | **No** |
| Fake logged-in UI on platform scaffold | **No** |

---

## 10. Auth and onboarding boundary

### Future flow

```txt
User completes signup/login (Auth.js)
  → create/find UserRecord from session
  → user starts "Create site" / picks template
  → copy SiteSchemaDefault → SiteRecord + PageDraftRecords (Sprint 145 model)
  → redirect to /app/sites/[newSiteId]/editor
```

| Question | Decision |
| -------- | -------- |
| Auth before onboarding persistence? | **Yes** — owned records require ownerUserId |
| First site on signup auto-created? | **Product choice deferred** — explicit "create site" OK for v1 |
| Seed mutation? | **Never** |

---

## 11. Auth provider vs database timing

### Recommended implementation sequence

```txt
Sprint 146: auth/session strategy (this doc)
Sprint 147: draft save boundary planning
Future:     database/storage strategy + Auth.js adapter
Future:     auth foundation scaffold (packages + login + UserRecord persistence)
Future:     save API implementation
```

| Question | Decision |
| -------- | -------- |
| Choose auth before database? | **Direction yes** (Auth.js); full wiring needs adapter when DB exists |
| Auth.js without DB initially? | **Possible** — JWT sessions for dev scaffold; migrate to DB sessions with adapter |
| Provider affects ORM? | Auth.js adapter is **separate concern** — pick ORM in storage sprint |

**Verdict:** Auth **direction** now; auth **implementation** after save boundary + storage planning, or in parallel once DB adapter target is known.

---

## 12. Security / privacy requirements

| Requirement | Rule |
| ----------- | ---- |
| siteId is not authorization | Always verify `ownerUserId` |
| Server validates every read/write | No client-trusted ownership |
| Draft privacy | Only owner sees draft JSON |
| Published output | Public only after publish (future) |
| Cross-user leakage | 404/403 — no draft JSON in error responses |
| Session transport | HTTP-only cookies (Auth.js default pattern) |

---

## 13. Save API dependency

Future save API requires from auth layer:

| Need | Source |
| ---- | ------ |
| `session.userId` | Auth session |
| Owner authorization | `SiteRecord.ownerUserId === session.userId` |
| Audit field | `PageDraftRecord.updatedByUserId = session.userId` |
| Timestamp | Server clock → `lastSavedAt` |

Save boundary sprint (147) can define HTTP contract assuming **`auth()` returns `{ userId, email }`**.

---

## 14. Provider recommendation / decision

### Decision

**Plan Auth.js (NextAuth v5) as the preferred auth provider direction** for AtlasFront.

### Rationale

- First-class Next.js App Router support and server `auth()` helper
- Owner checks in server components and route handlers without client trust
- JWT sessions possible before database; Database adapter when storage sprint lands
- Email + OAuth providers fit self-service SaaS
- Avoids Clerk-style lock-in for core identity mapping

### Decided in Sprint 154

- **First OAuth provider:** Google (Sprint 155 scaffold)
- **Deferred:** GitHub (second), email magic link, Credentials
- **Login/signup page:** Auth.js default sign-in temporarily; custom UI later
- **Session strategy:** Database sessions at launch (Sprint 152)

### Alternatives if Auth.js blocked

- **Clerk** — faster MVP, accept vendor coupling
- **Supabase Auth** — only if storage sprint selects Supabase

**Verdict:** **Recommend Auth.js direction** — sufficient to proceed to save boundary planning without a separate provider follow-up sprint.

---

## 15. Next sprint decision

**Recommended: AtlasFront Sprint 164 — First Site Onboarding Architecture Planning**

Minimal `/app` landing complete (Sprint 163). Next: plan first Site + PageDraft creation; no onboarding implementation or save API yet.

---

## 16. Deferrals

| Topic | Status |
| ----- | ------ |
| Auth.js package install | Deferred |
| Login/signup UI | Deferred |
| Middleware | Deferred |
| Sessions (runtime) | Deferred |
| UserRecord persistence | Deferred |
| Database / ORM | Deferred |
| Save API / save button | Deferred — Sprint 147 planning **complete** |
| Autosave / publish | Deferred |
| Teams / workspaces / billing | Deferred |
| Guest persisted drafts | Deferred |
| Domains / route generation | Deferred |
| CMS / admin / ecommerce | Deferred |

---

## Dependency map

```txt
Sprint 143: draft persistence architecture (done)
Sprint 144: auth + site ownership (done)
Sprint 145: site + page draft data model (done)
Sprint 146: auth provider + session strategy (done)
Sprint 147: draft save boundary planning (complete — see draft-save-boundary-planning.md)
Sprint 148: database and storage strategy (complete — see database-storage-strategy-planning.md)
Sprint 149: database schema architecture planning (complete — see database-schema-architecture-planning.md)
Sprint 150: Prisma schema scaffold (complete — see prisma-schema-scaffold-report.md)
Sprint 151: Prisma migration environment setup (complete)
Sprint 152: Auth foundation scaffold (complete — see auth-foundation-scaffold-report.md)
Sprint 153: Auth foundation review and route boundary (complete — see auth-foundation-review-route-boundary-report.md)
Sprint 154: First auth provider planning (complete — Google chosen)
Sprint 155: Google auth provider scaffold (complete)
Sprint 156: Google auth runtime verification (complete)
Sprint 157: Google auth runtime setup repair (complete)
Sprint 158: Auth provider review and sign-in boundary (complete — Google sign-in verified)
Sprint 159: Auth entry UI planning (complete)
Sprint 160: Minimal auth entry route scaffold (complete — /sign-in + sign-out + callbackUrl/error)
Sprint 161: Auth entry route review and navigation boundary (complete — planning)
Sprint 162: Persisted editor route architecture planning (complete)
Sprint 163: Minimal signed-in landing /app (complete)
Sprint 164: First site onboarding architecture planning (recommended next)
Future:     Persisted editor scaffold, save API, persistence
```

---

*Sprint 146 — planning only. No auth packages, sessions, middleware, database, save, or fake users implemented.*
