# Draft Persistence Architecture Planning

**Sprint 143 — durable planning.** Defines how AtlasFront should eventually persist editor drafts before any save, database, auth, or publish implementation. Current local draft: [`editable-text-panels-review-persistence-cutline.md`](editable-text-panels-review-persistence-cutline.md). Editable scaffold: [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md), [`editable-page-hero-panel-scaffold-report.md`](editable-page-hero-panel-scaffold-report.md).

Related: [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md), [`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md), [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md), [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md), [`gated-work-registry.md`](gated-work-registry.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **What should be saved first?** | **Page-level `PageSchema` draft snapshot** — matches today's `EditorDraftWorkspace` draft shape. |
| **Site-level save?** | **Planned** — editor already resolves full `SiteSchema` + selected page; first *implementation* may save one page at a time; site container is ownership boundary. |
| **Ownership?** | Draft belongs to **site** under **account** — page draft is scoped within site. |
| **Auth required for production save?** | **Yes** — no honest production persistence without site ownership. |
| **First save UX?** | **Manual save only** — no autosave in v1. |
| **Publish vs save?** | **Separate** — save draft ≠ publish; publish is gated. |
| **Sprint 143 implements anything?** | **No** — planning only. |
| **Recommended Sprint 144** | **Auth And Site Ownership Architecture Planning** |

---

## 1. Draft persistence purpose

### What persistence is for

Eventually:

```txt
User edits schema in /platform/editor
  → draft changes can be saved to durable storage
  → user can leave and return
  → preview renders saved draft (or in-progress client draft)
  → published site output remains separate
```

### What persistence is not (yet)

| Misleading implication | Guardrail |
| ---------------------- | --------- |
| Site is live / published | No — publish is separate |
| Autosave exists | No — manual save v1 |
| Account / database exists now | No — planning only |
| CMS is complete | No — hero/page-hero text only today |
| Schema-demo is saved state | No — dev proof bench |

**Verdict:** Persistence enables **honest saved working state** — not product completion.

---

## 2. Draft data shape

### Options evaluated

| Shape | Pros | Cons | Verdict |
| ----- | ---- | ---- | ------- |
| Whole `SiteSchema` draft | Matches navigation, multi-page | Larger payload; more merge complexity | **Phase 2** after page save proven |
| **`PageSchema` draft snapshot** | Matches `draftPage` today; minimal change | Multi-page edits need multiple records | **Chosen for v1 save** |
| Changed sections only | Smaller writes | Diverges from renderer input; merge logic | Defer |
| Patches / operations | Good for collaboration | Over-engineered for v1 | Defer |
| Field-level changes | Fine-grained | Form-engine territory | Defer |

### Chosen model (v1)

```txt
SiteDraft (ownership container — future)
  └── PageDraftRecord per pageId
        pageId: string          // PageSchema.id
        siteId: string          // SiteSchema.id
        draft: PageSchema       // full page snapshot — same shape as seed + edits
        savedAt: ISO timestamp
        revision?: number        // optional monotonic counter — not full history
```

### Why page-first

- `EditorDraftWorkspace` already holds **`PageSchema`** via `structuredClone(initialPage)`.
- `resolveEditorShellPagePreview` resolves **one selected page** + full site for tree/nav.
- Hero/page-hero edits mutate `page.sections[].props` — page snapshot captures all current editable fields.
- Site-level atomic save can wrap multiple page records later without changing `PageSchema` shape.

### Multi-page representation

| Today | Future persistence |
| ----- | ------------------ |
| Static `SiteSchema` seed with `pages[]` | Site owns collection of `PageDraftRecord` |
| `?page=` selects page | Same URL model; server loads saved draft for that pageId or seed fallback |
| One client `draftPage` | One active page draft in client; other pages loaded on navigation |

**Verdict:** Page-level snapshot first; site-level container for ownership and listing page drafts.

---

## 3. Ownership model

### Hierarchy (target)

```txt
Account / User
  └── Site (SiteSchema.id)
        └── PageDraft (PageSchema.id)
              └── (future) PublishedSnapshot
```

### Rules

| Question | Decision |
| -------- | -------- |
| Draft belongs to site? | **Yes** — site is the product unit |
| Draft belongs to page? | **Content scope** — one draft record per page within site |
| Draft belongs to user/account? | **Yes** — via site ownership |
| Anonymous drafts? | **No** for production — avoids untrusted/shared fake state |
| Real persistence without auth? | **No** — plan architecture now; implement save after ownership exists |

**Verdict:** **Site ownership under account** is the persistence prerequisite.

---

## 4. Auth / account dependency

### Can persistence be planned without auth?

**Plan:** Yes (this doc).  
**Implement production save:** No — not without site ownership.

### Dependency chain

```txt
Sprint 139–141: local client draft (done)
Sprint 143:     persistence architecture planning (this doc)
Sprint 144+:    auth + site ownership planning (recommended next)
Future:         draft save API + storage
Future:         publish (separate gate)
```

### Pre-auth dev scaffold

A **clearly labeled non-production** save boundary (e.g. dev-only API, file-backed stub) is acceptable **only** if:

- Explicitly not presented as accounts, publish, or live site
- Gated in docs and UI copy
- Not merged to production without auth

**Default recommendation:** Do **not** implement dev-only save in Sprint 144 — plan auth/ownership first to avoid fake product state.

---

## 5. Manual save vs autosave

| Option | Decision |
| ------ | -------- |
| **Manual save (v1)** | **Chosen** — explicit user action; clear mental model |
| Autosave | **Defer** — requires dirty-state, conflict recovery, offline, rate limits |
| Save section only | **Defer** — page snapshot is simpler |
| Save as version | **Defer** — versioning gate |

### Why manual first

- Matches honest copy transition: *temporary local draft* → *saved draft* on explicit action.
- Avoids fake “Draft synced” timestamps from silent writes.
- Dirty-state and navigation warnings can be designed around explicit save.

---

## 6. Dirty state / unsaved changes

### Definitions

| State | Meaning |
| ----- | ------- |
| **Seed** | Server/static default `PageSchema` |
| **Client draft** | In-memory `draftPage` in `EditorDraftWorkspace` |
| **Saved draft** | Last persisted `PageSchema` snapshot |
| **Dirty** | `draftPage` ≠ `lastSavedDraft` (deep compare or hash) |

### Planned UX (future implementation)

- Show **unsaved changes** indicator when client draft differs from last saved (or seed if never saved).
- **Navigation warning** when leaving page/site with dirty draft (browser/route guard).
- **Section change today:** remount resets client draft — acceptable without persistence.
- **After persistence:** retain **page-level** draft across section changes; reset page draft on page change or explicit discard (relax Sprint 139 key behavior when save exists).

### Dirty granularity (v1)

**Page-level** dirty flag — not field-level or section-level tracking initially.

---

## 7. Reset / revert behavior

| Action | v1 scope |
| ------ | -------- |
| Discard local unsaved changes | Revert client draft to last saved (or seed) |
| Reset page draft | Replace with seed default for that page |
| Revert to last saved | Load last `PageDraftRecord` |
| Revert to published | **Defer** — requires published snapshot |
| Version history / undo | **Defer** |

---

## 8. Draft / preview / published boundary

### Three states

```txt
┌─────────────┐     save      ┌─────────────┐    publish    ┌─────────────┐
│ Client draft│ ────────────► │ Saved draft │ ────────────► │  Published  │
│ (ephemeral) │               │ (durable)   │               │ (live output)│
└─────────────┘               └─────────────┘               └─────────────┘
       │                             │
       └──────── preview render ─────┘
              (SchemaPageRenderer)
```

| State | Today | Future |
| ----- | ----- | ------ |
| **Draft (client)** | `draftPage` in workspace | Same + sync from saved on load |
| **Preview** | Renders `draftPage` | Renders client draft or saved draft |
| **Saved draft** | Does not exist | Durable `PageSchema` snapshot |
| **Published** | Does not exist | Separate snapshot / generated output — gated |

### Clarifications

- Current editor preview = **local draft preview** — not published site.
- `/platform/schema-demo` = read-only seed inspection — not published output.
- Publish must **never** read unsaved client state directly — only saved draft (validated).

---

## 9. Server / client mutation boundary

### Current (Sprint 141)

```txt
Server: resolveEditorShellPagePreview() → seed PageSchema + SiteSchema
Client: EditorDraftWorkspace → draftPage state → preview
```

### Future save path (planned, not implemented)

```txt
Client: EditorDraftWorkspace (unchanged island)
  → user clicks Save (future)
  → POST full PageSchema draft JSON + siteId + pageId
Server:
  → authenticate session
  → authorize site ownership
  → validate shape (light) + store PageDraftRecord
  → return savedAt / revision
Client:
  → update lastSavedDraft baseline
  → clear dirty flag
```

### Decisions

| Question | Decision |
| -------- | -------- |
| Client sends full page draft? | **Yes** for v1 — matches renderer input |
| Server validates before save? | **Yes** — ownership + JSON schema shape; strict content validation optional for draft save |
| Server Actions vs API routes | **Defer choice** — either acceptable; API route may simplify testing |
| Client island remains editor? | **Yes** — do not move draft editing server-side |
| Parser vs save validation | Parser = render safety; save = separate validation tier (§10) |

---

## 10. Validation before save

### Current layers

| Layer | Role |
| ----- | ---- |
| Local field warnings | UX hints — empty title/description |
| `parseHeroSectionProps` / `parsePageHeroSectionProps` | Render safety — null → unsupported |
| Full schema validation | **Does not exist** |

### Planned tiers

| Tier | Draft save | Publish (future) |
| ---- | ---------- | ---------------- |
| JSON / shape valid | Required | Required |
| Ownership authorized | Required | Required |
| Required fields populated | **Warning allowed** | **Stricter** |
| URL / link format | Warn | Required where applicable |
| Repeatable structures | N/A until editable | Stricter |

**Verdict:** Draft save may persist **incomplete** work with warnings. Publish requires stricter validation — separate sprint ([`Draft Validation Architecture Planning`] future).

---

## 11. Storage / database boundary

### Plan concepts (no tool choice in Sprint 143)

| Concept | Purpose |
| ------- | ------- |
| `Site` | Ownership root |
| `PageDraft` | Serialized `PageSchema` JSON + metadata |
| `PublishedSnapshot` | Future — separate table/blob |

### Rules

- **Do not** add ORM/database packages until auth + ownership + save boundary sprints authorize implementation.
- Storage choice (Postgres, SQLite, blob store) deferred to implementation sprint **after** auth planning.
- Serialized form should be **`PageSchema`-compatible JSON** — same types as `src/platform/schema/page-schema.ts`.

---

## 12. Versioning / history boundary

| Capability | v1 | Later |
| ---------- | -- | ----- |
| Last saved draft only | **Yes** | — |
| Revision counter (monotonic) | Optional metadata | — |
| Manual snapshots | Defer | Maybe |
| Full history / undo / redo | Defer | Separate sprint |
| Collaboration / merge | Defer | Far future |

---

## 13. Publishing boundary

### Save ≠ publish

| Action | Effect |
| ------ | ------ |
| **Save draft** | Persist working `PageSchema` for return visits |
| **Publish** | Promote validated snapshot to live site output |

### Publish dependencies (all gated)

- Saved draft exists
- Auth + site ownership
- Stricter validation than draft save
- Route generation / deployment model ([`gated-work-registry.md`](gated-work-registry.md))
- Explicit product authorization

**Verdict:** Publish planning continues to be **separate** from draft save planning.

---

## 14. First persistence implementation slice (recommended)

Sprint 144 auth/site ownership planning is **complete** — see [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md).

Recommended sequence after Sprint 144:

1. **Sprint 145 — Site And Page Draft Data Model Planning** (next)
2. Auth provider + session implementation (when tasked)
3. **Page Draft Save Boundary Scaffold** (future implementation)
4. Save UI, validation architecture, publish (gated)

Rationale: ownership must be defined before honest save UI, API routes, or storage — Sprint 144 satisfied this planning gate.

---

## 15. Deferrals

| Item | Status |
| ---- | ------ |
| Save button / API implementation | Defer — after auth planning |
| Autosave | Defer |
| Auth / accounts / sessions | Defer — Sprint 144 planning **complete** |
| Database / ORM setup | Defer |
| Publish flow | Defer — gated |
| Version history / undo | Defer |
| Collaboration | Defer |
| Site-level atomic multi-page save | Defer — after page save |
| Patch/operation-based drafts | Defer |
| marketing-cta / FAQ / testimonials editing | Defer |
| localStorage / IndexedDB persistence | **Forbidden** — server-side draft only |
| Fake saved / published / account UI | **Forbidden** |

---

## Dependency map

```txt
Sprint 139–141: local client draft + hero/page-hero editable text
Sprint 142:     persistence cutline review
Sprint 143:     draft persistence architecture planning (this doc)
Sprint 144:     auth + site ownership planning (complete — see auth-site-ownership-architecture-planning.md)
Sprint 145:     site + page draft data model planning (complete — see site-page-draft-data-model-planning.md)
Sprint 146:     auth provider + session strategy (complete — see auth-provider-session-strategy-planning.md)
Sprint 147:     draft save boundary planning (complete — see draft-save-boundary-planning.md)
Sprint 148:     database and storage strategy (complete — see database-storage-strategy-planning.md)
Sprint 149:     database schema architecture planning (complete — see database-schema-architecture-planning.md)
Sprint 150:     Prisma schema scaffold (recommended next)
Future:         validation architecture, publish, route generation
```

---

## Recommended next sprint (post–Sprint 149)

**AtlasFront Sprint 150 — Prisma Schema Scaffold**

Schema architecture defined in [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md). Next: install Prisma, add `schema.prisma`, run initial migration — no Auth.js or save wiring yet.
