# Public Route Model Planning

**Sprint 189 — durable planning.** Designs how AtlasFront will eventually expose **published snapshots** to anonymous visitors via public routes — after the private publish chain (save → publish snapshot → owner preview) shipped and reviewed in Sprints 175–188. **No implementation in Sprint 189.**

**Product naming context:** Atlas = umbrella; AtlasFront = framework/developer layer; **Daymark** = temporary placeholder for the self-service builder/product layer (not final branding).

Prerequisites: [`publish-ui-review-report.md`](publish-ui-review-report.md), [`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md), [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md), [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md), [`publish-api-review-report.md`](publish-api-review-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md).

Related: [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md), [`core-boundary.md`](core-boundary.md), [`public-usage-matrix.md`](public-usage-matrix.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **v1 public route shape?** | **`/sites/[siteSlug]`** (home) and **`/sites/[siteSlug]/[pageSlug]`** (non-home pages) |
| **Add `Site.slug`?** | **Yes — future migration** — globally unique `String` on `Site`; not in Sprint 189 |
| **Public data source?** | **Latest `PublishedSnapshot` only** — never `PageDraft`, never request JSON |
| **Public availability gate?** | **`Site.status = PUBLISHED`** **and** latest valid snapshot exists — else **404** |
| **Page routing?** | Resolve **`PageSchema.slug`** from snapshot; home at site root only |
| **Duplicate page slugs?** | **Blocked at publish** — `duplicate_page_slug` blocker already in `validate-publish-site.ts` |
| **Public rendering?** | Reuse **`parsePublishedSnapshotPayloadJson`** + **`SchemaPageRenderer`**; new **public site shell** (no owner banner) |
| **Owner preview after public routes?** | **Keep both** — owner preview stays private `/app/...` by `siteId` |
| **Publish UI copy now?** | **Unchanged** — “Published snapshot created” + private preview link |
| **Public/live copy transition?** | Only after public route review pass — Sprint 5+ QA |
| **Sprint 189 implements?** | **No** — planning only |
| **Sprint 190 slug scaffold?** | **Yes** — [`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md) |
| **Daymark Sprint 4 public routes?** | **Shipped** — [`sprint-004-public-route-scaffold-report.md`](sprint-004-public-route-scaffold-report.md) |
| **Preview / export reframe (Sprint 9+)?** | **Partial supersession** — [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md). `/sites/*` = **site preview inside Daymark**, not final hosted website. URLs unchanged until later sprints. |

---

## 1. Purpose

The private publish chain is complete:

```txt
persisted editor → Save draft → Publish snapshot → PublishedSnapshot row → private owner preview
```

Sprint 189 plans the **next layer**: how anonymous visitors will eventually read published output.

**Critical distinction (carry everywhere):**

| State | Meaning |
| ----- | ------- |
| `PublishedSnapshot` row created | Frozen bundle exists — **not** “website is live” |
| `Site.status = PUBLISHED` | At least one successful publish occurred — **not** “publicly reachable” until public routes exist |
| Owner preview | Authenticated private view by `siteId` |
| Public website | Anonymous slug-based routes — **planned here, not built** |

```txt
(later) public visitor → /sites/[siteSlug] → latest PublishedSnapshot → SchemaPageRenderer
```

---

## 2. Current baseline (Sprint 189)

| Piece | Status |
| ----- | ------ |
| `PublishedSnapshot` model + JSON parsers | Shipped (Sprint 176+) |
| `validatePublishReadiness()` + 11 Vitest tests | Shipped (Sprints 178, 182) |
| `POST /api/sites/[siteId]/publish` | Shipped (Sprint 180); reviewed (Sprint 181) |
| Publish UI (`EditorPublishControl`) | Shipped (Sprint 187); reviewed (Sprint 188) |
| Owner preview `/app/sites/[siteId]/published-preview` | Shipped (Sprint 184); reviewed (Sprint 185) |
| Public `/sites/[tenantSlug]` routes | **Does not exist** |
| `Site.slug` column | **Does not exist** |
| Route generation / tenant sitemap | **Does not exist** |
| Public/live launch copy in publish UI | **Does not exist** |

### Existing primitives to reuse (no changes in Sprint 189)

