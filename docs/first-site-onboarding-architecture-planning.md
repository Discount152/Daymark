# First Site Onboarding Architecture Planning

**Sprint 164 — durable planning.** Designs how a signed-in AtlasFront user with zero sites gets their **first real persisted `Site` and `PageDraft` records** — route shape, template copy boundary, transaction, auth/ownership, form scope, redirect sequencing, and deferrals — **before** any onboarding implementation, record creation, or save API. Prerequisites: [`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md), [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md).

Related: [`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md), [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md), [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Why onboarding?** | Persisted editor (`/app/sites/[siteId]/editor`) requires real `Site` + `PageDraft` rows; `/app` today has no sites to open |
| **Recommended onboarding route?** | **`/app/sites/new`** — authenticated create-site surface inside app namespace |
| **`/app` entry (future)?** | Zero sites → honest empty state + **Start first site** → `/app/sites/new`; one+ sites → site list (later) |
| **Template source?** | **`basic-business-site`** from `SITE_SCHEMA_DEFAULTS` — deep copy via `getSiteSchemaDefault` + `clonePageSchema`; **never mutate seed files** |
| **Site row shape?** | New `Site.id` (cuid); `ownerUserId` from `auth()`; `name` from form; `homePageId` from copied schema; `status: DRAFT`; `siteSchema` = shell + page stubs |
| **PageDraft rows?** | One per seed page; `pageId` = `PageSchema.id`; full `pageSchema` JSON; `updatedByUserId` = session user; `lastSavedAt` = creation time |
| **Transaction?** | Single `prisma.$transaction` — Site + all PageDrafts commit together or roll back |
| **Auth?** | Server `auth()` only; `ownerUserId` never from client |
| **First form?** | **Site name** only; fixed default template |
| **Template picker?** | **Deferred** — one template first |
| **Redirect after creation?** | **`/app/sites/[siteId]/editor`** when persisted editor exists; until then, **do not ship creation UI** without a real destination |
| **Duplicate onboarding?** | `/app/sites/new` remains valid for additional sites; empty state only when count = 0 |
| **Save API?** | **Out of scope** — initial `PageDraft` insert ≠ draft save API |
| **Sprint 164 implements?** | **No** — planning only |
| **Recommended Sprint 165** | **Persisted Editor Route Read-Only Scaffold** — **complete** — see [`persisted-editor-route-read-only-scaffold-report.md`](persisted-editor-route-read-only-scaffold-report.md) |
| **Recommended Sprint 166** | **First Site Onboarding Scaffold** — **complete** — see [`first-site-onboarding-scaffold-report.md`](first-site-onboarding-scaffold-report.md) |
| **Recommended Sprint 167** | **App Site List Scaffold** — owned sites on `/app` |

---

## Official docs checked (Sprint 164)

Summarized from current Next.js App Router, Auth.js, and Prisma documentation (not pasted into repo):

| Source | Notes |
| ------ | ----- |
| [nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations) | Future onboarding submit: Server Action on `/app/sites/new` with `"use server"`; validate on server; `redirect()` after success |
| [nextjs.org/docs/app/api-reference/functions/redirect](https://nextjs.org/docs/app/api-reference/functions/redirect) | Post-creation redirect to editor or interim `/app` message |
| [authjs.dev/reference/nextjs](https://authjs.dev/reference/nextjs) | `auth()` in Server Components / Server Actions; `session.user.id` for `ownerUserId` |
| [prisma.io/docs/orm/prisma-client/queries/transactions](https://www.prisma.io/docs/orm/prisma-client/queries/transactions) | Interactive `$transaction` for Site create + `createMany` PageDrafts; all-or-nothing |

**Implementation-relevant notes:**

- Prefer **Server Action** over public POST route for first-site form — keeps `ownerUserId` off the wire and matches existing `signIn` / `signOut` patterns on `/sign-in` and `/app`.
- `prisma.$transaction(async (tx) => { ... })` — if PageDraft insert fails, Site row must not remain.
- Unsigned user on `/app/sites/new` → `redirect("/sign-in?callbackUrl=/app/sites/new")`.

---

## 1. First-site onboarding purpose

Signed-in users land on **`/app`** (Sprint 163) but cannot create or open a real site. The persisted editor (Sprint 162) loads **`Site` + `PageDraft`** by `siteId` with an ownership check. Without onboarding, those rows never exist for a new user.

**Onboarding is the bridge:**

```txt
sign in → /app → (zero sites) → /app/sites/new → Site row + PageDraft rows → /app/sites/[siteId]/editor → (later) save / publish
```

**Sprint 164 does not implement onboarding.** It defines how record creation will work so implementation sprints do not improvise fake seeds, auto-create on editor visit, or mutate static defaults.

---

## 2. Current state review

| Area | State (verified Sprint 164) |
| ---- | --------------------------- |
| Auth | Google provider; Prisma adapter; database sessions; `/sign-in`, `/api/auth/[...nextauth]` |
| User records | Created on first sign-in via adapter |
| `/app` | Protected with `auth()`; identity + no-sites-yet copy; sign-out |
| Prisma `Site` / `PageDraft` | Models + migration exist |
| App DB usage | **Zero** `prisma.site` / `prisma.pageDraft` in `src/` |
| Onboarding routes | **None** — no `/app/sites/new`, `/app/onboarding`, `/app/start` |
| Persisted editor | **Not implemented** — `/app/sites/[siteId]/editor` absent |
| Save API | **None** |
| Static seeds | `SITE_SCHEMA_DEFAULTS` (`basic-business-site`); used by `/platform/schema-demo` and `/platform/editor` only |
| Middleware | **None** |
| Fake data / seed scripts | **None** in repo |

---

## 3. Route boundary options

| Option | Pros | Cons |
| ------ | ---- | ---- |
| `/app` | Single URL | Overloads landing with creation form; blurs list vs empty state |
| `/app/new` | Short | Ambiguous — new what? |
| **`/app/sites/new`** | Clear intent; nested under app; matches editor path `/app/sites/[siteId]/editor` | Slightly longer URL |
| `/app/onboarding` | Wizard-friendly name | Implies multi-step product not planned for v1 |
| `/app/start` | Friendly | Vague; marketing tone |

**Recommendation:** **`/app/sites/new`**

- Lives in authenticated app namespace (`/app/**`).
- Describes **creating a site**, not account onboarding.
- Keeps **`/app`** as landing / future site list / empty state.
- Aligns with Sprint 162 editor URL shape.

**Protection:** Per-route server `auth()` (same as `/app`); no middleware in v1.

---

## 4. Entry point from `/app`

**Today (Sprint 163):** Static copy — "saved sites are not connected here yet."

**Future `/app` behavior (not Sprint 164/165):**

| User state | UX |
| ---------- | -- |
| **Zero owned sites** | No-sites message + primary action **Start first site** → link to `/app/sites/new` |
| **One or more sites** | Site list (name, status, link to editor) — list UI deferred |

**Sprint 165** does not require `/app` site queries yet if editor scaffold uses a manual dev row. **Sprint 166+** (onboarding scaffold) should add **Start first site** link when implementing creation.

---

## 5. Template / seed source boundary

**Default template:** `basic-business-site` from [`site-schema-defaults.ts`](../src/platform/schema/defaults/site-schema-defaults.ts).

**Source chain:**

```txt
SITE_SCHEMA_DEFAULTS
  → getSiteSchemaDefault("basic-business-site")
  → site.pages cloned via clonePageSchema (structuredClone)
  → home: basic-business-home (page id: page-basic-business-home)
  → landing: lead-generation-home
```

**Rules:**

| Rule | Detail |
| ---- | ------ |
| Read seeds read-only | Import from `src/platform/schema/defaults/**`; never write back |
| Deep copy | Use `clonePageSchema` / `structuredClone` before persisting |
| Preserve IDs | `PageSchema.id`, `sections[].id`, `navigation[].id` stay from copy — renderer/tree compatibility |
| Catalog id vs row id | `SiteSchemaDefault.id` (`basic-business-site`) is **not** `Site.id`; `Site.id` is new cuid |
| Internal site schema id | `siteSchema.id` copied from seed (`site-basic-business`) per data-model planning |
| Demo hrefs | Seed `navigation[].href` values (`#seed-page-home`) are demo hints; acceptable in v1 draft until publish/routing sprint |

**Never:** mutate `SITE_SCHEMA_DEFAULTS`, add Prisma seed scripts, or auto-insert fake sites in app code.

---

## 6. SiteRecord creation shape

Based on Prisma `Site` model and [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md):

| Field | Value |
| ----- | ----- |
| `id` | **New** — `@default(cuid())` at insert |
| `ownerUserId` | `session.user.id` from server `auth()` |
| `name` | Trimmed user input from form (or seed default label if empty policy allows — prefer require non-empty) |
| `description` | Optional; default from seed `site.description` or null |
| `homePageId` | Copied `siteSchema.homePageId` from template (`page-basic-business-home`) |
| `status` | `DRAFT` |
| `siteSchema` | JSON: site shell — `id`, `name`, `description`, `homePageId`, `metadata`, `navigation`, **`pages` as stubs** |

**Page stubs in `siteSchema.pages[]`:** `{ id, title, slug }` per seed page — **no sections** in site JSON. Full content lives only in `PageDraft.pageSchema` (avoids duplication per Sprint 145).

**`siteSchema.name`:** May mirror user-provided site name or seed name; keep consistent with `Site.name` column (implementation detail — prefer both from form value).

---

## 7. PageDraft creation shape

| Field | Value |
| ----- | ----- |
| `id` | New cuid per row |
| `siteId` | Created `Site.id` |
| `pageId` | `PageSchema.id` from each cloned seed page |
| `pageSchema` | **Full** `PageSchema` JSON (sections, layout, metadata) |
| `updatedByUserId` | `session.user.id` |
| `lastSavedAt` | `new Date()` at creation (initial persist timestamp) |
| `createdAt` / `updatedAt` | Prisma defaults |

**Count for `basic-business-site`:** **2** PageDraft rows (home + landing).

**Unique constraint:** `@@unique([siteId, pageId])` — one draft per page per site.

---

## 8. Transaction boundary

Future creation **must** be atomic:

```txt
prisma.$transaction(async (tx) => {
  1. tx.site.create({ ... })
  2. tx.pageDraft.createMany({ data: [ ... per page ... ] })
})
```

| Failure mode | Outcome |
| ------------ | ------- |
| Site create fails | No drafts |
| Any PageDraft fails | Site rolled back |
| Partial page set | **Unacceptable** — never ship |

**Do not** create Site in one request and PageDrafts in a follow-up without transaction.

---

## 9. Auth / ownership boundary

| Rule | Detail |
| ---- | ------ |
| Who can create? | Signed-in users only |
| `ownerUserId` source | **`auth().user.id`** — never request body, hidden field, or query param |
| Route gate | `/app/sites/new` page + submit action both verify session |
| Ownership on read | Sprint 162 — `Site.ownerUserId === session.user.id` on editor |
| IDOR | Non-owner `siteId` → `notFound()` — no existence leak |

---

## 10. Minimal form boundary

**First implementation form (future):**

| Field | v1 |
| ----- | -- |
| Site name | **Required** — single text input |
| Business type / category | Deferred |
| Template choice | Deferred — hidden default `basic-business-site` |

**Submit:** Server Action — validate name length/trim on server; reject empty.

**No wizard UI** in v1 — one page, one button (e.g. "Create site").

---

## 11. Template choice boundary

| Scope | Decision |
| ----- | -------- |
| v1 | **One template:** `basic-business-site` |
| Multi-template picker | **Deferred** until single-template creation is proven in production path |
| Rationale | Reduces UX and validation scope; seeds already support one full starter site |

---

## 12. Redirect after creation

| Phase | Redirect |
| ----- | -------- |
| **Target (steady state)** | `redirect(\`/app/sites/${siteId}/editor?page=${homePageId}\`)` |
| **Before editor exists** | **Do not** ship user-facing creation that pretends success without a real next step |

**Sequencing decision (Sprint 164):**

1. **Sprint 165 — Persisted Editor Route Read-Only Scaffold** — load/render real DB rows; dev may insert **one** test Site + PageDrafts via Prisma Studio (manual, local-only — **not** a repo seed script).
2. **Sprint 166 — First Site Onboarding Scaffold** — `/app/sites/new` + transaction + redirect to **working** editor.

**Rejected interim:** "Site created! Editor coming soon" as the only outcome — honest but a dead-end users cannot verify. Editor-first avoids the clown trap.

**If onboarding ships before editor (not recommended):** Only acceptable redirect is back to `/app` with explicit copy that records exist but editor is not wired — still weaker than editor-first.

---

## 13. Data validation boundary

| Validation | When |
| ---------- | ---- |
| Site name non-empty, max length, trim | Onboarding submit (server) |
| Template resolves (`getSiteSchemaDefault`) | Server — fail if missing |
| Copied JSON shape | Server asserts required SiteSchema / PageSchema fields before insert |
| Draft save validation | **Deferred** — save API sprint |
| Publish validation | **Deferred** |

**Malformed seed** — build-time error today (`site-schema-defaults.ts` throws if pages missing); runtime should still guard `getSiteSchemaDefault` returning undefined.

---

## 14. Duplicate / repeated onboarding boundary

| Scenario | Behavior |
| -------- | -------- |
| User with **zero** sites | `/app` empty state + Start first site |
| User with **existing** sites | `/app/sites/new` **still allowed** — becomes general "create another site" |
| Empty state visibility | Only when owned site count = 0 |
| First-site vs add-site | Same route and transaction shape; copy may differ later ("Create site" vs "Add site") |

---

## 15. `/app` landing integration

**Future query (not now):**

```txt
const sites = await prisma.site.findMany({
  where: { ownerUserId: session.user.id },
  orderBy: { updatedAt: "desc" },
  select: { id: true, name: true, status: true, updatedAt: true },
});
```

| Count | UI |
| ----- | -- |
| 0 | Empty state + CTA to `/app/sites/new` |
| ≥1 | List + links to `/app/sites/[id]/editor` |

**Sprint 164/165:** `/app` remains static no-sites copy — no Prisma queries until list or onboarding scaffold sprint.

---

## 16. Persisted editor dependency

Sprint 162 editor route requires:

| Requirement | Provided by onboarding |
| ----------- | ---------------------- |
| `Site` row with valid `siteSchema` | Yes — create |
| `PageDraft` per page | Yes — create |
| `ownerUserId` match | Yes — from session |
| Matching `pageId` in URL and drafts | Yes — preserve seed page ids |

**Editor must not auto-create** missing Site/PageDraft (Sprint 162 edge states). Onboarding owns **initial** row creation only.

**Load path (Sprint 165):** `resolvePersistedEditorPagePreview` (planned) reads Site + PageDraft; onboarding fills those tables.

---

## 17. Save API boundary

| Concern | Boundary |
| ------- | -------- |
| Initial PageDraft insert | Part of **onboarding transaction** — bootstrap, not "save" |
| Draft save API | **Later sprint** — `PUT`/`PATCH` per [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md) |
| Local `useState` edits in editor | Allowed in memory; lost on refresh until save API |
| `lastSavedAt` on create | Set at insert; subsequent updates only via save API |

**Do not** conflate onboarding create with autosave or manual save button work.

---

## 18. Security / privacy boundary

| Topic | Rule |
| ----- | ---- |
| `ownerUserId` | Server-only from session |
| Client trust | No user id, site id authorization, or ownership claims from client |
| Public site access | **None** — app routes require auth |
| Site id enumeration | `notFound()` for wrong owner |
| Secrets in docs | None |
| PII in logs | Avoid logging full `pageSchema` in production |

---

## 19. First implementation scope preview

### Sprint 165 (recommended) — Persisted Editor Route Read-Only Scaffold

| In scope | Out of scope |
| -------- | ------------ |
| `/app/sites/[siteId]/editor` with `auth()` + ownership | Save button, save API |
| Load Site + PageDraft from Prisma | Onboarding route |
| Reuse `ReadOnlyEditorShell` + `editorBasePath` prop | Auto-create Site/Drafts |
| `?page=` / `?section=` parity with platform editor | `/app` site list query |
| Manual local test row via Prisma Studio (documented dev step) | Seed scripts, fake sites in repo |

### Sprint 166 (following) — First Site Onboarding Scaffold

| In scope | Out of scope |
| -------- | ------------ |
| `/app/sites/new` + Site name form | Template picker |
| `prisma.$transaction` create Site + PageDrafts | Save API |
| Redirect to `/app/sites/[siteId]/editor` | Dashboard, `/account` |
| `/app` link: Start first site (minimal) | Full site list |

---

## 20. Deferrals

| Item | Status |
| ---- | ------ |
| Onboarding implementation | After editor read scaffold |
| `/app/sites/new` route | Sprint 166 |
| Template picker | Deferred |
| Business category wizard | Deferred |
| Dashboard | Deferred |
| Site list on `/app` | Deferred (minimal CTA may ship with onboarding) |
| Persisted editor save | Post read-only scaffold |
| Save API / autosave | Deferred |
| Publish | Deferred |
| Billing / teams / workspaces | Deferred |
| CMS / admin / ecommerce | Deferred |
| DnD / move-reorder | Deferred |
| Middleware route protection | Deferred |
| Prisma seed scripts | **Not planned** — use template copy at runtime |

---

## Sprint sequence (auth → editor)

```txt
Sprint 160  /sign-in
Sprint 163  /app landing
Sprint 164  first-site onboarding planning (this doc)
Sprint 165  persisted editor read-only scaffold  ← recommended next
Sprint 166  first-site onboarding scaffold
Sprint 167+ save API, site list polish, publish planning
```

---

*Sprint 164 — planning only. No onboarding routes, no record creation, no save API.*
