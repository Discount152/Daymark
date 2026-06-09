# Auth And Site Ownership Architecture Planning

**Sprint 144 — durable planning.** Defines the auth and site ownership architecture AtlasFront needs before honest draft persistence, save APIs, auth packages, or save UI. Draft shape prerequisite: [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md). Editable scaffold: [`editable-text-panels-review-persistence-cutline.md`](editable-text-panels-review-persistence-cutline.md).

Related: [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md), [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md), [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md), [`gated-work-registry.md`](gated-work-registry.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Who owns a draft?** | **User** owns **SiteRecord**; **PageDraftRecord** belongs to site + page |
| **Account vs User?** | **User owns sites directly** in v1 — separate Account entity deferred |
| **Teams/workspaces?** | **Deferred** — owner-only v1 |
| **Anonymous persisted drafts?** | **No** — local-only guest/demo until explicitly planned |
| **Production save without auth?** | **No** |
| **Auth provider now?** | **No** — provider/session choice deferred |
| **Current editor route?** | **`/platform/editor`** remains pre-auth static seed scaffold |
| **Future persisted editor?** | **`/app/sites/[siteId]/editor`** (or equivalent authenticated app route) |
| **SiteSchema vs ownership metadata?** | **Separate** — portable `SiteSchema` content vs `SiteRecord` ownership/storage fields |
| **Page ID scope?** | **Unique within site** — `(siteId, pageId)` composite key |
| **Save permission v1?** | **Owner-only** — collaborators/roles deferred |
| **Publish permission v1?** | **Owner-only** — separate from save; publish system deferred |
| **Sprint 144 implements anything?** | **No** — planning only |
| **Recommended Sprint 145** | **Site And Page Draft Data Model Planning** |

---

## 1. Auth / ownership purpose

### What auth and ownership must eventually provide

```txt
Authenticated user signs in
  → system knows which SiteRecords they own
  → editor loads owned site + page draft (or seed copy on first use)
  → user edits draft in client island
  → save verifies user owns site before writing PageDraftRecord
  → publish (future) verifies owner + stricter validation before PublishedSnapshot
```

### Questions auth/ownership must answer

| Question | Future answer |
| -------- | ------------- |
| Who is the user? | Authenticated identity (provider TBD) |
| Which sites does the user own? | `SiteRecord.ownerUserId` |
| Which pages belong to the site? | Pages referenced by site; drafts keyed by `(siteId, pageId)` |
| Who can edit drafts? | Site owner (v1) |
| Who can publish? | Site owner (v1) |

### What auth/ownership does not imply (now)

| Misleading implication | Guardrail |
| ---------------------- | --------- |
| Login exists | No — planning only |
| Database exists | No |
| Save button exists | No |
| `/platform/editor` is production | No — pre-auth scaffold |
| Teams/collaborators exist | No — deferred |

**Verdict:** Sprint 144 defines **who may eventually own and write** — not implementation.

---

## 2. Ownership hierarchy

### Target hierarchy

```txt
User
  └── SiteRecord (ownership + metadata)
        └── PageDraftRecord (per pageId)
              └── (future) PublishedSnapshotRecord
```

### Options evaluated

| Shape | Verdict |
| ----- | ------- |
| User → Site → PageDraft | **Chosen for v1** |
| Account → Site → PageDraft | Defer Account wrapper until billing/teams need it |
| Workspace/Team → Site | Defer |
| Tenant (multi-tenant SaaS row) | Defer — use `SiteRecord` + `ownerUserId` first |

### Rules

| Question | Decision |
| -------- | -------- |
| Is Account needed now? | **No** — User owns sites directly |
| Is Workspace/Team needed? | **Deferred** |
| Does site own pages? | **Yes** — site is the product unit |
| Does page own drafts? | **Content scope** — one draft record per page within site |
| Publish snapshot scope? | **Page-level first** (matches Sprint 143); site-level publish bundle later |

**Verdict:** Simple **User → Site → PageDraft** first; teams and Account entity later.

---

## 3. Site identity model

### Conceptual SiteRecord (persistence — future)

```txt
SiteRecord
  siteId: string              // stable id — may align with SiteSchema.id after onboarding copy
  ownerUserId: string         // authenticated user who owns the site
  name: string
  description?: string
  homePageId: string          // PageSchema.id within this site
  status: "draft" | "active"  // not "published" — publish is separate layer
  createdAt: ISO
  updatedAt: ISO
  // future: slug, customDomain — deferred
```

### SiteSchema vs SiteRecord

| Layer | Role |
| ----- | ---- |
| **`SiteSchema`** (today) | Portable content shape — `id`, `name`, `pages[]`, `navigation`, `metadata` |
| **`SiteSchemaDefault`** (today) | Static seed template — never mutated by users |
| **`SiteRecord`** (future) | Ownership + lifecycle metadata — who owns it, when created |
| **Page content** | Lives in `PageDraftRecord.draft` (`PageSchema` JSON) — not embedded in SiteRecord blob |

**Verdict:** Keep **`SiteSchema` portable**; ownership and lifecycle fields live in **`SiteRecord`** separately. Do not mix auth columns into schema types.

### Slug / domain / subdomain

| Topic | Decision |
| ----- | -------- |
| Site slug for URLs | Plan conceptually; **implement with route generation sprint** |
| Custom domain | **Deferred** |
| Subdomain per site | **Deferred** |

---

## 4. Page ownership model

### Relationship

```txt
SiteRecord (siteId)
  └── PageDraftRecord (pageId)
        draft: PageSchema   // full page snapshot — Sprint 143 decision
```

### Rules

| Question | Decision |
| -------- | -------- |
| Does PageSchema belong to a site? | **Yes** — via `PageDraftRecord.siteId` |
| Page ID unique globally? | **No** — unique **within site** `(siteId, pageId)` |
| Page slug persisted? | Inside `PageSchema.slug` in draft JSON |
| homePageId relation? | `SiteRecord.homePageId` points to a pageId that must exist in site's page drafts |
| Draft save granularity? | **One page at a time** (Sprint 143) |

### Editor resolution (today → future)

| Today | Future |
| ----- | ------ |
| `resolveEditorShellPagePreview(pageParam, sectionParam)` from static seed | Load `SiteRecord` + `PageDraftRecord` for authenticated `siteId` |
| `?page=` selects page within seed site | Same query model under `/app/sites/[siteId]/editor?page=` |

**Verdict:** Page drafts are **site-scoped**; v1 save targets **one page draft record** per save operation.

---

## 5. Draft permission model

### v1 permissions

| Action | Who (v1) |
| ------ | -------- |
| View editor for site | Site owner |
| Save page draft | Site owner |
| Publish (future) | Site owner |

### Deferred

| Capability | Status |
| ---------- | ------ |
| Collaborators (editor role) | Deferred |
| Viewer role | Deferred |
| Admin/support impersonation | Deferred |
| Team/workspace membership | Deferred |

**Verdict:** **Owner-only** editing and publishing for v1. Permission checks are a single rule: `session.userId === siteRecord.ownerUserId`.

---

## 6. Auth dependency boundary

### Can persistence be planned without auth provider?

**Plan architecture:** Yes (Sprint 143 + 144).  
**Implement production save:** No — requires authenticated identity + ownership check.

### Future auth constraints (provider-agnostic)

| Constraint | Why |
| ---------- | --- |
| Stable user id | Maps to `ownerUserId` |
| Server-verifiable session | Save/publish must not trust client-only identity |
| Works with Next.js App Router | Route handlers or server actions (choice deferred) |
| No fake anonymous persisted state | Honest product boundary |

### Provider choice

| Topic | Decision |
| ----- | -------- |
| next-auth / Clerk / Lucia / etc. | **Deferred** — Sprint 145+ or dedicated auth-provider sprint if needed |
| Session storage | **Deferred** |
| Middleware | **Deferred** |

### Route plan (from editor shell architecture)

| Route | Role |
| ----- | ---- |
| `/platform/editor` | **Pre-auth static seed scaffold** — current dev/product workspace |
| `/platform/schema-demo` | **Read-only dev proof bench** — unchanged |
| `/app/sites/[siteId]/editor` | **Future canonical authenticated editor** |

**Verdict:** Keep **`/platform/editor`** as pre-auth scaffold indefinitely for dev/static seeds. **Persisted editing** moves to authenticated app route when implemented.

---

## 7. Anonymous / guest draft policy

### Production persisted drafts

**No anonymous production persisted drafts.**

### Guest / demo behavior

| Mode | Allowed |
| ---- | ------- |
| `/platform/editor` local draft (today) | Yes — ephemeral client state only |
| Browser-only guest draft (future) | Possible later — **must not imply saved account** |
| Anonymous server-side draft storage | **No** |

**Verdict:** Guest editing remains **local-only** until an explicit guest/demo sprint plans otherwise. No shopping-cart drafts in the database.

---

## 8. Route boundary

### Current routes (preserved)

| Route | Purpose |
| ----- | ------- |
| `/platform/editor` | Static seed editor; local hero/page-hero draft |
| `/platform/schema-demo` | Read-only schema rendering proofs |

### Future routes (planned, not implemented)

| Route | Purpose |
| ----- | ------- |
| `/app/sites/[siteId]/editor` | Authenticated editor for owned site |
| `/app/sites/[siteId]/editor?page=&section=` | Same selection model as today |
| `/app/sites/[siteId]/pages/[pageId]/editor` | Optional explicit page path — **defer choice** until data model sprint |

### Questions resolved

| Question | Decision |
| -------- | -------- |
| Which route owns persisted editing? | **`/app/sites/[siteId]/editor`** (primary) |
| Does `/platform/editor` become production? | **No** — remains scaffold/dev |
| Relation between routes? | Shared render/panel modules; different data loaders (seed vs owned draft) |

---

## 9. Data model boundary

### Conceptual records

| Record | v1 needed? | Notes |
| ------ | ---------- | ----- |
| **User** | Yes (auth layer) | Id from auth provider — minimal profile deferred |
| **Account** | No | Defer until billing/teams |
| **SiteRecord** | Yes | Ownership + site metadata |
| **PageDraftRecord** | Yes | Full `PageSchema` JSON + `siteId` + `pageId` + timestamps |
| **PublishedSnapshotRecord** | No | Defer until publish planning |

### PageDraftRecord shape (aligns Sprint 143)

```txt
PageDraftRecord
  siteId: string
  pageId: string              // PageSchema.id
  ownerUserId: string         // denormalized from SiteRecord for quick authz — or join only
  draft: PageSchema            // full page snapshot
  savedAt: ISO
  revision?: number            // monotonic counter — not full history
```

### Database / ORM

**No database files, ORM packages, or migrations in Sprint 144.** Storage engine choice deferred to implementation sprint after data model planning.

---

## 10. Save authorization boundary

### Future save flow (conceptual)

```txt
Client POST full PageSchema draft JSON
  → server resolves session → userId
  → load SiteRecord by siteId
  → verify siteRecord.ownerUserId === userId
  → verify pageId belongs to site (known page list or existing draft)
  → validate draft shape (warnings OK for incomplete content — Sprint 143)
  → upsert PageDraftRecord
  → return savedAt + revision
```

### Failure cases

| Case | Response |
| ---- | -------- |
| Not authenticated | 401 |
| User does not own site | 403 |
| siteId/pageId mismatch | 404 or 400 |
| Site does not exist | 404 |

**Verdict:** Every save requires **authenticated user + ownership check + page belongs to site**. Site ID alone is never sufficient auth.

---

## 11. Publish authorization boundary

### Separate from save

| Topic | Decision |
| ----- | -------- |
| Save vs publish permission (v1) | Same owner — but **separate operations** |
| Publish stricter validation | Yes — future validation sprint |
| Publish route/system | **Deferred** |
| PublishedSnapshotRecord | **Deferred** |

**Verdict:** Publish is **owner-only** in v1 conceptually, but **not implemented** until save, validation, and route/output model exist.

---

## 12. Security / privacy boundary

| Expectation | Rule |
| ----------- | ---- |
| Draft privacy | Drafts visible only to site owner (v1) |
| Published output | Public when publish exists — separate from draft |
| Editor data loading | Server must not return another user's drafts |
| Site ID as auth | **Never** — always verify `ownerUserId` |
| Client trust | Client sends draft JSON; server re-validates ownership on every write |
| Read path | Loading editor for `siteId` requires same ownership check |

---

## 13. Migration from static seeds

### Onboarding flow (future)

```txt
User creates site (or picks template)
  → copy SiteSchemaDefault.site → new SiteRecord + PageDraftRecords
  → never mutate SITE_SCHEMA_DEFAULTS / seed files
  → editor loads copied drafts for owned siteId
  → /platform/editor continues using static seeds for dev
```

### Rules

| Rule | Why |
| ---- | --- |
| Defaults are templates | Seeds remain read-only reference |
| Copy on create | User edits affect owned records only |
| Seed IDs may inspire new site ids | But owned site gets its own stable `siteId` |
| schema-demo unchanged | Still reads static defaults |

**Verdict:** **Copy defaults into owned records** — never mutate seed defaults.

---

## 14. First implementation dependency chain

### Recommended sequence

```txt
Sprint 143: draft persistence architecture (done)
Sprint 144: auth + site ownership architecture (this doc)
Sprint 145: site + page draft data model planning (recommended next)
Future:    auth provider + session implementation (when tasked)
Future:    page draft save boundary scaffold
Future:    save UI (manual save)
Future:    draft validation architecture
Future:    publish planning + implementation
```

### Why data model before auth provider

Ownership hierarchy and authorization rules are now defined. **Concrete record shapes and API contracts** should be planned before choosing Clerk vs Auth.js vs custom — so auth implementation attaches to a known model.

### Why not dev-only save scaffold next

Sprint 143 rejected dev-only save without ownership. Sprint 144 confirms: **no fake accounts, no anonymous persisted drafts**. A save scaffold without auth would recreate the same hazard.

**Verdict:** **Sprint 145 — Site And Page Draft Data Model Planning** is the recommended next sprint.

---

## 15. Deferrals

| Topic | Status |
| ----- | ------ |
| Auth implementation | Deferred |
| Login/signup UI | Deferred |
| Sessions / middleware | Deferred |
| Database / ORM | Deferred |
| Save API / save button | Deferred |
| Autosave | Deferred |
| Publish | Deferred |
| Team roles / collaborators | Deferred |
| Billing | Deferred |
| Guest persisted drafts | Deferred |
| Domain routing / site generation | Deferred |
| CMS / admin / ecommerce | Deferred |
| Auth provider selection | Deferred (unless Sprint 145 concludes otherwise) |
| Workspace / Account entity | Deferred |

---

## Cross-reference: Sprint 143 persistence decisions (unchanged)

- Page-level `PageSchema` draft snapshot for v1 save
- Manual save first; autosave deferred
- Publish separate from save
- Client island remains editor surface
- No localStorage / IndexedDB

See [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md).

---

## Recommended next sprint (post–Sprint 146)

**AtlasFront Sprint 147 — Draft Save Boundary Planning**

Session strategy and Auth.js direction defined in [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md). Next: draft load/save HTTP contract planning.

---

*Sprint 144 — planning only. No auth, database, save, or fake state implemented.*
