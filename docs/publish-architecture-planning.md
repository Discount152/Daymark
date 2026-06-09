# Publish Architecture Planning

**Sprint 175 — durable planning.** Defines how AtlasFront should publish saved drafts to visitor-facing output — after save + navigation safety review (Sprint 174) confirmed healthy enough to build on. **No implementation in Sprint 175.**

Prerequisites: [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md), [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md).

Related: [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Save draft means?** | Private owner working copy in `PageDraft.pageSchema` — not public |
| **Publish means?** | Intentional owner action copying **saved** drafts into immutable public snapshot |
| **Recommended v1 data model?** | **Site-level `PublishedSnapshot`** — one row per publish event; JSON bundle of `siteSchema` + all `pageSchemas` |
| **Publish from unsaved editor state?** | **Forbidden** — publish reads DB drafts only; optional future “save then publish” is explicit second step |
| **Future API?** | `POST /api/sites/[siteId]/publish` (plan only) |
| **Auth?** | Session user must own `Site.ownerUserId` |
| **Public routes v1?** | **Defer public URLs** — owner-only published preview first; then `/sites/[siteSlug]` |
| **Site slug?** | **Add `Site.slug` in future migration** — unique, set at onboarding or first publish |
| **Publish UI v1 placement?** | Persisted editor top bar + app site list status badge (future) |
| **After publish edits?** | `PageDraft` diverges privately; UI shows **Unpublished changes** (diff deferred) |
| **Failed publish?** | **No public output change** — transactional write |
| **Sprint 175 implements?** | **No** — planning only |
| **Sprint 176** | **PublishedSnapshot Data Model Scaffold** — shipped ([`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md)) |
| **Sprint 177** | **Publish Validation Architecture Planning** — shipped ([`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md)) |
| **Sprint 178** | **Publish Validation Scaffold** — shipped ([`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md)) |
| **Sprint 179** | **Publish API Architecture Planning** — shipped ([`publish-api-architecture-planning.md`](publish-api-architecture-planning.md)) |
| **Sprint 180** | **Publish API Scaffold** — shipped ([`publish-api-scaffold-report.md`](publish-api-scaffold-report.md)) |
| **Sprint 181** | **Publish API Review** — shipped ([`publish-api-review-report.md`](publish-api-review-report.md)) |
| **Sprint 182** | **Publish Validation Test Harness** — shipped ([`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md)) |
| **Sprint 183** | **Owner Published Preview Planning** — shipped ([`owner-published-preview-planning.md`](owner-published-preview-planning.md)) |
| **Sprint 184** | **Owner Published Preview Scaffold** — shipped ([`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md)) |
| **Sprint 185** | **Owner Published Preview Review** — shipped ([`owner-published-preview-review-report.md`](owner-published-preview-review-report.md)) |
| **Sprint 186** | **Publish UI Planning** — shipped ([`publish-ui-planning.md`](publish-ui-planning.md)) |
| **Sprint 187** | **Publish UI Scaffold** — shipped ([`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md)) |
| **Sprint 188** | **Publish UI Review** — shipped ([`publish-ui-review-report.md`](publish-ui-review-report.md)) |
| **Sprint 189** | **Public Route Model Planning** — shipped ([`public-route-model-planning.md`](public-route-model-planning.md)) |
| **Sprint 190** | **Site Slug Data Model Scaffold** — shipped ([`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md)) |
| **Recommended Sprint 191** | **Superseded for Daymark** — [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md); **Daymark Sprint 4** — Public Route Scaffold |

---

## 1. Purpose

Publishing closes the product loop begun at onboarding:

```txt
sign in → create site → edit drafts → save draft → publish → visitors see output
```

Today only the draft half exists. Publish must be designed as a **separate, intentional, validated** step — not a side effect of save.

---

## 2. Current baseline (verified Sprint 175)

### Live loop

```txt
sign in → /app → /app/sites/new → Site + PageDraft rows
→ /app/sites/[siteId]/editor → edit hero/page-hero → save draft → reload persists
```

### Prisma models (Sprint 176+)

| Model | Role |
| ----- | ---- |
| `User` | Auth identity |
| `Site` | Ownership shell; `siteSchema` JSON; `status` = `DRAFT` \| `PUBLISHED` \| `ARCHIVED` |
| `PageDraft` | Full `pageSchema` per `(siteId, pageId)` — private editing source |
| `PublishedSnapshot` | Frozen `siteSchema` + `pageSchemas` JSON bundle — **storage only** (Sprint 176 scaffold) |

### What does not exist yet

- Publish API or button
- Public site routes
- Route generation / sitemap for tenant sites
- `Site.slug` column (page slugs live inside `PageSchema` only)

---

## 3. Save draft vs publish boundary

| | Save draft | Publish |
| --- | --- | --- |
| **Audience** | Owner only | Visitors (future public routes) |
| **Storage** | `PageDraft` update | New `PublishedSnapshot` row |
| **Source** | Client `draftPage` via PUT | **Saved** `PageDraft` rows in DB |
| **Validation** | Schema-safe enough to store; warnings OK | Stricter visitor-readiness checks |
| **Incomplete content** | Allowed with warnings | **Blocked** or warned hard-fail |
| **Implied visibility** | Never public | Creates/updates public snapshot |
| **Editor local state** | Updates `lastSavedDraftPage` | **Does not** mutate client draft |
| **Frequency** | Many times while editing | Intentional milestone |

### Safest v1 publish trigger

**Publish reads saved drafts only.**

```txt
Owner clicks Publish (future)
→ server loads Site + all PageDraft rows
→ validates publish readiness
→ writes PublishedSnapshot in transaction
→ returns publishedAt + warnings
```

Optional later: **Save then publish** button that calls PUT then POST in sequence — not v1 requirement.

**Never:** publish from unsaved `draftPage` without persisting first.

---

## 4. Recommended v1 published data shape

### Chosen: Option A — site-level `PublishedSnapshot`

One publish operation produces **one snapshot row** containing everything needed to render the public site without joining live `PageDraft` rows.

```txt
PublishedSnapshot (planned — not in Prisma yet)
  id: string
  siteId: string
  siteSchema: Json              // portable SiteSchema at publish time
  pageSchemas: Json            // map pageId → PageSchema OR ordered array
  publishedAt: DateTime
  publishedByUserId: string
  sourceDraftUpdatedAt: DateTime?  // max(PageDraft.updatedAt) at publish — for "unpublished changes"
  status: "active"             // v1 only; superseded/history deferred
  createdAt: DateTime
```

### Why Option A (not B or C)

| Option | Verdict |
| ------ | ------- |
| **A — site bundle snapshot** | **Chosen** — atomic publish; simple public read path; matches onboarding copy model |
| B — per-page published rows | More joins; partial publish complexity; defer |
| C — hybrid | Unnecessary for v1 page count (2 seed pages) |

### Relation to `PageDraft`

- Publish **copies** draft JSON into snapshot — drafts remain editable independently.
- Next save after publish does **not** auto-update public output.
- Re-publish overwrites snapshot (v1 — no history table).

### `Site.status` evolution (planned)

| Status | Meaning |
| ------ | ------- |
| `DRAFT` | Never published (current default) |
| `PUBLISHED` | Has at least one `PublishedSnapshot`; may have newer drafts |
| `ARCHIVED` | Owner archived; public output removed or 404 (defer unpublish) |

Add `PUBLISHED` to `SiteStatus` enum in future migration sprint — not Sprint 175.

Optional: `Site.lastPublishedAt` denormalized for list badges — can derive from snapshot.

---

## 5. Ownership and authorization

| Rule | v1 |
| ---- | -- |
| User authenticated | Required |
| `session.user.id === Site.ownerUserId` | Required |
| Site exists | Required |
| All `PageDraft` rows belong to `siteId` | Verified by query scope |
| Team roles / shared editing | **Deferred** |
| Anonymous publish | **Forbidden** |
| Publish from `/platform/editor` | **Forbidden** — no `saveTarget`, no site ownership context |
| Publish from `/platform/schema-demo` | **Forbidden** |

Reuse `requireSiteOwner` pattern from draft save API and persisted editor.

---

## 6. Future publish API contract

**Route (plan only):** `POST /api/sites/[siteId]/publish`

**File (future):** `src/app/api/sites/[siteId]/publish/route.ts`

### Request

```txt
POST /api/sites/[siteId]/publish
Authorization: session cookie
Body (v1): {} or { acknowledgeWarnings?: boolean }
```

No `pageSchema` in body — server reads drafts from DB.

### Success response (conceptual)

```json
{
  "status": "published",
  "siteId": "…",
  "publishedAt": "ISO8601",
  "publishedByUserId": "…",
  "warnings": []
}
```

### Error responses (conceptual)

| Code | When |
| ---- | ---- |
| 401 | Unauthenticated |
| 404 | Site not found or not owned |
| 422 | Publish validation failed — list blocking issues |
| 500 | DB failure — no snapshot written |

### Transaction boundary

```txt
BEGIN
  validate drafts
  INSERT PublishedSnapshot (or UPDATE replacing active snapshot v1)
  UPDATE Site.status → PUBLISHED, lastPublishedAt
COMMIT
```

On any failure: **ROLLBACK** — public output unchanged.

---

## 7. Validation boundary

### Draft save validation (today)

- `pageSchema` parses as `PageSchema`
- `pageSchema.id === pageId`
- Content gaps → **warnings**, save still succeeds

### Publish validation (future — stricter)

| Check | Blocking? |
| ----- | --------- |
| Site exists with `homePageId` | Yes |
| Home page `PageDraft` exists | Yes |
| Every page in `siteSchema.pages` has `PageDraft` | Yes |
| Each `pageSchema` parses | Yes |
| Hero / page-hero `props.title` non-empty (trimmed) | Yes for pages that include those sections |
| Hero / page-hero `props.description` non-empty | Yes (same rule) |
| Unsupported section types present | **Allow render** — read-only sections from seed OK; only hero/page-hero are editable v1 |
| Empty eyebrow | OK (optional field) |
| Duplicate `pageSlug` within site | Yes |
| `Site.slug` present before public routes | Yes (when public routes ship) |
| External links valid | Defer v1 |
| SEO metadata complete | Warn only; safe defaults |

Publish validation runs in **server-only** module — not client-trusted.

---

## 8. Public route strategy

### Phased rollout (recommended)

| Phase | Route | Auth | Purpose |
| ----- | ----- | ---- | ------- |
| **1** | `/app/sites/[siteId]/published-preview` | Owner session | Prove snapshot render without public exposure |
| **2** | `/sites/[siteSlug]` | Public | Visitor home |
| **3** | `/sites/[siteSlug]/[pageSlug]` | Public | Visitor pages |

**Sprint 175 plans only — implements none.**

### Slug strategy

- Add `Site.slug` (unique, URL-safe) in future migration — assigned at onboarding from site name or explicit field.
- Page URLs use existing `PageSchema.slug`.
- Custom domains, `/u/[handle]/…`, sitemap, robots — **deferred**.

### Rendering path

Reuse `SchemaPageRenderer` + `SchemaPreviewShell` (without editor chrome) reading from `PublishedSnapshot` JSON — not from `PageDraft`.

---

## 9. Publish UI and copy boundary

### Future placement

| Surface | Element |
| ------- | ------- |
| Persisted editor top bar | **Publish** button (disabled when publish validation fails or while saving) |
| Persisted editor status | **Published · Last published at …** / **Unpublished changes** |
| `/app` site list | Badge: Draft / Published / Unpublished changes |

### Honest copy

| Use | Avoid |
| --- | ----- |
| Save draft | Live |
| Publish | Synced |
| Published | Autosaved |
| Unpublished changes | Published to the internet (unless public routes exist) |
| Last published at {time} | Your site is live (until public routes verified) |

Publish success message: **Published — visitors will see this version after public routes are enabled** (early phases) or **Published** once public routes ship.

---

## 10. Draft after publish

```txt
PublishedSnapshot  →  public render source (frozen until re-publish)
PageDraft rows     →  private working copies (continue to edit + save draft)
```

**Unpublished changes** (future UI):

- Conceptual: `max(PageDraft.updatedAt) > PublishedSnapshot.publishedAt` OR content hash mismatch.
- Full diff UI — **deferred**.
- Re-publish replaces snapshot from current saved drafts.

---

## 11. Failure modes

| Failure | Behavior |
| ------- | -------- |
| Auth failure | 401; no DB writes |
| Non-owned site | 404; no leak |
| Missing home draft | 422; no publish |
| Invalid schema | 422; no publish |
| Incomplete hero text | 422; no publish |
| DB write error | 500; transaction rolled back |
| Slug collision (future) | 422 before write |
| Unsupported section edited | N/A v1 — only hero/page-hero editable |

**Rule:** Failed publish never modifies `PublishedSnapshot` or public routes.

---

## 12. Explicit deferrals

- Publish implementation (API, button, routes)
- `PublishedSnapshot` Prisma model / migration
- `Site.slug` column
- Public `/sites/...` routes
- Route generation / static export
- Custom domains, sitemap, SEO automation, analytics
- Rollback, version history, scheduled publish, unpublish
- Share preview links (public unlisted)
- Team permissions, billing limits
- Save-then-publish combined button (optional later)
- Autosave, beforeunload, sign-out warnings
- New editable sections, layout/style editing, drag/drop
- `/platform/editor` publish or save-to-DB

---

## 13. Recommended implementation sequence

| Sprint | Scope |
| ------ | ----- |
| **176** | `PublishedSnapshot` Prisma model + migration + types (no API) |
| **177** | Publish validation module (server-only, testable) |
| **178** | `POST /api/sites/[siteId]/publish` API scaffold |
| **179** | Owner-only published preview route |
| **180** | Publish UI on persisted editor |
| **181+** | Public `/sites/[siteSlug]` routes |

Adjust numbers in backlog as needed — order matters more than exact sprint IDs.

---

## 14. Prerequisites before first publish code

- [x] Save draft API + UI (Sprints 169–170)
- [x] Navigation warning (Sprint 173)
- [x] Save + navigation safety review (Sprint 174)
- [x] Publish architecture plan (Sprint 175)
- [x] `PublishedSnapshot` model + migration + typed helpers (Sprint 176)
- [x] Publish validation architecture plan (Sprint 177)
- [x] Publish validation module (Sprint 178 scaffold)
- [x] Publish API scaffold (Sprint 180)
- [ ] Owner preview route before public URLs

---

## 15. Sprint 176 scaffold (shipped)

**`PublishedSnapshot`** Prisma model, `SiteStatus.PUBLISHED` enum value, migration `20260608150729_add_published_snapshot`, and pure helpers under `src/platform/publishing/`.

- **No rows written** — storage shape only; future publish API will insert snapshots.
- **`pageSchemas` shape:** `Record<string, PageSchema>` keyed by page id.
- **`sourceDraftUpdatedAt`** optional column for future "unpublished changes" detection.

Evidence: [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md).

---

## 16. Sprint 177 validation planning (shipped)

Server-side publish validation rules documented in [`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md). Future module: `src/platform/publishing/validation/`.

---

## 17. Sprint 178 validation scaffold (shipped)

`validatePublishReadiness()` at `src/platform/publishing/validation/` — evidence: [`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md).

---

## 18. Sprint 179 publish API planning (shipped)

[`publish-api-architecture-planning.md`](publish-api-architecture-planning.md).

---

## 19. Sprint 180 publish API (shipped)

[`publish-api-scaffold-report.md`](publish-api-scaffold-report.md).

---

## 20. Recommended Sprint 181

**AtlasFront Sprint 181 — Publish API Review**
