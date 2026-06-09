# AtlasFront Sprint 148 Report — Database And Storage Strategy Planning

## 1. Preflight

- **Starting commit:** `680b3fc` — `docs(platform): finalize Sprint 147 report metadata`
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `src/app/`, `src/app/platform/editor/page.tsx`, `src/app/platform/schema-demo/page.tsx`, `src/platform/schema/page-schema.ts`, `src/platform/schema/site-schema.ts`, `src/platform/schema/defaults/site-schema-defaults.ts`, `src/platform/schema/defaults/page-schema-defaults.ts`, `src/platform/editor/editing/editor-draft-workspace.tsx`, `src/platform/builder/editable-panel/editable-hero-section-panel.tsx`, `src/platform/builder/editable-panel/editable-page-hero-section-panel.tsx`
- **Docs inspected:** Sprint 143–147 planning + reports, auth-site-ownership, editable-text-panels cutline, editor-shell architecture, visual-builder architecture, strategic direction, gated-work registry, core-boundary, public-usage matrix, framework backlog, hub docs. **`docs/contributor-handoff.md` absent — not recreated.**
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass; `/platform/editor` and `/platform/schema-demo` in build output

## 2. Summary Of Planning

- **Answer:** **PostgreSQL + Prisma + Auth.js `@auth/prisma-adapter`** — relational ownership with JSONB schema snapshots; managed Postgres host deferred; local dev via Docker Postgres or Neon dev branch (not SQLite).
- Auth.js **User** table is canonical app user; `Site.ownerUserId` and `PageDraft.updatedByUserId` reference `User.id`; full `PageSchema` / site shell stored as Prisma `Json` columns.
- **No source changes** — docs-only planning; no packages, migrations, auth, or save APIs installed.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/database-storage-strategy-planning.md` | Durable Sprint 148 storage/database strategy planning |
| `docs/database-storage-strategy-planning-report.md` | Sprint 148 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 148 complete; Sprint 149 pointer |
| `docs/draft-save-boundary-planning.md` | Storage decision cross-reference; Sprint 149 recommendation |
| `docs/auth-provider-session-strategy-planning.md` | Prisma adapter alignment; dependency map |
| `docs/site-page-draft-data-model-planning.md` | Table fit + Sprint 149 next step |
| `docs/draft-persistence-architecture-planning.md` | Storage strategy cross-reference |
| `docs/public-usage-matrix.md` | Database storage strategy row |
| `docs/core-boundary.md` | Sprint 139–148 platform status alignment |

## 5. Planning Areas Covered

### Storage Strategy Purpose

Define storage for User/Site/PageDraft/PublishedSnapshot, Auth.js sessions, manual save, future publish — planning only; no install.

### Storage Requirements

Relational ownership, JSON payloads, timestamps, indexed lookups, transactional upsert, Auth.js adapter, local/prod Postgres parity.

### Database Options

PostgreSQL chosen; SQLite/Mongo/file storage rejected for production path; Supabase acceptable as Postgres host only.

### ORM / Query Layer Options

Prisma chosen for Auth.js adapter, migrations, Json fields; Drizzle noted as strong alternative deferred.

### Auth.js Adapter Compatibility

`@auth/prisma-adapter` with User/Account/Session/VerificationToken; database sessions preferred; single User table for app + auth.

### Record Storage Fit

Conceptual Site + PageDraft tables with FK to User; UNIQUE (siteId, pageId); PublishedSnapshot deferred.

### JSON Schema Payload Strategy

Full snapshot JSON/JSONB for v1; no section normalization; optional schemaVersion later.

### Local Development Strategy

Docker Compose Postgres or Neon dev branch; avoid SQLite engine mismatch.

### Production Deployment Strategy

Any managed Postgres; connection pooler for serverless; Node runtime for Prisma routes; host vendor deferred.

### Migration Strategy

Prisma Migrate for relational schema; app-level JSON validation; seeds from defaults not DB migrations.

### Backup / Export Boundary

JSON snapshots aid future export; provider PITR when host chosen; user export deferred.

### Security / Privacy Boundary

Drafts private to owner; server-side authz; no client ownerUserId; credentials server-only.

### First Implementation Dependency

Database Schema Architecture Planning before Prisma install or Auth scaffold.

### Tool Selection Decision

**PostgreSQL + Prisma + `@auth/prisma-adapter`** — explicit; managed host and pooler config deferred.

### Deferrals

ORM install, migrations, Auth.js, save API, publish, autosave, normalization, SQLite/Mongo — documented.

## 6. Guardrail Confirmation

Confirm:

- **No database:** Yes
- **No ORM:** Yes
- **No migrations:** Yes
- **No auth:** Yes
- **No login/signup:** Yes
- **No sessions:** Yes
- **No middleware:** Yes
- **No persistence:** Yes
- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No fake users/accounts/sessions:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No fake account/user/database state:** Yes
- **No server actions:** Yes
- **No API save route:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No wizard UI:** Yes
- **No editing for schema-demo:** Yes
- **No new editable section types:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonials editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No fake records:** Yes
- **No real client work:** Yes
- **docs/contributor-handoff.md not recreated:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **Editable hero scaffold preserved:** Yes
- **Editable page-hero scaffold preserved:** Yes
- **Existing page selection preserved:** Yes
- **Existing section selection preserved:** Yes
- **Existing selected preview feedback preserved:** Yes
- **Existing selected panel highlight/context preserved:** Yes
- **Existing panel layout order preserved:** Yes
- **Existing static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 7. Verification Results

- **git status:** Clean after primary commit; report metadata finalized in follow-up commit
- **lint:** pass
- **typecheck:** pass
- **build:** pass
- **build route output:** `/platform/editor`, `/platform/schema-demo` present
- **removed-test search:** no matches under `src/`
- **HI Seas/source-artifact search:** no unexpected matches
- **source-boundary search:** planning mentions in docs only; no implementation in `src/` or `package.json`
- **storage planning search:** documented in new planning doc + hub docs
- **forbidden implementation search:** no auth/database/ORM/save in `src/` or `package.json`
- **schema-demo preservation search:** read-only; no auth/save/editable controls
- **existing editor behavior preservation search:** selection, panels, scaffolds visible
- **contributor handoff removal check:** absent as expected
- **contact/provider search:** 501 preserved; no provider SDK in package.json

## 8. Commit

- **Commit created:** Yes
- **Primary commit hash:** `02f6051`
- **Commit message:** `docs(platform): plan database storage strategy`
- **Pushed to main:** Yes

## 9. Remaining Caveats / Follow-Up

- Managed Postgres vendor not chosen (Neon, Vercel Postgres, Supabase Postgres, self-hosted all viable).
- Connection pooler configuration deferred to implementation sprint.
- Drizzle remains a documented alternative if Prisma proves blocking.
- GET load API, conflict 409, and validation warning catalog remain deferred from Sprint 147.

## 10. Recommended Sprint 149

**AtlasFront Sprint 149 — Database Schema Architecture Planning**

Storage direction (PostgreSQL + Prisma + Auth.js adapter) is chosen. Next step is concrete Prisma models, Auth.js adapter table shapes, indexes, and migration plan **before** any package install or Auth Foundation Scaffold.