| Primitive | Location | Public route use |
| --------- | -------- | ---------------- |
| `parsePublishedSnapshotPayloadJson` | `published-snapshot-json.ts` | Parse snapshot row |
| `getPublishedHomePage` | `published-snapshot-payload.ts` | Home page resolution |
| `getPublishedPageById` | `published-snapshot-payload.ts` | Internal id lookup |
| `getPublishedNavigationPages` | `published-snapshot-payload.ts` | Nav item → page list |
| `listPublishedPagesInSiteOrder` | `published-snapshot-json.ts` | Sitemap later |
| `SchemaPageRenderer` | `src/platform/rendering/` | Page body |
| `SchemaPreviewShell` | `src/platform/rendering/` | Chrome candidate — public variant needs slug nav |

Owner preview today selects pages via **`?page=<pageId>`** (not slug). Public routes will use **path segments with `PageSchema.slug`**.

---

## 3. Public route shape (v1)

### Options evaluated

| Option | Shape | Pros | Cons |
| ------ | ----- | ---- | ---- |
| **A — Atlas-hosted site routes** | `/sites/[siteSlug]`, `/sites/[siteSlug]/[pageSlug]` | Matches Sprint 175 phased table; clear Daymark product URL; separates tenant sites from marketing `/services/[slug]` | Requires globally unique `Site.slug`; `/sites` segment is product namespace |
| **B — Short prefix** | `/p/[siteSlug]`, `/p/[siteSlug]/[pageSlug]` | Shorter URLs | Less self-explanatory; new namespace to document |
| **C — Owner namespaced** | `/u/[ownerHandle]/[siteSlug]/...` | Multi-site per owner without global slug collision | Needs `ownerHandle`; longer URLs; not in current schema |
| **D — Custom domains first** | `customer-domain.com` | Production-grade for agencies | DNS/SSL complexity; premature before slug routing works |

### Recommended v1: **Option A**

```txt
Home page:
  /sites/[siteSlug]

Non-home pages:
  /sites/[siteSlug]/[pageSlug]
```

**Rationale:**

- Aligns with [`publish-architecture-planning.md`](publish-architecture-planning.md) deferred public URL table.
- Keeps tenant sites under a single predictable Daymark product namespace (`/sites/...`).
- Marketing site already uses `/services/[slug]` for AtlasFront services — tenant `/sites/[siteSlug]` avoids collision with framework marketing routes.
- Custom domains (Option D) remain a **later layer** mapped onto the same slug/snapshot resolver.

### Planned route files (future — not created in Sprint 189)

```txt
src/app/sites/[siteSlug]/page.tsx              → home (snapshot home page)
src/app/sites/[siteSlug]/[pageSlug]/page.tsx   → non-home pages
```

**Not in v1:** catch-all custom domains, `generateStaticParams` for all tenants, ISR, edge middleware tenant routing.

### Home page path rule

- **`/sites/[siteSlug]`** always renders the snapshot **home page** (`siteSchema.homePageId`).
- **`/sites/[siteSlug]/[pageSlug]`** resolves non-home pages by slug.
- If `[pageSlug]` equals the home page’s `PageSchema.slug`, **redirect (308) to `/sites/[siteSlug]`** in v1 — avoids duplicate canonical URLs. Redirect implementation deferred to scaffold sprint.

---

## 4. `Site.slug` data model (planned)

### Future schema addition (not in Sprint 189)

```prisma
// Planned — illustrative only; do not apply in Sprint 189
model Site {
  // ...existing fields...
  slug String @unique
}
```

### v1 slug policy

| Question | Decision |
| -------- | -------- |
| **Globally unique in v1?** | **Yes** — simplest lookup for `/sites/[siteSlug]` |
| **Workspace-scoped uniqueness later?** | **Defer** — when teams/workspaces ship, may move to `@@unique([workspaceId, slug])` |
| **Mutable?** | **Yes eventually** — owner-editable slug UI deferred; v1 scaffold may generate once at create |
| **Slug change breaks old URLs?** | **Yes in v1** — redirects from old slugs **deferred** |
| **Generated at `/app/sites/new`?** | **Yes** — derive from site name with collision suffix (`-2`, `-3`) |
| **Owner edit slug later?** | **Deferred** — dedicated settings sprint |
| **Format** | Lowercase **kebab-case**; `a-z`, `0-9`, hyphens; 3–48 chars; no leading/trailing hyphen |

