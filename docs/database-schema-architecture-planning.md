# Database Schema Architecture Planning

**Sprint 149 — durable planning.** Defines the concrete Prisma/PostgreSQL schema architecture for AtlasFront before installing Prisma, Auth.js, database adapters, migrations, or persistence code. Prerequisites: [`database-storage-strategy-planning.md`](database-storage-strategy-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md), [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md).

Related: [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Auth.js adapter models?** | **Standard** User, Account, Session, VerificationToken — `@auth/prisma-adapter` schema |
| **Canonical app user?** | **Auth.js `User.id`** — `ownerUserId` / `updatedByUserId` reference `User.id` |
| **App Site model?** | **Site** — ownership, lifecycle, `siteSchema` Json |
| **App PageDraft model?** | **PageDraft** — full `PageSchema` Json per `(siteId, pageId)` |
| **PublishedSnapshot in v1 schema?** | **No** — conceptual boundary only; separate sprint |
| **homePageId location?** | **Site column + inside `siteSchema`** — column for queries; JSON for portability |
| **Slug/domain?** | **Deferred** |
| **Site status enum v1?** | **`draft`**, **`archived`** — `active` / `published` / `suspended` deferred |
| **PageDraft status?** | **None v1** — publish state lives in future PublishedSnapshot |
| **JSON fields?** | **`siteSchema`**, **`pageSchema`** — Prisma `Json` → Postgres JSONB |
| **schemaVersion on payloads?** | **Optional later** — not required to block first schema |
| **Unique draft key?** | **`@@unique([siteId, pageId])`** |
| **User delete cascade?** | **Restrict** — avoid destructive deletes v1 |
| **Site delete cascade?** | **Cascade PageDrafts** |
| **Future DB routes runtime?** | **Node** — not Edge; pooler for serverless |
| **Sprint 149 installs anything?** | **No** — planning only |
| **Recommended Sprint 150** | **Prisma Schema Scaffold** — **complete** — see [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) |
| **Recommended Sprint 151** | **Prisma Migration Environment Setup** — **complete** — see [`prisma-migration-environment-setup-report.md`](prisma-migration-environment-setup-report.md) |
| **Recommended Sprint 152** | **Auth Foundation Scaffold** |

---

## 1. Schema architecture purpose

### Why schema planning before implementation

Sprint 148 chose PostgreSQL + Prisma + `@auth/prisma-adapter`. Sprint 149 defines the **blueprint** — model names, fields, relations, indexes, and migration order — so the first implementation sprint can install packages without redesigning tables mid-flight.

### What this schema must eventually support

```txt
Auth.js sign-in → User / Account / Session rows
Onboarding → Site + PageDraft rows seeded from defaults
Authenticated editor load → Site + PageDraft by owner
Manual save (Sprint 147 contract) → PageDraft upsert
Future publish → PublishedSnapshot (not in v1 schema)
```

### What Sprint 149 does not do

No `prisma` package, no `schema.prisma`, no migrations, no `DATABASE_URL`, no Auth.js, no save routes, no fake records.

---

## 2. Auth.js adapter models

### Standard adapter model set

Use the **official Auth.js Prisma adapter** model names and required fields. Do not rename adapter tables.

| Model | Role |
| ----- | ---- |
| **User** | Canonical app user; `id` is `ownerUserId` |
| **Account** | OAuth/credentials provider linkage |
| **Session** | Database session rows (preferred over JWT-only for production SaaS) |
| **VerificationToken** | Email magic-link / verification (if enabled later) |

### Planned User fields (adapter + minimal app)

```txt
User
  id            String    @id @default(cuid())
  name          String?                 // display — adapter field
  email         String?   @unique       // required for self-service SaaS
  emailVerified DateTime?
  image         String?
  accounts      Account[]
  sessions      Session[]
  sites         Site[]                  // app relation
  pageDraftsUpdated PageDraft[] @relation("PageDraftUpdatedBy")
```

| Question | Decision |
| -------- | -------- |
| Standard adapter names? | **Yes** — required for `@auth/prisma-adapter` |
| Separate AppUser table? | **No** — Auth.js **User** is canonical |
| App-specific User fields v1? | **Minimal** — `name`/`email`/`image` suffice; profile extensions deferred |
| `session.userId` mapping? | **`User.id`** — matches Sprint 146 internal userId |

### Account, Session, VerificationToken

Follow adapter schema exactly — including `@@unique([provider, providerAccountId])` on Account and `sessionToken` unique on Session. No app-specific columns on adapter tables in v1.

**Verdict:** Standard Auth.js Prisma adapter models; **User.id** is the sole authorization identity for ownership.

---

## 3. Site model

### Planned Site fields

```txt
Site
  id            String      @id @default(cuid())
  ownerUserId   String
  name          String
  description   String?
  homePageId    String                  // PageSchema.id — queryable without JSON parse
  status        SiteStatus              // enum — see §9
  siteSchema    Json                    // portable SiteSchema shell snapshot
  createdAt     DateTime    @default(now())
  updatedAt     DateTime    @updatedAt

  owner         User        @relation(fields: [ownerUserId], references: [id], onDelete: Restrict)
  pageDrafts    PageDraft[]
```

| Question | Decision |
| -------- | -------- |
| `ownerUserId` → `User.id`? | **Yes** — FK with `onDelete: Restrict` |
| `siteSchema` as Json? | **Yes** — full portable shell per Sprint 145 |
| `homePageId` duplicated? | **Yes** — top-level column for validation/indexing; also inside `siteSchema.homePageId`; app keeps in sync |
| Slug / domain / subdomain? | **Deferred** — not in v1 schema |
| `SiteRecord.id` vs seed id? | **New cuid on create** — do not reuse `SITE_SCHEMA_DEFAULTS` id as production site id |

### siteSchema JSON shape

Matches TypeScript `SiteSchema` from `src/platform/schema/site-schema.ts`:

```txt
siteSchema Json
  id, name, description?, homePageId
  pages[]     — v1: page stubs (id, title, slug) or lightweight summaries
  navigation?, metadata?
```

Full page bodies live in **PageDraft.pageSchema**, not duplicated in `siteSchema.pages[]` for v1 (per Sprint 145).

---

## 4. PageDraft model

### Planned PageDraft fields

```txt
PageDraft
  id                String    @id @default(cuid())
  siteId            String
  pageId            String              // PageSchema.id — not the PageDraft PK
  pageSchema        Json                // full PageSchema snapshot
  updatedByUserId   String
  lastSavedAt       DateTime
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt

  site              Site      @relation(fields: [siteId], references: [id], onDelete: Cascade)
  updatedBy         User      @relation("PageDraftUpdatedBy", fields: [updatedByUserId], references: [id], onDelete: Restrict)

  @@unique([siteId, pageId])
  @@index([siteId])
  @@index([updatedByUserId])
```

| Question | Decision |
| -------- | -------- |
| Unique `(siteId, pageId)`? | **Yes** — one draft per page per site |
| `pageId` meaning? | **`PageSchema.id`** — matches save URL param and editor selection |
| `pageSchema` as Json? | **Yes** — full render input; matches `EditorDraftWorkspace` draft shape |
| Status on PageDraft? | **No v1** — draft vs published is a publish concern |
| `lastSavedAt` vs `updatedAt`? | **`lastSavedAt`** set on successful save (Sprint 147 response); **`updatedAt`** on any row write; equal on manual save v1 |

---

## 5. PublishedSnapshot boundary

### Future model (not in first Prisma schema)

```txt
PublishedSnapshot   // deferred — do not migrate in v1
  id
  siteId
  siteSnapshot      Json      // frozen SiteSchema at publish time
  pageSnapshots     Json      // map pageId → PageSchema or separate child table later
  publishedAt
  publishedByUserId
  version           Int?
  createdAt
```

| Question | Decision |
| -------- | -------- |
| Model now? | **Conceptually only** — document shape; no table in first migration |
| Publish architecture sprint? | **Yes** — dedicated planning before implementation |
| Site.status = published? | **Deferred** — publish state belongs in PublishedSnapshot, not Site.status v1 |

**Verdict:** **Exclude PublishedSnapshot** from first `schema.prisma` and initial migration.

---

## 6. Relations

### Relation map

```txt
User 1──* Site              (owner)
User 1──* Account           (adapter)
User 1──* Session           (adapter)
User 1──* PageDraft         (updatedBy — "PageDraftUpdatedBy")

Site 1──* PageDraft         (site drafts)
Site *──1 User              (owner)
PageDraft *──1 Site
PageDraft *──1 User         (last writer)
```

### Cascade / delete behavior

| Event | v1 behavior |
| ----- | ----------- |
| User deleted | **Restrict** — cannot delete User with owned Sites |
| Site deleted | **Cascade** — delete child PageDrafts |
| PageDraft writer deleted | **Restrict** — preserve audit trail |
| Hard deletes in product UI | **Avoid v1** — prefer archive (`SiteStatus.archived`) |

---

## 7. Indexes and unique constraints

### Required constraints

| Target | Type | Purpose |
| ------ | ---- | ------- |
| `Site.ownerUserId` | Index | List sites for authenticated user |
| `PageDraft.(siteId, pageId)` | **Unique** | Draft lookup + upsert key for save API |
| `PageDraft.siteId` | Index | List all drafts for a site |
| `PageDraft.updatedByUserId` | Index | Audit queries (optional v1; cheap to add) |
| `User.email` | Unique | Adapter requirement |
| `Session.sessionToken` | Unique | Adapter requirement |
| `Account.(provider, providerAccountId)` | Unique | Adapter requirement |

### Deferred uniqueness

| Target | Status |
| ------ | ------ |
| Site name per owner | **Deferred** — not required v1 |
| Slug / domain | **Deferred** |
| `pageId` globally | **No** — scoped to site via composite unique |

**Verdict:** `(siteId, pageId)` is sufficient for draft lookup and PUT upsert per Sprint 147.

---

## 8. JSON payload types and versioning

| Field | Prisma type | Postgres | TypeScript boundary |
| ----- | ----------- | -------- | ------------------- |
| `Site.siteSchema` | `Json` | JSONB | `SiteSchema` — validate at app layer |
| `PageDraft.pageSchema` | `Json` | JSONB | `PageSchema` — validate before write |

| Question | Decision |
| -------- | -------- |
| Prisma `Json` fields? | **Yes** |
| `schemaVersion` on payloads now? | **Optional later** — current TS types lack it; do not block first schema |
| Future payload migrations? | **App-level** scripts / validation; not SQL column splits v1 |
| Validation before write? | **Yes** — shape + id match per Sprint 147; incomplete content → warnings |
| Normalized section tables? | **No v1** — full snapshot JSON only |

---

## 9. Enums / status fields

### SiteStatus (v1)

```txt
enum SiteStatus {
  draft
  archived
}
```

| Value | Meaning |
| ----- | ------- |
| `draft` | Default on onboarding — site under construction |
| `archived` | Soft-retired; hidden from default list; drafts retained |

### Deferred status values

`active`, `published`, `suspended` — wait for publish and billing planning.

### PageDraft status

**None v1.** Published vs draft distinction belongs in future **PublishedSnapshot**, not per-row draft status.

---

## 10. Migration plan

### Future implementation order (not executed in Sprint 149)

```txt
1. Install prisma + @prisma/client (Sprint 150 scaffold)
2. Add prisma/schema.prisma with adapter + Site + PageDraft models
3. Configure DATABASE_URL (local Docker Postgres or Neon dev branch)
4. prisma migrate dev — name: init_platform_schema
5. prisma generate
6. (Later sprint) Install Auth.js + @auth/prisma-adapter — wire adapter only
7. (Later sprint) Save Route Handler — uses generated client
```

| Layer | Tool |
| ----- | ---- |
| Relational DDL | **Prisma Migrate** |
| Auth.js tables | Included in initial migration from adapter schema |
| JSON shape changes | App validation; optional `schemaVersion` later |
| Seed defaults in DB | **Not in migrations** — onboarding copies from `SITE_SCHEMA_DEFAULTS` |

**Verdict:** Single initial migration with adapter models + Site + PageDraft; **no** PublishedSnapshot table.

---

## 11. Seed / onboarding data creation

### Future onboarding flow

```txt
Authenticated user selects template (e.g. basic-business-site)
  → Server creates Site row
      ownerUserId = session.userId
      name, description, homePageId from seed SiteSchema
      siteSchema = portable shell (page stubs from seed)
      status = draft
  → For each page in seed collection:
      create PageDraft row
        siteId = new Site.id
        pageId = seed PageSchema.id
        pageSchema = deep copy of seed PageSchema
        updatedByUserId = session.userId
        lastSavedAt = now (initial seed counts as first save)
```

| Question | Decision |
| -------- | -------- |
| Where does seed run? | **Server Route Handler or Server Action** — future implementation sprint |
| Preserve default page ids? | **Yes** — `pageId` matches seed `PageSchema.id` for editor `?page=` continuity |
| All pages start as drafts? | **Yes** |
| DB seed script vs runtime copy? | **Runtime copy from TypeScript defaults** — not `prisma db seed` of JSON files v1 |

---

## 12. Query patterns

### Expected reads

```txt
listSitesForUser(userId)
  → Site where ownerUserId = userId AND status != archived

getSiteForOwner(siteId, userId)
  → Site where id = siteId AND ownerUserId = userId

getPageDraft(siteId, pageId, userId)
  → PageDraft join Site where site.ownerUserId = userId
    AND siteId + pageId match

loadEditorContext(siteId, pageId, userId)
  → Site + selected PageDraft + page index from siteSchema
```

### Expected writes

```txt
upsertPageDraft(siteId, pageId, pageSchema, userId)
  → Owner check via Site
  → upsert PageDraft on @@unique([siteId, pageId])
  → set updatedByUserId, lastSavedAt, updatedAt
  → return lastSavedAt for dirty-state reset (Sprint 147)

updateSiteMetadata(siteId, userId, partial)
  → Deferred — not required for first save slice
```

All queries **filter by `ownerUserId`** — never trust client-supplied owner id.

---

## 13. Runtime / deployment constraints

| Topic | Decision |
| ----- | -------- |
| Prisma client runtime | **Node.js** — Route Handlers and server components with DB access |
| Edge runtime for DB routes | **Avoid** — Prisma not Edge-safe without Data Proxy |
| Serverless connections | **Connection pooler** (Neon pooler, PgBouncer, Vercel Postgres) — configure at deploy |
| `export const runtime = 'nodejs'` | Set on future `/api/sites/...` draft routes |
| Managed host | Still **deferred** — any Postgres with pooler support |

---

## 14. Security / authorization fit

| Requirement | Schema support |
| ----------- | -------------- |
| Owner checks | `Site.ownerUserId` indexed FK to `User.id` |
| Save authorization | Load Site first; verify `ownerUserId === session.userId` |
| Writer audit | `PageDraft.updatedByUserId` FK |
| Private drafts | No public read path; all access via authenticated server queries |
| siteId secrecy | **Not sufficient alone** — always pair siteId with owner check |

Row-level security (Supabase RLS) **optional** — app-layer authz sufficient v1 if all DB access is server-side.

---

## 15. First implementation dependency

### Decision

**Recommended: AtlasFront Sprint 150 — Prisma Schema Scaffold**

Schema architecture is now concrete enough to safely:

- Install `prisma` + `@prisma/client`
- Add `prisma/schema.prisma` with adapter + Site + PageDraft models
- Run initial migration against local Postgres
- Generate client

**Without** wiring Auth.js sessions, save routes, or editor behavior changes.

### Why not Auth Foundation first?

Auth.js `@auth/prisma-adapter` requires **known table shapes**. Sprint 150 defines those shapes in `schema.prisma` before Auth.js install in a follow-on sprint.

### Why not Persisted Editor Route Planning first?

Route/load planning is valuable but **blocked on schema existing** for honest data loaders. Prisma scaffold is the smaller, prerequisite step.

---

## 16. Deferrals

| Topic | Status |
| ----- | ------ |
| `prisma` / `@prisma/client` install | Deferred → Sprint 150 |
| `@auth/prisma-adapter` install | Deferred |
| `schema.prisma` file | Deferred → Sprint 150 |
| Migration generation | Deferred → Sprint 150 |
| `DATABASE_URL` env var | Deferred |
| Auth.js install | Deferred |
| Save API / save UI | Deferred |
| PublishedSnapshot table | Deferred |
| Autosave | Deferred |
| Version history | Deferred |
| Teams / workspaces | Deferred |
| Billing | Deferred |
| Domains / slugs | Deferred |
| CMS / admin / ecommerce | Deferred |
| Section normalization | Deferred |
| SQLite engine | Rejected |

---

## Recommended Sprint 152

**AtlasFront Sprint 152 — Auth Foundation Scaffold**

Initial migration applied (Sprint 151). Next: Auth.js adapter wiring without save routes.

---

*Sprint 149 — planning only. Sprint 150 added schema file and packages — no app DB wiring.*
