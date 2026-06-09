# Owner Published Preview Planning

**Sprint 183 — durable planning; Sprint 184 — scaffold shipped.** Designs and implements the authenticated owner-only route that renders the **latest `PublishedSnapshot`** for an owned site — private preview of published output, **not** a public website. Evidence: [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md).

Prerequisites: [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md), [`publish-api-review-report.md`](publish-api-review-report.md), [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-06-08.md), [`publish-architecture-planning.md`](publish-architecture-planning.md), [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md).

Related: [`publish-api-architecture-planning.md`](publish-api-architecture-planning.md), [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Canonical owner preview route?** | **`/app/sites/[siteId]/published-preview`** |
| **Query params?** | **`?page=<pageId>`** optional — defaults to snapshot home page; matches persisted editor / schema-demo selection style |
| **Auth gate?** | Reuse **`requireSiteOwner(siteId, callbackUrl)`** — unsigned → `/sign-in?callbackUrl=...`; non-owner/missing → **`notFound()`** |
| **Data source?** | Latest **`PublishedSnapshot`** for `siteId` by `publishedAt desc` — **not** `PageDraft` |
| **Parse helpers?** | `parsePublishedSnapshotPayloadJson`, `listPublishedPagesInSiteOrder`, `getPublishedHomePage`, `getPublishedNavigationPages` |
| **Rendering?** | **`SchemaPageRenderer`** for page body; new **`OwnerPublishedPreviewShell`** (concept) wrapping snapshot site chrome — **not** `ReadOnlyEditorShell` |
| **Public exposure?** | **None** — private `/app` route; `robots: noindex`; honest copy |
| **Site.slug?** | **Not required** — `siteId` in URL only |
| **No snapshot?** | Honest empty state — no publish button in v1 |
| **Sprint 183 implements?** | **No** — planning only |
| **Sprint 184 implements?** | **Yes** — scaffold at `src/app/app/sites/[siteId]/published-preview/page.tsx` |
| **Sprint 185 review?** | **Yes** — [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md); healthy enough to build on |
| **Recommended Sprint 186** | **Publish UI Planning** |

---

## 1. Purpose

Publishing (Sprints 175–182) can write immutable `PublishedSnapshot` rows, but **nothing in the app renders them yet**. Owners need a **private, authenticated** way to see what their latest published snapshot looks like **before** public routes, `Site.slug`, SEO, or “your site is live” copy exist.

```txt
sign in → edit drafts → save → publish API → owner published preview → (later) public routes
```

**Critical distinction:**

| State | Meaning |
| ----- | ------- |
| `PublishedSnapshot` row in DB | Frozen published bundle exists |
| Owner preview route | Owner can **view** that bundle privately |
| Public website | Anonymous visitors at slug/domain URLs — **deferred** |

---

## 2. Current publish backend baseline (Sprint 183)

| Piece | Status |
| ----- | ------ |
| `PublishedSnapshot` model + migration | Shipped (Sprint 176) |
| `SiteStatus.PUBLISHED` | Shipped |
| `src/platform/publishing/` payload + JSON parsers | Shipped |
| `validatePublishReadiness()` + Vitest tests | Shipped (Sprints 178, 182) |
| `POST /api/sites/[siteId]/publish` | Shipped (Sprint 180); reviewed (Sprint 181) |
| Publish UI / button | **Does not exist** |
| Owner preview route | **Shipped (Sprint 184)** — `/app/sites/[siteId]/published-preview` |
| Public `/sites/*` routes | **Does not exist** |
| `Site.slug` column | **Does not exist** |

Sprint 181 caveat (carried forward): HTTP **200** on live publish route was not reliably captured; validation + transaction path verified. Owner preview scaffold should not depend on fixing that first.

---

## 3. Route boundary

### Canonical URL

```txt
/app/sites/[siteId]/published-preview
  ?page=<pageId>   optional — defaults to snapshot homePageId
```

### Why this path (not `/preview/published`)

- Matches Sprint 175 phased rollout table (`/app/sites/[siteId]/published-preview`).
- Parallel to existing **`/app/sites/[siteId]/editor`** — same `siteId` segment, different suffix.
- Stays under authenticated **`/app`** product namespace.
- No slug, no public URL shape.

### Route file (planned — not created in Sprint 183)

```txt
src/app/app/sites/[siteId]/published-preview/page.tsx
```

### Boundaries

| In scope (future) | Out of scope |
| ----------------- | ------------ |
| Owner session required | Anonymous access |
| `siteId` in path | `Site.slug` / custom domain |
| Read latest snapshot | Write drafts or publish |
| Render snapshot JSON | Load `PageDraft` for editing |
| Private app route | Public `/sites/[siteSlug]` |

### Surfaces that must **not** become owner preview

| Surface | Reason |
| ------- | ------ |
| `/platform/editor` | Local seed scaffold — no Prisma |
| `/platform/schema-demo` | Dev demo — static seeds |
| `POST /api/sites/.../publish` | API only — not a page renderer |

---

## 4. Auth and ownership

Reuse existing persisted-editor gate:

```typescript
// src/platform/editor/persisted-editor/require-site-owner.ts (existing)
requireSiteOwner(siteId, callbackUrl)
```

| Case | Behavior |
| ---- | -------- |
| Unsigned | `redirect(/sign-in?callbackUrl=...)` |
| Missing / non-owned `siteId` | `notFound()` — same convention as editor + publish API |
| Owned site | Proceed to snapshot load |

**Deferred:** team roles, shared preview, admin impersonation.

Callback URL should preserve `?page=` when present, mirroring editor `buildPersistedEditorCallbackPath` pattern.

---

## 5. Latest snapshot loading

After ownership is confirmed:

```typescript
const snapshot = await prisma.publishedSnapshot.findFirst({
  where: { siteId: site.id },
  orderBy: { publishedAt: "desc" },
  select: {
    id: true,
    siteId: true,
    siteSchema: true,
    pageSchemas: true,
    publishedAt: true,
    publishedByUserId: true,
    sourceDraftUpdatedAt: true,
  },
});
```

| Rule | Detail |
| ---- | ------ |
| Selection | **Latest** by `publishedAt desc` |
| Tie-break | If two rows share `publishedAt`, `createdAt desc` or `id desc` as secondary sort (implementation detail in Sprint 184) |
| History | Older snapshots remain append-only — **no version picker in v1** |
| Drafts | **Never** merged with snapshot at render time |

`Site.status === PUBLISHED` is informational only; preview should key off **snapshot row existence**, not status alone (a site could theoretically have snapshots while status is repaired later).

---

## 6. No-snapshot state

When `findFirst` returns `null`:

| Do | Don't |
| -- | ----- |
| Show honest empty state inside owned layout | `notFound()` the whole site |
| Copy: “No published snapshot yet.” | Imply public URL exists |
| Link back to editor (`/app/sites/[siteId]/editor`) | Add publish button (deferred) |
| Explain: publish via API / future publish UI | Redirect to public pages |

**Suggested empty-state copy:**

> **No published snapshot yet**  
> Save your drafts in the editor, then publish when ready. This preview will show your latest published snapshot privately — it is not a public website.

---

## 7. Snapshot JSON parsing

Use existing helpers from `src/platform/publishing/published-snapshot-json.ts`:

| Helper | Role |
| ------ | ---- |
| `parsePublishedSnapshotPayloadJson(siteSchema, pageSchemas)` | Full typed payload or `null` |
| `parsePublishedPageSchemasJson(pageSchemas)` | Page map only (if needed) |
| `listPublishedPagesInSiteOrder(payload)` | Ordered pages for nav |
| `getPublishedHomePage(payload)` | Default page |
| `getPublishedNavigationPages(payload)` | Nav-ordered pages from snapshot `siteSchema.navigation` |

**Invalid snapshot JSON** (parse returns `null`):

| Behavior | Rationale |
| -------- | --------- |
| Owner-facing error state — not `throw` / 500 crash | Data corruption should not take down the app shell |
| Message: “Published snapshot could not be loaded.” | Honest, non-technical |
| Optional dev-only snapshot id in copy | Debugging aid in development |
| **No auto-repair, no delete, no re-publish** | Repair tools deferred |

Publish validation already prevents new invalid snapshots; invalid rows would be legacy/corruption edge cases.

---

## 8. Rendering strategy

### Page body

Reuse **`SchemaPageRenderer`** (`src/platform/rendering/schema-page-renderer.tsx`):

- Input: `PageSchema` from `payload.pageSchemas[pageId]`
- Same registry path as editor preview and schema demo
- **No** `selectedSectionId` — not an editor; no `?section=` in v1 (defer section deep-link)

### Shell (new concept — Sprint 184)

Introduce **`OwnerPublishedPreviewShell`** (name TBD) — **not** `ReadOnlyEditorShell`:

| Reuse from `SchemaPreviewShell` | Omit from editor shell |
| ------------------------------- | ---------------------- |
| Site name / description header | Builder panels |
| Page nav links | Save draft / dirty state |
| Private chrome label | Layout tree / section selection |
| `data-schema-preview-shell` pattern optional | Editable hero workspace |

**Recommended chrome copy:**

- Label: **Owner preview · Published snapshot**
- Description: **Private preview of your latest published snapshot. This is not publicly available.**

### App chrome

Wrap in existing **`Container`** + `/app` layout patterns (same as editor page) — not full marketing site layout.

### Owner banner (recommended v1)

Top-of-page muted banner:

> You are viewing a **private published preview**. Visitors cannot see this URL. Public routes are not enabled yet.

`generateMetadata`: `robots: { index: false, follow: false }` — match editor page.

---

## 9. Page selection (v1)

**Recommended: Option B — `?page=<pageId>`**

| Option | Verdict |
| ------ | ------- |
| A — Home only | Too limiting for multi-page template sites |
| **B — `?page=` query** | **Recommended** — matches editor + schema-demo |
| C — `/published-preview/[pageId]` nested segment | Valid later; more route files; not needed for v1 |

### Resolution algorithm (planned)

```txt
1. Parse ?page= from searchParams
2. If absent → getPublishedHomePage(payload)
3. If present → payload.pageSchemas[pageId] or getPublishedPageById(...)
4. If invalid / missing → fall back to home with invalidPageMessage (SchemaPreviewShell pattern)
5. Never read PageDraft for page selection
```

**Do not** use `PageSchema.slug` as public URL in preview nav — links stay **`?page=<pageId>`** on the same private route.

---

## 10. Preview navigation

Navigation source: **`payload.siteSchema.navigation`** when present; else ordered list from `listPublishedPagesInSiteOrder`.

| Link target | Example |
| ----------- | ------- |
| Same route + `?page=` | `/app/sites/{siteId}/published-preview?page=page-lead-generation-home` |

| Rule | Detail |
| ---- | ------ |
| Use snapshot **page ids** | Not slugs as path segments |
| No public URLs | No `/sites/...` hrefs |
| No draft mutation | Read-only render |
| Invalid `?page=` | Fallback message + home render (same as schema demo invalid page) |

**Deferred:** `?section=`, keyboard nav polish, breadcrumbs, mobile drawer.

---

## 11. Preview copy / honesty

### Allowed

- Published preview
- Owner preview
- Published snapshot
- Last published at {time}
- Private preview
- Not publicly available

### Avoid (until public routes ship)

- Live site
- Public URL
- Share this site
- Visit live site
- Your site is live
- Published to the internet

### Relationship to `Site.status`

Display **Last published:** `{snapshot.publishedAt}` from snapshot row. `Site.status` badge optional — do not equate `PUBLISHED` with “on the internet.”

---

## 12. Relationship to publish UI (future)

Planned sequence:

```txt
Sprint 180  publish API (done)
Sprint 184  owner preview route (next implementation)
Sprint 186+ publish UI planning/scaffold (later)
Sprint later public routes + Site.slug
```

Future publish UI may link to **`/app/sites/[siteId]/published-preview`** after successful publish — **not in Sprint 184**.

Owner preview v1: **no publish button**, no “Publish again” CTA.

---

## 13. Relationship to public routes

| Dimension | Owner preview (v1) | Future public site |
| --------- | -------------------- | ------------------ |
| Auth | Required (owner) | Anonymous |
| URL key | `siteId` | `Site.slug` / domain |
| Route prefix | `/app/sites/...` | `/sites/[siteSlug]/...` |
| Data source | `PublishedSnapshot` | Latest snapshot (same JSON) |
| SEO / sitemap | No | Yes (later) |
| Indexing | `noindex` | Indexable (later) |

Keep implementations **separate** — public renderer must not be a “unauthenticated owner preview.”

---

## 14. Failure modes

| Failure | Planned behavior |
| ------- | ---------------- |
| Unauthenticated | Redirect to sign-in with `callbackUrl` |
| Non-owned / missing site | `notFound()` |
| Owned site, no snapshot | Empty state (§6) — **200** |
| Snapshot JSON invalid | Owner error state — **200**; no data mutation |
| Home page missing in payload | Error state (parse already fails — treat as invalid snapshot) |
| Selected `?page=` missing | Fallback to home + `invalidPageMessage` |
| Unknown section type at render | `UnsupportedSection` via `SchemaPageRenderer` (existing) |
| Unexpected server error | `error.tsx` boundary or generic message — no partial draft writes |

---

## 15. Explicit deferrals

- Owner preview **implementation** (Sprint 184)
- Publish UI / button
- Public `/sites` routes
- `Site.slug` column + migration
- Route generation / sitemap / robots for tenant sites
- Custom domains, SEO automation, analytics
- Snapshot version picker / rollback UI
- Retention policy / pruning
- Scheduled publishing, unpublish
- Preview share links (unlisted public)
- Team permissions, billing limits
- Editing inside preview (inline preview editing)
- `?section=` deep links
- Middleware route protection (stay per-route `requireSiteOwner`)
- Contact provider changes

---

## 16. Recommended architecture decision

**Recommended v1:** Create an authenticated owner preview route at **`/app/sites/[siteId]/published-preview`** that:

1. Calls **`requireSiteOwner`**
2. Loads the **latest `PublishedSnapshot`** (`publishedAt desc`)
3. Parses with **`parsePublishedSnapshotPayloadJson`**
4. Resolves page via **`?page=`** or home page helpers
5. Renders through **`SchemaPageRenderer`** inside a new **owner-preview shell** with private, honest copy
6. Never reads **`PageDraft`**, never exposes public URLs, never implies the site is live

**Recommended Sprint 184:** **Owner Published Preview Scaffold** — implement route + shell + empty/error states only.

**Not recommended next:** Publish UI, public routes, or `Site.slug`.

---

## 17. Planned module layout (Sprint 184 hint — not implemented)

```txt
src/app/app/sites/[siteId]/published-preview/page.tsx
src/platform/publishing/owner-preview/
  resolve-owner-published-preview.ts   # load snapshot + parse + page resolve
  owner-published-preview-shell.tsx    # private chrome + nav
```

Keep parsing in `src/platform/publishing/` — do not duplicate JSON guards.

---

*Planning doc version: Sprint 183. Aligns with Sprint 175 owner-preview-before-public-urls sequencing.*