### Slug generation (future)

```txt
"My Bakery!" → my-bakery
collision    → my-bakery-2
```

Use shared `slugifySiteName()` + `ensureUniqueSiteSlug()` helpers in `src/platform/publishing/` or `src/platform/sites/` (location TBD at scaffold).

### Reserved slugs (route collision)

Because public namespace is `/sites/[siteSlug]`, reserve slugs that collide with app/infrastructure paths or create confusion:

```txt
app, api, platform, sign-in, sites, admin, new, contact, privacy, terms,
robots.txt, sitemap.xml, _next, favicon.ico, about, services, gallery, faq,
team, testimonials, recipes, editor, published-preview
```

Reserved-word validation runs at **site create** and **slug edit** (future). Not implemented in Sprint 189.

---

## 5. Page public slugs

### Source of truth

Public page routes resolve **`PageSchema.slug`** from the **latest published snapshot** — not from live `PageDraft`.

Page slugs already exist inside `PageSchema` JSON (stubs in `SiteSchema.pages` + full `PageDraft.pageSchema`).

### Routing rules

| Route | Resolves to |
| ----- | ----------- |
| `/sites/[siteSlug]` | Home page (`siteSchema.homePageId`) |
| `/sites/[siteSlug]/[pageSlug]` | First snapshot page where `page.slug === pageSlug` (trimmed, case-sensitive match on stored slug) |

### Future helper (planned)

```ts
getPublishedPageBySlug(payload, pageSlug): PageSchema | null
```

Walk `payload.pageSchemas` values; match `slug.trim()`. Publish validation already ensures slugs are non-empty for validated pages and **unique within site** (`duplicate_page_slug` blocker in `validate-publish-site.ts`).

### Slug change after publish

| Event | Public behavior |
| ----- | --------------- |
| Owner edits page slug in draft, does not publish | Public route still serves **old slug** from latest snapshot |
| Owner publishes again | New snapshot updates public slugs |
| Old slug URL after republish | **404** in v1 (no redirect map) |

### Home page slug

Home may have `slug: "home"` in schema. Public home URL remains **`/sites/[siteSlug]`** only — not `/sites/[siteSlug]/home` as canonical (redirect if requested).

---

## 6. Public route data source (non-negotiable)

Public routes **must**:

| Rule | Rationale |
| ---- | --------- |
| Read **`PublishedSnapshot` only** | Immutable public contract |
| Never read **`PageDraft`** | Drafts are private working copies |
| Never trust request-body JSON | No on-demand publish/render |
| Never publish on page view | Publish stays `POST /api/sites/.../publish` |
| Never mutate data on GET | Read-only visitor path |
| Select **latest** snapshot | `orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }]` — same as owner preview |

Mirror owner preview lookup in `published-preview/page.tsx`, but resolve site by **`Site.slug`** instead of `siteId`, and **skip auth**.

---

## 7. Latest snapshot selection

### Recommended v1 gate

Public route serves content **only when all are true**:

1. `Site` row exists for `slug`
2. `Site.status === PUBLISHED`
3. Latest `PublishedSnapshot` exists for `siteId`
4. `parsePublishedSnapshotPayloadJson` succeeds
5. Home page resolves in payload

If **any** step fails → **`notFound()`** (404). No distinction between “unpublished” and “missing” for anonymous visitors.

### `Site.status` vs snapshot presence

| Scenario | Public behavior | Owner preview behavior |
| -------- | --------------- | ---------------------- |
| Unknown slug | 404 | N/A |
| `DRAFT`, no snapshot | 404 | Empty state |
| `DRAFT`, snapshot exists (stale edge) | **404** — status gate | Shows snapshot (owner repair context) |
| `PUBLISHED`, no snapshot | 404 | Empty state |
| `PUBLISHED`, invalid snapshot JSON | 404 | Error state with snapshot id |
| `PUBLISHED`, valid snapshot | **200** render | Ready state |

**Decision:** `Site.status = PUBLISHED` **and** valid latest snapshot are **both required** for public access. Status alone is insufficient; snapshot alone without `PUBLISHED` is treated as unavailable publicly (future `unpublish` sprint may set `DRAFT` to hide public output without deleting snapshots).

---

## 8. Unpublished / missing / invalid behavior

