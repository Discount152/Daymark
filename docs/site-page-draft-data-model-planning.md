# Site And Page Draft Data Model Planning

**Sprint 145 — durable planning.** Defines concrete record shapes and data contracts for future persisted sites and page drafts before auth provider selection, database/ORM choice, or save implementation. Prerequisites: [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md).

Related: [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md), [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md), [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **SiteRecord role?** | Ownership/lifecycle shell + site-level portable content snapshot |
| **PageDraftRecord role?** | Saved **full `PageSchema` JSON** per `(siteId, pageId)` |
| **Embed SiteSchema in SiteRecord?** | **Yes** — `siteSchema` field holds portable site content (pages list as summaries or refs) |
| **Page content in SiteRecord?** | **No full page bodies** — page content lives in `PageDraftRecord` |
| **PublishedSnapshot?** | **Deferred** — conceptual boundary only |
| **Page draft key?** | **`(siteId, pageId)`** — one draft per page for v1 |
| **Save payload?** | Full **`PageSchema`** snapshot for one page |
| **Editor load?** | `SiteRecord` + page index + selected **`PageDraftRecord`** |
| **Revision v1?** | **`updatedAt` / `lastSavedAt`** — no history |
| **ORM/database choice?** | **Deferred** |
| **Auth provider choice?** | **Planned** — Auth.js direction in [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md) |
| **Sprint 145 implements anything?** | **No** — planning only |
| **Recommended Sprint 148** | **Database And Storage Strategy Planning** — **complete** — see [`database-storage-strategy-planning.md`](database-storage-strategy-planning.md) |
| **Recommended Sprint 149** | **Database Schema Architecture Planning** — **complete** — see [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md) |
| **Recommended Sprint 150** | **Prisma Schema Scaffold** — **complete** — see [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) |
| **Recommended Sprint 151** | **Prisma Migration Environment Setup** |

---

## 1. Data model purpose

### Why record-level planning now

Sprint 143 defined **what** a draft is (page-level `PageSchema` snapshot). Sprint 144 defined **who** owns it (User → SiteRecord → PageDraftRecord). Sprint 145 defines **the records and contracts** so future work does not pick tools before knowing shapes.

### Future capabilities this enables

```txt
Onboarding copies seed → SiteRecord + PageDraftRecords
Authenticated editor loads owned records
User edits client draftPage (same shape as today)
Manual save POSTs PageSchema → PageDraftRecord upsert
Future publish reads saved drafts → PublishedSnapshot (deferred)
```

### What this does not imply

| Implication | Reality |
| ----------- | ------- |
| Database exists | No |
| Save button exists | No |
| Auth exists | No |
| Records exist in code | No — planning types only in docs |

---

## 2. SiteRecord shape

### Conceptual SiteRecord

```txt
SiteRecord
  id: string                    // persisted site id — new UUID on create; not seed default id
  ownerUserId: string           // abstract auth user id
  name: string                  // display name (may mirror siteSchema.name)
  description?: string
  homePageId: string            // PageSchema.id — must match a page draft in this site
  status: "draft"               // v1 only — "active" / "archived" deferred
  siteSchema: SiteSchema        // portable site shell — see §6
  createdAt: ISO8601
  updatedAt: ISO8601
```

### Field decisions

| Field | Source / rule |
| ----- | ------------- |
| `id` | **New persisted id** on onboarding — do not reuse `SiteSchemaDefault.id` as production site id |
| `ownerUserId` | From authenticated session |
| `name`, `description`, `homePageId` | Copied from seed `SiteSchema` at onboarding; editable later (metadata sprint — deferred) |
| `status` | **`draft` only for v1** — live/archive/publish states wait for publish planning |
| `siteSchema` | Portable multi-page site structure — navigation, metadata, page **index** |

### SiteSchema in SiteRecord — what it contains

```txt
siteSchema: SiteSchema
  id: string              // content id — may differ from SiteRecord.id; link via SiteRecord only
  name: string
  description?: string
  homePageId: string
  pages: PageSchema[]     // v1: lightweight page stubs OR full pages — see §6
  navigation?: SiteNavigationItem[]
  metadata?: SiteMetadata
```

**Verdict:** **SiteRecord** = ownership + lifecycle + **site-level portable shell**. Slug/domain/custom URL **deferred**.

---

## 3. PageDraftRecord shape

### Conceptual PageDraftRecord

```txt
PageDraftRecord
  id: string                    // record id (UUID) — separate from pageId
  siteId: string                // FK → SiteRecord.id
  pageId: string                // PageSchema.id — unique within site
  pageSchema: PageSchema        // full page snapshot — matches EditorDraftWorkspace draftPage
  updatedByUserId: string       // last writer
  createdAt: ISO8601
  updatedAt: ISO8601
  lastSavedAt: ISO8601          // set on successful save; equals updatedAt for v1 manual save
```

### Rules

| Question | Decision |
| -------- | -------- |
| Is `pageId` the `PageSchema.id`? | **Yes** |
| Key for lookup? | **`(siteId, pageId)`** — one draft per page v1 |
| Store full PageSchema? | **Yes** — includes `sections[]`, optional `layout` |
| Duplicate slug/title outside JSON? | **No** — read from `pageSchema` |
| Orphan sections / invalid refs? | Stored as-is in draft; validation warnings at save time |

**Verdict:** **PageDraftRecord** is the unit of manual save — full **`PageSchema` JSON** keyed by **`(siteId, pageId)`**.

---

## 4. PublishedSnapshot boundary

### Scaffolded (Sprint 176) — storage only

Prisma model `PublishedSnapshot` ships in Sprint 176. See [`publish-architecture-planning.md`](publish-architecture-planning.md) and [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md).

```txt
PublishedSnapshot (Sprint 176 — Prisma)
  id: string
  siteId: string
  siteSchema: Json
  pageSchemas: Json          // Record<string, PageSchema>
  publishedAt: DateTime
  publishedByUserId: string
  sourceDraftUpdatedAt?: DateTime
```

| Question | Decision |
| -------- | -------- |
| Site-level or page-level publish? | **Site-level bundle** — one snapshot row per publish |
| Model deeply now? | **Yes (Sprint 176)** — Prisma + migration; no rows written yet |
| Relation to PageDraftRecord? | Publish **copies from saved draft**, not unsaved client state |

**Verdict:** Storage shape exists; publish API/UI/routes still deferred.

---

## 5. ID / key strategy

### ID rules

| Entity | ID rule |
| ------ | ------- |
| **SiteRecord.id** | New stable string (UUID recommended) at site creation |
| **SiteSchema.id** (inside record) | Copied from seed on onboarding; internal content id |
| **PageSchema.id** | Preserved from seed copy — stable within site |
| **Section ids** | Remain inside `pageSchema.sections[].id` only |
| **PageDraftRecord.id** | Separate storage row id; lookup by `(siteId, pageId)` |

### Seed → owned copy

```txt
SiteSchemaDefault.id = "basic-business-site"     // seed catalog id — never persisted as SiteRecord.id
SiteSchemaDefault.site.id = "basic-business-site" // copied into siteSchema.id on onboarding
SiteRecord.id = "usr-site-uuid-..."               // new persisted id
PageSchema.id = "page-home"                       // preserved from seed pages
```

**Verdict:** **Persisted site gets new `SiteRecord.id`**. Internal schema page/section ids **preserved from template copy** for renderer compatibility.

---

## 6. Schema payload boundary

### What is stored as JSON

| Payload | Where | Contents |
| ------- | ----- | -------- |
| **SiteSchema** | `SiteRecord.siteSchema` | Site shell: name, homePageId, navigation, metadata, **page list** |
| **PageSchema** | `PageDraftRecord.pageSchema` | Full page: title, slug, sections[], layout? |

### SiteSchema.pages[] — v1 approach

**Option chosen:** `siteSchema.pages` holds **page stubs** (id, title, slug — no sections) for tree/nav; **full content** only in `PageDraftRecord`.

Rationale:

- Matches editor loading one page at a time
- Avoids duplicating full page JSON in two places
- Left tree reads from `siteSchema.pages` + draft metadata

| Alternative | Verdict |
| ----------- | ------- |
| Full pages embedded in SiteSchema | Rejected — duplicates PageDraftRecord |
| Normalized sections table | Rejected — premature for v1 |
| Patch/diff storage | Rejected — Sprint 143 |

**Verdict:** **Full PageSchema in PageDraftRecord**; **SiteSchema carries site shell + page index stubs**.

---

## 7. Seed copy / onboarding model

### Flow (future)

```txt
User picks template (e.g. basic-business-site)
  → load SiteSchemaDefault from SITE_SCHEMA_DEFAULTS (read-only)
  → create SiteRecord with new id, ownerUserId, status=draft
  → copy SiteSchema shell into siteRecord.siteSchema (page stubs from seed pages)
  → for each seed page: create PageDraftRecord(siteId, pageId, full PageSchema copy)
  → never write to SITE_SCHEMA_DEFAULTS or seed files
  → redirect to /app/sites/[siteId]/editor?section=...
```

### What onboarding creates

| Record | Created? |
| ------ | -------- |
| SiteRecord | Yes |
| PageDraftRecord per seed page | Yes |
| PublishedSnapshot | **No** |

**Verdict:** Onboarding creates **owned SiteRecord + PageDraftRecords only** — seeds stay immutable templates.

---

## 8. Editor load contract

### Future route

`/app/sites/[siteId]/editor?page=&section=`

### Server load sequence

```txt
1. Authenticate session → userId
2. Load SiteRecord by siteId
3. Verify siteRecord.ownerUserId === userId → else 403
4. Resolve pageId from ?page= or default siteRecord.homePageId
5. Load PageDraftRecord(siteId, pageId)
6. Pass to client island:
     site: siteRecord.siteSchema
     initialPage: pageDraftRecord.pageSchema
     selectedPageId, selectedSectionId (from URL)
```

### Left tree data

| Source | Data |
| ------ | ---- |
| `siteRecord.siteSchema.pages` | Page list for tree (id, title, slug) |
| Per-page draft | Loaded on navigation — not all full pages in memory required at once |

### Relation to today

| Today (`/platform/editor`) | Future authenticated editor |
| ---------------------------- | --------------------------- |
| `resolveEditorShellPagePreview` from static seed | Same resolver shape; data from SiteRecord + PageDraftRecord |
| `EditorDraftWorkspace` props unchanged | `site`, `initialPage`, selection props — same contract |

**Verdict:** Load **SiteRecord + selected PageDraftRecord**; page summaries from **siteSchema.pages** for tree.

---

## 9. Save contract

### Future manual save (conceptual)

**Request:**

```txt
PUT /api/sites/[siteId]/pages/[pageId]/draft   (path TBD — not implemented)

Body:
  pageSchema: PageSchema          // full snapshot from client draftPage
  expectedUpdatedAt?: ISO8601     // optional optimistic concurrency — defer enforcement to v2
```

**Server:**

```txt
1. Authenticate → userId
2. Load SiteRecord(siteId) → verify ownerUserId
3. Verify pageId exists in siteSchema.pages (or existing PageDraftRecord)
4. Validate shape (warnings OK for incomplete — §11)
5. Upsert PageDraftRecord:
     pageSchema = body.pageSchema
     updatedByUserId = userId
     updatedAt = now
     lastSavedAt = now
6. Return { pageId, lastSavedAt, updatedAt }
```

| Question | Decision |
| -------- | -------- |
| Full page schema in body? | **Yes** |
| Replace entire snapshot? | **Yes** — no merge/patch v1 |
| One page per save? | **Yes** |

**Verdict:** Manual save sends **full PageSchema** for **one page**; server **replaces** draft snapshot after authz.

---

## 10. Dirty / revision boundary

### Client dirty state (future)

```txt
lastSavedSnapshot = pageDraftRecord.pageSchema (from server on load)
draftPage = client state (today's useState pattern)
isDirty = !deepEqual(draftPage, lastSavedSnapshot)
```

### Server revision (v1)

| Field | Use |
| ----- | --- |
| `lastSavedAt` | Shown in UI; returned from save |
| `updatedAt` | Record mutation time |
| `revision` counter | **Optional** — defer unless save race needs it |
| Version history | **Deferred** |
| Conflict detection | **Deferred** — optional `expectedUpdatedAt` noted for v2 |

**Verdict:** **`lastSavedAt` + client compare to last loaded snapshot** for v1 dirty state.

---

## 11. Validation boundary

| Stage | Rule |
| ----- | ---- |
| **Draft save** | Allow incomplete/invalid content with **warnings** — same as Sprint 143 |
| **Validation storage** | **Calculated at save time** — do not persist warning blobs in v1 |
| **Publish** | Stricter validation — **deferred** |
| **Parser fallback** | Rendering still tolerates empty required fields until validation sprint |

**Verdict:** Save stores schema as submitted; validation is **computed**, not embedded in record.

---

## 12. Auth provider dependency

### What data model decides without provider

| Concept | Decision |
| ------- | -------- |
| `ownerUserId` | Abstract string — maps to provider subject/id later |
| `updatedByUserId` | Same |
| Session format | **Planned** — Auth.js; see auth-provider-session-strategy-planning.md |
| Provider (Auth.js, Clerk, etc.) | **Deferred** |

### Can save be planned without provider?

Save **contract** is defined here; save **implementation** requires session → userId mapping from auth sprint.

**Verdict:** Records use **abstract user ids**; **Auth Provider And Session Strategy Planning** is recommended next.

---

## 13. Storage / ORM boundary

| Topic | Decision |
| ----- | -------- |
| Prisma / Drizzle / Supabase / raw SQL | **Not chosen in Sprint 145** |
| JSON column for pageSchema | Likely — tool-agnostic note only |
| Migrations | **Deferred** |
| Index on `(siteId, pageId)` | Recommended when implementing |

**Verdict:** Record model is **tool-agnostic**; no packages added.

---

## 14. API / server boundary

### Reads (first)

| Operation | Authz |
| --------- | ----- |
| GET site + page list | Owner only |
| GET page draft | Owner only |
| Load editor page | Owner only |

### Writes (first)

| Operation | Authz |
| --------- | ----- |
| POST create site from template | Authenticated user → new SiteRecord + drafts |
| PUT page draft save | Owner + page belongs to site |

### Transport

| Option | Verdict |
| ------ | ------- |
| Route handlers (`/api/...`) | Likely for save — **plan only** |
| Server Actions | Possible — **defer choice** to save boundary sprint |
| Server-side checks | **Always** — never trust client for ownership |

**Verdict:** Define **read/write operations and authz**; do not implement routes.

---

## 15. Next sprint decision

**Recommended next sprint (post–Sprint 150): AtlasFront Sprint 151 — Prisma Migration Environment Setup**

`prisma/schema.prisma` shipped (Sprint 150). Next: local Postgres + migration before Auth.js install.

---

## 16. Deferrals

| Topic | Status |
| ----- | ------ |
| Auth implementation | Deferred — Sprint 146 planning **complete** |
| Database / ORM | Deferred |
| Save API / save button | Deferred |
| Autosave | Deferred |
| Publish / PublishedSnapshot | Deferred |
| Version history / undo | Deferred |
| Collaboration / teams | Deferred |
| Billing | Deferred |
| Domain routing / slugs | Deferred |
| Site metadata editing UI | Deferred |
| CMS / admin / ecommerce | Deferred |
| DnD | Deferred |
| Normalized section storage | Deferred |

---

## Type reference (planning-only — not in source)

```txt
// Conceptual — for implementation sprints; do not add to src/ yet

SiteRecord {
  id, ownerUserId, name, description?, homePageId, status, siteSchema, createdAt, updatedAt
}

PageDraftRecord {
  id, siteId, pageId, pageSchema, updatedByUserId, createdAt, updatedAt, lastSavedAt
}

PageStub { id, title, slug }  // inside siteSchema.pages[] for v1 index
```

---

## Dependency map

```txt
Sprint 143: draft persistence architecture (done)
Sprint 144: auth + site ownership architecture (done)
Sprint 145: site + page draft data model (this doc)
Sprint 146: auth provider + session strategy (complete — see auth-provider-session-strategy-planning.md)
Sprint 147: draft save boundary planning (complete — see draft-save-boundary-planning.md)
Sprint 148: database and storage strategy (complete — see database-storage-strategy-planning.md)
Sprint 149: database schema architecture planning (complete — see database-schema-architecture-planning.md)
Sprint 150: Prisma schema scaffold (complete — see prisma-schema-scaffold-report.md)
Sprint 151: Prisma migration environment setup (recommended next)
Future:    validation architecture, publish
```

---

*Sprint 145 — planning only. No database, auth, save, or fake records implemented.*
