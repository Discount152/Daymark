# Draft Save Boundary Planning

**Sprint 147 — durable planning.** Defines the future draft save/load server boundary before save API, Auth.js, database, or save UI implementation. Prerequisites: [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md).

Related: [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md), [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`editable-text-panels-review-persistence-cutline.md`](editable-text-panels-review-persistence-cutline.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Save boundary shape?** | **Route Handler** — `PUT /api/sites/[siteId]/pages/[pageId]/draft` |
| **Why not Server Action v1?** | Explicit HTTP contract, easier to test, clear authz boundary; Server Actions deferred |
| **Request payload?** | Full **`PageSchema`** in body; `siteId`/`pageId` from URL params |
| **Response?** | `{ status, siteId, pageId, lastSavedAt, updatedByUserId, warnings? }` |
| **Auth?** | Auth.js `auth()` → internal `session.userId`; owner check on every write |
| **Validation?** | Shape + id match required; incomplete content allowed with **warnings** |
| **Dirty state?** | Client compares `draftPage` to `lastSavedDraftPage`; server returns `lastSavedAt` |
| **Conflict v1?** | Optional `clientLastKnownSavedAt` — soft check; full conflict resolution deferred |
| **Save UI location?** | Top bar on authenticated editor only — **not** `/platform/editor` |
| **Sprint 147 implements?** | **No** — planning only |
| **Recommended Sprint 148** | **Database And Storage Strategy Planning** — **complete** — see [`database-storage-strategy-planning.md`](database-storage-strategy-planning.md) |
| **Recommended Sprint 149** | **Database Schema Architecture Planning** — **complete** — see [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md) |
| **Recommended Sprint 150** | **Prisma Schema Scaffold** — **complete** — see [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) |
| **Recommended Sprint 151** | **Prisma Migration Environment Setup** — **complete** |
| **Recommended Sprint 168** | **Draft Save API Architecture Planning** — **complete** — see [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md) |
| **Recommended Sprint 169** | **Draft Save API Scaffold** — **complete** — see [`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md) |
| **Recommended Sprint 170** | **Editor Save UI** |

---

## 1. Save boundary purpose

### What the save boundary must eventually do

```txt
User edits draftPage in EditorDraftWorkspace (client island)
  → user clicks Save (manual, future)
  → PUT /api/sites/[siteId]/pages/[pageId]/draft
  → server: auth() → owner check → page belongs to site → validate → upsert PageDraftRecord
  → response: lastSavedAt, warnings
  → client updates lastSavedDraftPage; dirty state clears
```

### What it must not imply (now)

| Implication | Reality |
| ----------- | ------- |
| Save works today | No |
| Autosave | No — manual v1 |
| Published / live | No |
| `/platform/editor` saves | No — local-only scaffold |

**Verdict:** Defines **honest manual save contract** for one page draft at a time.

---

## 2. Route / server boundary options

| Option | Pros | Cons | Verdict |
| ------ | ---- | ---- | ------- |
| **`PUT /api/sites/[siteId]/pages/[pageId]/draft`** | Clear REST shape; Auth.js in Route Handler; testable with HTTP | Extra route file | **Chosen v1** |
| Server Action | Colocated with RSC | Opaque contract; harder to document/test | Defer |
| RPC helper | Flexible | Premature abstraction | Defer |

### Load boundary (companion — plan only)

| Operation | Route (future) |
| --------- | -------------- |
| GET page draft | `GET /api/sites/[siteId]/pages/[pageId]/draft` |
| GET site + page list | `GET /api/sites/[siteId]` or server loader in RSC |

Save sprint focuses on **PUT**; load uses same authz rules.

**Verdict:** **App Router Route Handler** under `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts` — **not implemented in Sprint 147**.

---

## 3. Future save request shape

### HTTP

```http
PUT /api/sites/[siteId]/pages/[pageId]/draft
Content-Type: application/json
Cookie: session (Auth.js)
```

### Body

```typescript
// Planning-only types — not in src/ yet
type SavePageDraftRequest = {
  pageSchema: PageSchema;              // full snapshot from client draftPage
  clientLastKnownSavedAt?: string;     // ISO8601 — optional conflict hint v1
};
```

### Rules

| Question | Decision |
| -------- | -------- |
| siteId/pageId in URL vs body? | **URL params** — body does not repeat them |
| Full PageSchema? | **Yes** — matches Sprint 143/145 |
| Section patches? | **No** — deferred |
| pageSchema.id must match pageId? | **Yes** — reject mismatch with 400 |

---

## 4. Future save response shape

### Success (200)

```typescript
type SavePageDraftSuccess = {
  status: "saved";
  siteId: string;
  pageId: string;
  lastSavedAt: string;           // ISO8601
  updatedByUserId: string;
  warnings?: DraftValidationWarning[];
};

type DraftValidationWarning = {
  code: string;                // e.g. "empty_required_title"
  message: string;
  path?: string;               // e.g. "sections[0].props.title"
};
```

### Errors

| HTTP | Code | When |
| ---- | ---- | ---- |
| 401 | `unauthenticated` | No session |
| 403 | `forbidden` | Session user does not own site |
| 404 | `site_not_found` | siteId unknown (or hidden as 404) |
| 404 | `page_not_found` | pageId not in site |
| 400 | `invalid_payload` | Malformed JSON, schema shape fail, id mismatch |
| 409 | `conflict` | Optional — clientLastKnownSavedAt stale (v2) |
| 500 | `server_error` | Unexpected failure |

**Verdict:** Success always includes **`lastSavedAt`** for dirty-state reset.

---

## 5. Authorization flow

```txt
1. session = await auth()
2. if !session?.userId → 401 unauthenticated
3. site = load SiteRecord(siteId)
4. if !site → 404 site_not_found
5. if site.ownerUserId !== session.userId → 403 forbidden
6. if pageId not in site.siteSchema.pages AND no existing PageDraftRecord → 404 page_not_found
7. proceed to validation + upsert
```

**Never:** trust `ownerUserId` from client body.

---

## 6. Page belongs to site check

| Check | Required |
| ----- | -------- |
| `siteId` resolves to SiteRecord | Yes |
| `pageId` in `siteRecord.siteSchema.pages[].id` | Yes (stub list) |
| Existing PageDraftRecord for `(siteId, pageId)` | Upsert target |

If stub list and draft record disagree (data corruption), **prefer stub list as source of truth**; log server-side in implementation.

---

## 7. Validation boundary

### Minimum save validation (future)

| Check | Fail save? |
| ----- | ---------- |
| Valid JSON + object shape | Yes — 400 |
| `pageSchema.id === pageId` | Yes — 400 |
| `pageSchema.sections` is array | Yes — 400 |
| Required text fields empty (hero title, etc.) | **No** — warning only |
| Unknown section types | Warning (parser may fallback at render) |
| Layout integrity | Warning — defer strict rules |

### Publish vs save

| Stage | Strictness |
| ----- | ---------- |
| Draft save | Permissive + warnings |
| Publish (future) | Stricter — separate sprint |

Aligns with Sprint 143 and local editable panel warnings today.

---

## 8. Dirty state contract

### Before save exists (today)

- `draftPage` in `useState`; remount on page/section change
- No `lastSavedDraftPage`
- No dirty indicator

### After save exists (future)

```txt
On load:
  lastSavedDraftPage = pageDraftRecord.pageSchema (clone)
  draftPage = clone(lastSavedDraftPage)

On edit:
  isDirty = !deepEqual(draftPage, lastSavedDraftPage)

On successful save:
  lastSavedDraftPage = clone(response.pageSchema or draftPage sent)
  lastSavedAt = response.lastSavedAt
  isDirty = false
```

| Question | Decision |
| -------- | -------- |
| Section change reset after save? | **May relax** — warn if dirty before navigate |
| Compare client-side? | **Yes** — server does not push dirty flag |

---

## 9. Conflict / revision boundary

| Strategy | v1 |
| -------- | -- |
| No conflict check | Acceptable |
| `clientLastKnownSavedAt` mismatch → 409 | Optional v2 |
| Revision counter / etag | Defer |
| Merge / collaboration | Defer |

**Verdict:** **`lastSavedAt` returned on save**; optional stale check deferred.

---

## 10. Save UI boundary

### Allowed future UI (authenticated editor only)

| State | Copy (example) |
| ----- | -------------- |
| Dirty | "Unsaved changes" |
| In flight | "Saving…" |
| Success | "Saved at {time}" |
| Failure | "Save failed — try again" |
| Never saved | "Not saved" |

### Forbidden until real save + auth + persistence

- "Autosaved"
- "Published" / "Live"
- Fake green check on `/platform/editor`

Save control: **editor top bar** (future authenticated shell), not schema-demo.

---

## 11. Error handling boundary

| Error | Keep local draft? | User action |
| ----- | ----------------- | ----------- |
| 401 | Yes | Redirect to login |
| 403 | Yes | Show access error |
| 404 | Yes | Show not found |
| 400 | Yes | Show validation message |
| 409 | Yes | Offer reload or overwrite (v2) |
| Network/500 | Yes | Retry save |

**Never discard client draft on failed save.**

---

## 12. Client integration boundary

### EditorDraftWorkspace (future props extension — plan only)

```typescript
// Future — not implemented
type EditorDraftWorkspaceProps = {
  // ... existing props ...
  initialLastSavedAt?: string | null;
  onSaveRequest?: (draftPage: PageSchema) => Promise<SavePageDraftSuccess>;
};
```

| Question | Decision |
| -------- | -------- |
| Save in workspace or parent? | **Parent/route** owns save handler; workspace exposes dirty + draft |
| Save button in workspace? | **No** — top bar orchestration |
| `/platform/editor` save? | **Never** |

Today’s props unchanged in Sprint 147.

---

## 13. `/platform/editor` vs `/app/sites/[siteId]/editor`

| Route | Save | Data | Auth |
| ----- | ---- | ---- | ---- |
| `/platform/editor` | **None** | Static seed | None |
| `/platform/schema-demo` | **None** | Static seed | None |
| `/app/sites/[siteId]/editor` | **PUT draft API** | SiteRecord + PageDraftRecord | Required |

Shared: `EditorDraftWorkspace`, `SchemaPageRenderer`, editable panels, selection URL model.

---

## 14. Save boundary implementation dependencies

```txt
1. Database And Storage Strategy (Sprint 148 — complete)
2. Database Schema Architecture Planning (Sprint 149 — complete)
3. Prisma Schema Scaffold (Sprint 150 — complete)
4. Prisma Migration Environment Setup (Sprint 151 recommended)
5. SiteRecord / PageDraftRecord persistence layer
6. Auth Foundation Scaffold (Auth.js + UserRecord)
7. Persisted editor route (/app/sites/[siteId]/editor)
8. Schema validation helpers (minimal)
9. Save Route Handler implementation
10. Save UI in authenticated top bar
```

Cannot implement save honestly before **storage + auth + authenticated route**.

---

## 15. First future implementation slice

**Recommended: AtlasFront Sprint 151 — Prisma Migration Environment Setup**

Prisma schema scaffold complete (Sprint 150). Next: configure Postgres and run initial migration before Auth Foundation.

| Alternative | Why not first |
| ----------- | ------------- |
| Auth Foundation Scaffold | Needs schema.prisma table shapes first |
| Persisted Editor Route | Needs data loaders + auth |
| Draft Validation Architecture | Can follow schema + first save scaffold |

---

## 16. Deferrals

| Topic | Status |
| ----- | ------ |
| Save Route Handler implementation | Deferred |
| Save button / UI | Deferred |
| Autosave | Deferred |
| GET load API | Deferred (plan companion to PUT) |
| Auth.js install | Deferred |
| Database / ORM | Deferred |
| Publish | Deferred |
| Conflict resolution | Deferred |
| Version history / undo | Deferred |
| Server Actions for save | Deferred |
| localStorage / IndexedDB | **Forbidden** |
| Fake saved state | **Forbidden** |

---

## Cross-reference: prior sprint decisions (unchanged)

- Page-level `PageSchema` snapshot manual save (Sprint 143)
- User → SiteRecord → PageDraftRecord ownership (Sprint 144)
- Record shapes and load contract (Sprint 145)
- Auth.js direction, `session.userId` (Sprint 146)

---

*Sprint 147 — planning only. No save API, auth, database, or fake state implemented.*