### Public (anonymous)

| Condition | HTTP | Body |
| --------- | ---- | ---- |
| Unknown `siteSlug` | 404 | Generic not found |
| Site exists, `DRAFT` | 404 | Same — no “unpublished” leak |
| `PUBLISHED`, no snapshot | 404 | Same |
| Invalid snapshot JSON | 404 | Same — no internal repair UI |
| Unknown `pageSlug` | 404 | No fallback to home (stricter than owner preview) |
| Render throw | 500 or safe 404 | Prefer logged 500 with generic page in production |

**Do not expose:** owner user id, `siteId`, validation issue codes, snapshot ids, or “publish again” hints on public routes.

### Owner preview (unchanged)

Keeps empathetic empty/error states, snapshot ids for repair, fallback to home on bad `?page=` param.

---

## 9. Public rendering strategy

### Pipeline (planned)

```txt
GET /sites/[siteSlug](/[pageSlug])
  → prisma.site.findUnique({ where: { slug } })
  → gate: status === PUBLISHED
  → prisma.publishedSnapshot.findFirst({ siteId, orderBy publishedAt desc })
  → parsePublishedSnapshotPayloadJson
  → resolve page (home or by slug)
  → PublicSiteShell + SchemaPageRenderer
```

### Shell differences

| Aspect | Owner preview | Public site (planned) |
| ------ | ------------- | --------------------- |
| Auth | Required | None |
| URL key | `siteId` | `siteSlug` |
| Banner | “Private owner preview” | **None** |
| Editor link | Yes | **No** |
| Page nav links | `?page=<pageId>` on preview path | `/sites/[siteSlug]/[pageSlug]` |
| `robots` | `noindex` | `index` allowed (v1 minimal) |
| Chrome label | “Published preview · Owner preview” | Site name from `SiteSchema` only |

### Reuse plan

- **Page body:** `SchemaPageRenderer` — unchanged.
- **Chrome:** New `PublicSiteShell` (concept) wrapping `SchemaPreviewShell` with `pageNavBasePath=/sites/${siteSlug}`, `showPageNav=true`, slug-based nav hrefs — or extend `SchemaPreviewShell` with `navMode: 'slug' | 'pageId'`.
- **Do not reuse** `OwnerPublishedPreviewShell` directly — it encodes private copy and editor links.

### Section render errors

Unknown section types: publish validation should block before snapshot; if snapshot is corrupt, public route → 404 (same as invalid payload).

---

## 10. Public navigation

Navigation reads **`siteSchema.navigation`** from snapshot (same as preview).

| Nav item | Link target |
| -------- | ----------- |
| Home page id | `/sites/[siteSlug]` |
| Other page id | `/sites/[siteSlug]/[page.slug]` |

**Rules:**

- Links use **snapshot slugs** only — never `/app/...`, never `?page=`, never editor URLs.
- Skip nav items whose page id is missing from snapshot (same as `getPublishedNavigationPages` today).
- Internal framework marketing nav is unrelated.

---

## 11. Metadata / SEO boundary (v1)

### Planned metadata sources

| Route | Title / description source |
| ----- | -------------------------- |
| `/sites/[siteSlug]` | Home `PageSchema.metadata` with fallback to `SiteSchema.name` / site description |
| `/sites/[siteSlug]/[pageSlug]` | That page’s `PageSchema.metadata` with fallback to `page.title` |

Use existing `buildPageMetadata()` patterns where applicable.

### Deferred

- Automated sitemap for tenant sites
- OG image generation
- JSON-LD / structured data automation
- Canonical URL strategy beyond path shape
- `robots.txt` per tenant
- Metadata validation blockers (warnings only today)

Missing metadata must **not** block publish — remains warning-only.

---

## 12. Relationship to publish UI

### Current copy (unchanged until public route review passes)

- Button: **Publish snapshot**
- Success: **Published snapshot created**
- Link: **View private published preview** → `/app/sites/[siteId]/published-preview`

### Future copy transition (after public routes + slug + review)

| Milestone | Allowed addition |
| --------- | ---------------- |
| `Site.slug` scaffold + public routes scaffold | None in publish UI yet |
| Public route review passes | Optional second link: **View public site** → `/sites/[siteSlug]` |
| Public route review passes | May rename preview link to clarify “private preview” vs “public site” |

