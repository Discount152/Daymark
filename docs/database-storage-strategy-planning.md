# Database And Storage Strategy Planning

**Sprint 148 — durable planning.** Defines the database and storage strategy for AtlasFront’s future persisted editor before installing packages, migrations, auth, or save APIs. Prerequisites: [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md).

Related: [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Database engine?** | **PostgreSQL** — relational ownership + JSON payloads |
| **ORM / query layer?** | **Prisma** — Auth.js adapter, migrations, JSON fields, team familiarity path |
| **Managed host?** | **Deferred** — any Postgres provider (Neon, Supabase Postgres, Vercel Postgres, self-hosted) |
| **Local dev?** | **Docker Postgres** or **Neon dev branch** — not SQLite for production parity |
| **JSON payloads?** | **`Json` / JSONB** — full `SiteSchema` shell + `PageSchema` snapshots |
| **Auth.js tables?** | **Prisma `@auth/prisma-adapter`** — User, Account, Session, VerificationToken |
| **App UserRecord?** | **Map to Auth.js `User`** — extend with app fields; `ownerUserId` = `User.id` |
| **Normalize sections?** | **No v1** — defer normalization |
| **Sprint 148 installs anything?** | **No** — planning only |
| **Recommended Sprint 149** | **Database Schema Architecture Planning** — **complete** — see [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md) |
| **Recommended Sprint 150** | **Prisma Schema Scaffold** — **complete** — see [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) |
| **Recommended Sprint 151** | **Prisma Migration Environment Setup** — **complete** — see [`prisma-migration-environment-setup-report.md`](prisma-migration-environment-setup-report.md) |
| **Recommended Sprint 152** | **Auth Foundation Scaffold** |

---

## 1. Storage strategy purpose

### What storage must eventually support

```txt
Auth.js User / Account / Session (adapter tables)
SiteRecord — ownership, lifecycle, siteSchema JSON shell
PageDraftRecord — (siteId, pageId) + pageSchema JSON snapshot
PublishedSnapshot — deferred table(s)
Transactional manual page draft save (PUT boundary Sprint 147)
Future onboarding copy from SiteSchemaDefault seeds
```

### What Sprint 148 does not do

No `prisma`, `drizzle`, `@auth/*`, database URLs, migrations, or save routes.

---

## 2. Storage requirements

| Requirement | Why |
| ----------- | --- |
| Relational FK-style ownership | `Site.ownerUserId → User.id`; drafts → site |
| JSON document columns | Full `PageSchema` / site shell without premature normalization |
| Timestamps | `createdAt`, `updatedAt`, `lastSavedAt` |
| Indexed lookups | By `userId` (list sites), `(siteId, pageId)` (draft) |
| Transactional upsert | Save draft atomically per page |
| Auth.js adapter compatibility | Session + account linking |
| Local dev reproducibility | Same engine as production (Postgres) |
| Serverless-friendly connections | Pooler (PgBouncer / Neon) when deployed — plan conceptually |
| Export portability | JSON snapshots aid backup/export later |

---

## 3. Database options

| Option | Pros | Cons | Verdict |
| ------ | ---- | ---- | ------- |
| **PostgreSQL** | Relational + JSONB; Auth.js adapters; mature hosting | Requires hosted or local Postgres | **Chosen** |
| SQLite (local only) | Simple file DB | Diverges from prod; weak concurrent writes | **Reject for prod path** |
| Supabase (Postgres + extras) | Managed Postgres + optional auth/storage | Couples vendor if using Supabase Auth (we use Auth.js) | **Postgres host option only** |
| MongoDB / document DB | Flexible JSON | Weak relational ownership queries; Auth.js friction | **Reject** |
| File-based / JSON files | No DB setup | No authz transactions; not production SaaS | **Reject** |

**Verdict:** **PostgreSQL** for relational integrity and JSONB payloads. **Hosting vendor deferred.**

---

## 4. ORM / query layer options

| Option | Pros | Cons | Verdict |
| ------ | ---- | ---- | ------- |
| **Prisma** | `@auth/prisma-adapter`; migrations; Json type; DX | Heavier client; schema in separate DSL | **Chosen** |
| **Drizzle** | Lightweight; SQL-first; `@auth/drizzle-adapter` | Less default tooling; team ramp | **Strong alternative — not chosen v1** |
| Raw SQL | Control | Manual types; more boilerplate | Defer |
| Supabase client | Quick if all-in on Supabase | ORM bypass; less portable | Defer |
| Kysely | Type-safe SQL | No first-class Auth.js story | Defer |

### Why Prisma over Drizzle (v1)

- Official **Auth.js Prisma adapter** is well documented and stable
- **Json** fields map cleanly to `PageSchema` / `SiteSchema` TypeScript types at app boundary
- **Migrate** workflow fits schema evolution for Site/Draft tables
- Drizzle remains valid if Prisma proves heavy — not a one-way door at planning stage

**Verdict:** **Prisma on PostgreSQL** — not installed in Sprint 148.

---

## 5. Auth.js adapter compatibility

### Planned integration

```txt
Auth.js (NextAuth v5) + @auth/prisma-adapter
  → User, Account, Session, VerificationToken (adapter schema)
  → App extends User with optional profile fields OR separate AppUser mirror (prefer single User table)

Site.ownerUserId = User.id (UUID/cuid string — match Prisma User id type)
PageDraft.updatedByUserId = User.id
```

| Question | Decision |
| -------- | -------- |
| Adapter required? | **Yes** — database sessions recommended for production SaaS |
| JWT-only long term? | Possible for early dev; **database sessions preferred** for revoke/logout |
| Provider identity? | Stored in **Account** table — not used as `ownerUserId` |
| Separate UserRecord table? | **No** — Auth.js **User** is canonical; app fields on same model |

---

## 6. Record storage fit

### Conceptual tables (planning — not migrated yet)

```txt
User                    // Auth.js + app profile fields
Account                 // Auth.js
Session                 // Auth.js
VerificationToken       // Auth.js

Site
  id            PK
  ownerUserId   FK → User.id
  name
  description?
  homePageId
  status
  siteSchema    Json      // portable site shell + page stubs
  createdAt
  updatedAt

PageDraft
  id            PK
  siteId        FK → Site.id
  pageId        string    // PageSchema.id — unique with siteId
  pageSchema    Json      // full PageSchema snapshot
  updatedByUserId FK → User.id
  lastSavedAt
  createdAt
  updatedAt
  UNIQUE (siteId, pageId)

PublishedSnapshot       // deferred — future sprint
```

### Indexes (conceptual)

- `Site(ownerUserId)`
- `PageDraft(siteId, pageId)` unique
- `PageDraft(siteId)` for listing

---

## 7. JSON schema payload strategy

| Field | Storage | Notes |
| ----- | ------- | ----- |
| `Site.siteSchema` | Prisma `Json` → Postgres JSONB | Page stubs + navigation |
| `PageDraft.pageSchema` | Prisma `Json` → Postgres JSONB | Full render input |
| Normalized sections | — | **Deferred** |
| `schemaVersion` on payloads | Optional future field | Not required v1 |

**Size:** Hero/page-hero sites stay small; JSONB sufficient for v1. Monitor if multi-page sites grow large.

**Verdict:** **Full snapshot JSON** — validate at app layer (Sprint 147), not DB constraints.

---

## 8. Local development strategy

| Approach | Verdict |
| -------- | ------- |
| Docker Compose Postgres | **Recommended** — `localhost:5432`, matches prod |
| Neon / Supabase dev branch | Acceptable — cloud dev DB |
| SQLite via Prisma | **Avoid** — engine mismatch with production Postgres |
| Prisma `db push` in dev | Future implementation — after schema sprint |

**Env:** `DATABASE_URL` — not added in Sprint 148.

---

## 9. Production deployment strategy

| Topic | Decision |
| ----- | -------- |
| Host | **Deferred** — any managed Postgres (Neon, Vercel Postgres, RDS, Supabase Postgres) |
| Serverless Next.js | Use **connection pooler** (Neon pooler, PgBouncer, Vercel Postgres) |
| Edge runtime for save API | **Node runtime** for Route Handlers with Prisma — not Edge DB |
| Multi-region | Defer |

---

## 10. Migration strategy

| Layer | Tool |
| ----- | ---- |
| Relational schema | **Prisma Migrate** (`prisma migrate dev` / deploy) |
| Auth.js tables | From adapter schema + migrations |
| JSON payload shape changes | **App-level** validation; optional `schemaVersion` later |
| Seed defaults | **Not in DB migrations** — app copies from `SITE_SCHEMA_DEFAULTS` |

Breaking JSON changes: migrate via app scripts if needed — not SQL column splits in v1.

---

## 11. Backup / export boundary

| Capability | Future |
| ------------ | ------ |
| Export site + drafts as JSON | Natural fit with JSONB snapshots |
| Provider backups | Rely on Postgres host PITR when chosen |
| User-facing export | Product feature — deferred |

---

## 12. Security / privacy boundary

- Draft JSON **private** — queries always filter by `ownerUserId`
- No client-supplied `ownerUserId` in save body
- DB credentials server-only (`DATABASE_URL`)
- Row-level security (Supabase RLS) **optional** — app-layer authz sufficient v1 if all access via server

---

## 13. First implementation dependency

```txt
Sprint 148: database/storage strategy (this doc)
Sprint 149: database schema architecture planning (complete — see database-schema-architecture-planning.md)
Sprint 150: Prisma schema scaffold (recommended next)
Future:    Auth.js adapter wiring + auth foundation scaffold
Future:    auth foundation scaffold
Future:    persisted editor route
Future:    save Route Handler implementation
```

Auth scaffold **after** schema is defined — adapter needs table shapes.

---

## 14. Tool selection decision

### Decision

**PostgreSQL + Prisma + Auth.js `@auth/prisma-adapter`**

### Not decided (deferred)

- Exact managed Postgres vendor
- Connection pooler configuration
- OAuth providers list
- Drizzle re-evaluation (only if Prisma blocks)

### Alternatives considered sufficient to proceed

- **Drizzle + Postgres** — viable; deferred for adapter/docs maturity preference
- **Supabase as auth+DB** — rejected to keep Auth.js as chosen auth layer

---

## 15. Deferrals

| Topic | Status |
| ----- | ------ |
| `prisma` / `@prisma/client` install | **Done** (Sprint 150) |
| `@auth/prisma-adapter` install | Deferred |
| `schema.prisma` | **Done** (Sprint 150) |
| Migrations | **Done** (Sprint 151) — `prisma/migrations/20260607192550_init` |
| Auth.js install | Deferred |
| Save API | Deferred |
| Publish tables | Deferred |
| Autosave | Deferred |
| Normalized section storage | Deferred |
| SQLite / Mongo | Rejected |
| CMS / admin / ecommerce | Deferred |

---

## Recommended Sprint 151

**AtlasFront Sprint 151 — Prisma Migration Environment Setup**

Prisma schema scaffold shipped (Sprint 150). Next: local Postgres + initial migration before Auth Foundation.

---

*Sprint 148 — planning only. No database, ORM, auth, or persistence implemented.*