**Forbidden until then:** Go live, Launch site, View live site, Public URL, Share, Make public.

`Site.status = PUBLISHED` must **not** auto-update publish UI to “live” language.

---

## 13. Relationship to owner preview

**Keep both routes permanently.**

| | Owner preview | Public route |
| - | ------------- | -------------- |
| **Path** | `/app/sites/[siteId]/published-preview` | `/sites/[siteSlug]` |
| **Auth** | Owner session | Anonymous |
| **Purpose** | Private QA + repair context | Visitor-facing output |
| **Bad page param** | Fallback home + message | 404 |
| **No snapshot** | Empty state with guidance | 404 |
| **Snapshot id visible** | Yes | No |

Owner preview remains the safe place to validate snapshot before sharing `/sites/[siteSlug]` URLs.

---

## 14. Slug / collision policy (summary)

- **Site slug:** globally unique, kebab-case, reserved-word denylist, generated at create.
- **Page slug:** unique per site at publish time (already enforced).
- **Collisions at create:** append numeric suffix.
- **Manual slug edit UI:** deferred.
- **Old slug redirects:** deferred.

---

## 15. Migration / backfill strategy (future sequence)

Recommended implementation order after Sprint 189:

```txt
1. Sprint 190 — Site Slug Data Model Scaffold
   - Add Site.slug (nullable → backfill → NOT NULL unique, or required with migration script)
   - slugify + reserved-word validation helpers
   - Backfill existing dev sites from Site.name
   - Update /app/sites/new to generate slug

2. ~~Sprint 191 — Public Route Scaffold Planning~~ — **Superseded for Daymark** (Sprint 2 combined planning done). See [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md).

3. **Daymark Sprint 4 — Public Route Scaffold** (was legacy Sprint 192)
   - Implement /sites/[siteSlug] routes (no custom domains)

4. **Daymark Sprint 8 (proposed) — Public Route Review** (was legacy Sprint 193)
   - Runtime QA, copy boundary, 404 matrix

5. Later — Publish UI public link, app list status, unpublish, slug edit, redirects
```

### Backfill notes

- Local/dev sites without slugs: generate from `name` at migration time.
- Collision during backfill: suffix `-2`, etc.
- Do not commit local DB backfill artifacts.

---

## 16. Failure modes (public)

| Failure | Public response |
| ------- | --------------- |
| Unknown site slug | 404 |
| Unpublished (`DRAFT` / `ARCHIVED`) | 404 |
| Published, no snapshot | 404 |
| Invalid snapshot JSON | 404 |
| Home page missing in payload | 404 |
| Unknown page slug | 404 |
| Duplicate page slug in snapshot | Should not happen post-validation; if corrupt → 404 |
| Unknown section type in snapshot | 404 or logged 500 — prefer 404 if payload fails validation parse |
| DB error | 500 generic |
| Unexpected exception in renderer | 500 generic |

---

## 17. Explicit deferrals

Do **not** plan implementation in Sprint 189 for:

- Public route files
- `Site.slug` column / Prisma migration
- Route generation / `generateStaticParams` for tenants
- Public renderer shell implementation
- Publish UI copy changes (“View public site”)
- App list publish/public status badges
- Custom domains
- Tenant sitemap / SEO automation
- Analytics, share links, preview share links
- Team permissions, billing limits
- Rollback / version selector / snapshot retention
- Scheduled publishing, unpublish
- Slug editing UI, redirects from old slugs
- Autosave, beforeunload, navigation guards (separate editor track)
- New editable sections, layout/style editing, drag/drop
- AI publishing assistant
- Contact provider wiring changes

---

## 18. Recommended next sprint

**Sprint 190 — Site Slug Data Model Scaffold**

Sprint 189 planning is specific enough to safely add schema + migration next:

- Slug format, uniqueness, reserved words, and backfill approach are defined.
- Public route shape depends on `Site.slug` existing — slug scaffold must precede public route scaffold.

If the team prefers an extra planning pass: **Sprint 190 — Site Slug Data Model Planning** (docs-only duplicate) — otherwise proceed directly to scaffold.

**Do not** jump to public route implementation before `Site.slug` exists.

---

*Sprint 189 — public route model planning. Evidence: [`public-route-model-planning-report.md`](public-route-model-planning-report.md).*
