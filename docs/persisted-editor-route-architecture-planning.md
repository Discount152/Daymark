# Persisted Editor Route Architecture Planning

**Sprint 162 — durable planning.** Designs the authenticated persisted editor route `/app/sites/[siteId]/editor` — route shape, auth/ownership gate, data loading from Prisma `Site`/`PageDraft`, reuse of the existing editor shell, and read-only-first scaffold boundaries — before any route implementation, save API, or persistence wiring. Prerequisites: [`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md), [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md), [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md).

Related: [`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md), [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`auth-dependency-version-policy.md`](auth-dependency-version-policy.md), [`core-boundary.md`](core-boundary.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Canonical persisted editor route?** | **`/app/sites/[siteId]/editor`** |
| **Query params?** | Reuse **`?page=<pageId>`** and **`?section=<sectionId>`** — same semantics as `/platform/editor` |
| **Auth gate?** | Server `auth()` in the route page; unsigned → redirect to `/sign-in?callbackUrl=...` |
| **Ownership gate?** | `Site.ownerUserId === session.user.id`; non-owner / missing → **`notFound()`** (404, no leak) |
| **Data source?** | Prisma `Site` + `PageDraft` rows; parse `siteSchema` / `pageSchema` JSON into existing `SiteSchema` / `PageSchema` types |
| **First implementation mode?** | **Read/load only** — render real DB drafts; no save button, no PUT API, no write-back from client island |
| **`/platform/editor`?** | **Unchanged** — public local scaffold on static seeds; never imports Prisma |
| **Middleware?** | **Deferred** — per-route `auth()` + ownership in the page (and optional future `/app` layout) |
| **Missing PageDraft?** | **Honest empty state** — do not auto-create; onboarding sprint creates records |
| **Sprint 162 implements anything?** | **No** — planning only |
| **Recommended Sprint 163** | **Minimal Signed-In Landing (`/app`)** — **complete** — see [`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md) |
| **Recommended Sprint 164** | **First Site Onboarding Architecture Planning** — **complete** — see [`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md) |
| **Recommended Sprint 165** | **Persisted Editor Route Read-Only Scaffold** — **complete** — see [`persisted-editor-route-read-only-scaffold-report.md`](persisted-editor-route-read-only-scaffold-report.md) |
| **Recommended Sprint 166** | **First Site Onboarding Scaffold** — `/app/sites/new` + transaction + redirect to editor |

---

## Official docs checked (Sprint 162)

Summarized from current Next.js App Router and Auth.js documentation:

| Source | Notes |
| ------ | ----- |
| [nextjs.org/docs/app/building-your-application/routing/dynamic-routes](https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes) | Dynamic segments via `[siteId]` folder; `params` is a Promise in Next.js 15+ page props |
| [nextjs.org/docs/app/api-reference/functions/not-found](https://nextjs.org/docs/app/api-reference/functions/not-found) | `notFound()` renders `not-found.tsx` — appropriate for unauthorized/missing site (no existence leak) |
| [nextjs.org/docs/app/api-reference/functions/redirect](https://nextjs.org/docs/app/api-reference/functions/redirect) | `redirect()` from `next/navigation` for unsigned users → `/sign-in?callbackUrl=...` |
| [authjs.dev/reference/nextjs](https://authjs.dev/reference/nextjs) | `auth()` in Server Components returns session; `session.user.id` available via existing callback |

**Implementation-relevant notes:**

- Page file: `src/app/app/sites/[siteId]/editor/page.tsx` (or `src/app/(app)/sites/...` if a route group is preferred later — **`/app` prefix is the product namespace**).
- `params` and `searchParams` are async Promises — match existing `/platform/editor` pattern.
- Unsigned: `redirect(\`/sign-in?callbackUrl=${encodeURIComponent(currentPath)}\`)`.
- Non-owner: `notFound()` rather than `redirect` — avoids confirming site id existence to strangers.

---

## 1. Architecture purpose

Sprint 161 sequenced the path from working sign-in to a real destination. The **persisted editor** is that destination — where a signed-in owner opens *their* site and edits a saved page draft.

This sprint defines **exactly how that route works** so Sprint 165 (scaffold) and Sprint 166–167 (save/load API) can implement without re-deciding shape, auth, or data flow.

**Sprint 162 does not implement the route.**

---

## 2. Current editor state (verified)

| Surface | Data | Auth | Persistence |
| ------- | ---- | ---- | ----------- |
| `/platform/editor` | Static seed via `getSchemaDemoRenderSite()` | None | Local `useState` only |
| `/platform/schema-demo` | Static seed | None | None |
| `/sign-in` | N/A | Google OAuth | Session rows only |
| `/app` | Identity + no-sites-yet landing (Sprint 163) | `auth()` | None |
| `/app/sites/[siteId]/editor` | Persisted read-only editor (Sprint 165) | `auth()` + ownership | Load Site + PageDraft only |
| Prisma `Site`/`PageDraft` | Models + migration exist | N/A | **Zero `src/` usage** |

**Key reuse points in source today:**

- `resolveEditorShellPagePreview()` — static seed resolver (`editor-shell-page-preview.ts`)
- `ReadOnlyEditorShell` — shell chrome + `EditorDraftWorkspace` (`read-only-editor-shell.tsx`)
- `getEditorLayoutTree(site, page, selectedPageId, editorBasePath, selectedSectionId)` — **already accepts `editorBasePath`** for tree links
- `EDITOR_SHELL_PATH = "/platform/editor"` — hardcoded in shell; persisted route must pass **`/app/sites/${siteId}/editor`** instead (future prop or parameter)

---

## 3. Route shape

### Canonical URL

```txt
/app/sites/[siteId]/editor
  ?page=<pageId>      optional — defaults to Site.homePageId
  ?section=<sectionId> optional — same section-selection semantics as platform editor
```

### Examples

```txt
/app/sites/clxyz123/editor
/app/sites/clxyz123/editor?page=landing
/app/sites/clxyz123/editor?page=home&section=hero
```

### Route file (planned — not created in Sprint 162)

```txt
src/app/app/sites/[siteId]/editor/page.tsx
```

### Relationship to `/platform/editor`

| Route | Role | When |
| ----- | ---- | ---- |
| `/platform/editor` | Public dev scaffold | Forever (or until explicit deprecation) — static seeds, no DB |
| `/app/sites/[siteId]/editor` | Product persisted editor | After Sprint 165 scaffold — real owned Site + PageDraft |

**Decision:** **both coexist.** Do not redirect `/platform/editor` to the persisted route. Do not add auth or Prisma to the platform route.

### `robots` / sitemap

- `robots: { index: false, follow: false }` on persisted editor (same as platform editor) until product launch policy changes.
- Exclude from `sitemap.ts` static paths.

---

## 4. Auth + ownership gate

### Gate sequence (every request to persisted editor)

```txt
1. session = await auth()
2. if !session?.user?.id → redirect("/sign-in?callbackUrl=<encoded-current-url>")
3. site = await prisma.site.findFirst({ where: { id: siteId, ownerUserId: session.user.id }})
4. if !site → notFound()   // 404 — same for missing and non-owned
5. continue to data load + render
```

### Why `notFound()` for non-owner

- Avoids leaking whether a `siteId` exists to another user.
- Consistent with owner-only v1 in [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md).

### Why redirect (not `notFound`) for unsigned

- `/sign-in` with `callbackUrl` is already implemented (Sprint 160 + `ce6fd75`).
- User can complete OAuth and return to the intended editor URL.

### Where the gate lives

| Layer | Sprint 165 approach | Later |
| ----- | ------------------- | ----- |
| **Page** (`page.tsx`) | `auth()` + ownership check inline or via helper | Keep |
| **`/app` layout** | Optional shared `auth()` wrapper in Sprint 163 landing | Add when multiple `/app/*` routes exist |
| **Middleware** | **No** | Defer until 3+ protected routes justify it |

### Planned server helper (Sprint 165 — name TBD)

```txt
requireSiteOwner(siteId: string): Promise<{ session, site }>
  → throws redirect or notFound via Next.js navigation helpers
```

Location candidate: `src/platform/editor/auth/require-site-owner.ts` (server-only).

---

## 5. Data loading path

### Load sequence

```txt
site row (owner-verified)
  → parse site.siteSchema JSON → SiteSchema
  → resolve pageId: searchParams.page ?? site.homePageId
  → pageDraft = PageDraft where (siteId, pageId) unique
  → if pageDraft: parse pageDraft.pageSchema JSON → PageSchema
  → if !pageDraft: empty/missing-draft state (see §7)
  → resolveEditorSectionSelection(page, sectionParam)
  → build EditorShellPagePreviewResult (or parallel PersistedEditorPreview type)
  → pass to ReadOnlyEditorShell with editorBasePath = `/app/sites/${siteId}/editor`
```

### Prisma queries (planned)

```typescript
// Ownership + site shell
prisma.site.findFirst({
  where: { id: siteId, ownerUserId: session.user.id },
  include: { pageDrafts: false }, // load draft separately per page
});

// Selected page draft
prisma.pageDraft.findUnique({
  where: { siteId_pageId: { siteId, pageId } },
});
```

### JSON → type mapping

- `Site.siteSchema` → `SiteSchema` (validate/minimal guard; malformed JSON → error boundary or notFound)
- `PageDraft.pageSchema` → `PageSchema` (must match `EditorDraftWorkspace` `draftPage` shape)
- Use existing types in `src/platform/schema/` — **no parallel draft shape**

### Page resolution rules

| Input | Behavior |
| ----- | -------- |
| No `?page=` | Use `Site.homePageId` |
| Valid `?page=` in site's page index | Load that page's `PageDraft` |
| Invalid `?page=` | Fallback to `homePageId` + `invalidPageMessage` (mirror platform editor) |

### Site navigation / multi-page

- Page list comes from parsed `siteSchema.pages` (or page index in `siteSchema`).
- Layout tree links use `editorBasePath` + `?page=` — **already supported** by `getEditorLayoutTree`.

---

## 6. Read-only-first boundary (Sprint 165 scaffold)

The **first implementation** of the persisted route is **read/load only**:

| Included | Excluded |
| -------- | -------- |
| Auth + ownership gate | Save button |
| Load `Site` + `PageDraft` from DB | `PUT /api/sites/.../draft` |
| Render via `ReadOnlyEditorShell` + `SchemaPageRenderer` | Autosave |
| URL-driven `?page=` / `?section=` | Write-back from `EditorDraftWorkspace` |
| Local hero/page-hero `useState` edits (same as platform editor) | Persisting local edits to DB |
| Copy: "loaded from your saved draft" when draft exists | Publish |

**Decision:** local client edits in `EditorDraftWorkspace` may still work **in memory** (same as `/platform/editor`) but **refresh loses unsaved changes** until Sprint 167 wires save. Top bar copy must say **not saved to database** until save ships.

This matches [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md): save UI belongs on the **authenticated editor only**, not platform editor — but the **button** waits for Sprint 166 API.

---

## 7. Edge states

| State | UX | HTTP |
| ----- | -- | ---- |
| **Not signed in** | Redirect to `/sign-in?callbackUrl=...` | 302 |
| **Signed in, site missing** | `notFound()` | 404 |
| **Signed in, not owner** | `notFound()` | 404 |
| **Owner, no PageDraft for page** | Shell with message: "No saved draft for this page yet" — empty preview or seed placeholder; **no auto-create** | 200 |
| **Owner, invalid `?page=`** | Fallback home page + `invalidPageMessage` | 200 |
| **Owner, malformed JSON in row** | Error boundary or safe notFound — **no crash**; log server-side | 404/500 policy TBD in scaffold |
| **User with zero sites** | **Not this route's job** — `/app` landing (Sprint 163) handles "no sites yet" | N/A |

**No auto-creation** of `Site` or `PageDraft` on editor visit — onboarding (Sprint 164 planning, later implementation) owns record creation.

---

## 8. Reuse vs. duplication strategy

### Reuse (do not fork)

| Module | Reuse |
| ------ | ----- |
| `ReadOnlyEditorShell` | Same component; pass `preview` result |
| `EditorDraftWorkspace` | Same client island |
| `getEditorLayoutTree` | Pass dynamic `editorBasePath` |
| `resolveEditorSectionSelection` | Unchanged |
| `SchemaPageRenderer` / registry | Unchanged render path |
| `EditableHeroSectionPanel` / `EditablePageHeroSectionPanel` | Unchanged |

### New (planned for Sprint 165)

| Module | Purpose |
| ------ | ------- |
| `resolvePersistedEditorPagePreview(...)` | DB-backed parallel to `resolveEditorShellPagePreview` |
| `requireSiteOwner(...)` | Auth + ownership gate |
| `src/app/app/sites/[siteId]/editor/page.tsx` | Route entry |
| Optional: `parseSiteSchemaJson` / `parsePageSchemaJson` | Safe JSON → typed schema |

### Do not change in Sprint 165

- `resolveEditorShellPagePreview` — stays static seed only
- `/platform/editor/page.tsx` — no Prisma import
- `src/platform/**` render registry / layout rules

### Required small refactor (Sprint 165)

`ReadOnlyEditorShell` hardcodes `EDITOR_SHELL_PATH` for `getEditorLayoutTree`. **Plan:** add optional `editorBasePath` prop (default `"/platform/editor"`) so persisted route passes `/app/sites/${siteId}/editor`.

---

## 9. Route protection sequencing

```txt
Sprint 163: /app landing — auth() only (no siteId param)
Sprint 165: /app/sites/[siteId]/editor — auth() + owner check per page
Sprint 166+: /api/sites/[siteId]/pages/[pageId]/draft — auth() + owner on PUT/GET
Future: src/app/app/layout.tsx — shared session check for all /app routes
Future: middleware.ts — only when multiple route families need edge gate
```

`callbackUrl` forwarding on `/sign-in` (Sprint 160 follow-up) **already supports** "sign in and return to editor."

---

## 10. Companion APIs (planned, not Sprint 162)

Aligned with [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md):

| Operation | Route | Sprint |
| --------- | ----- | ------ |
| Load page draft (optional alternative to RSC loader) | `GET /api/sites/[siteId]/pages/[pageId]/draft` | 166+ |
| Save page draft | `PUT /api/sites/[siteId]/pages/[pageId]/draft` | 166 |
| Load site summary | `GET /api/sites/[siteId]` or RSC in `/app` | 163–165 |

**Sprint 165 preference:** load via **RSC server loader in `page.tsx`** (no draft GET API required for read-only scaffold).

---

## 11. Open questions / risks

| Risk | Mitigation |
| ---- | ---------- |
| `next-auth` v5 beta + protected routes | Follow [`auth-dependency-version-policy.md`](auth-dependency-version-policy.md); smoke-test on scaffold |
| JSON blobs untyped at DB boundary | Parse + narrow to `SiteSchema`/`PageSchema`; reject malformed |
| `EditorDraftWorkspace` local edits confuse users | Clear top-bar copy until save ships |
| `siteSchema.pages` vs `PageDraft` drift | Onboarding must create matching drafts; editor loads draft as source of truth for page body |
| No `DATABASE_URL` at runtime | Editor route requires Postgres — document in dev setup |
| `ReadOnlyEditorShell` path hardcode | Small prop refactor in Sprint 165 |

---

## 12. Implementation preview (Sprint 165 — not Sprint 162)

**Persisted Editor Route Scaffold** (candidate):

1. Add `src/app/app/sites/[siteId]/editor/page.tsx`
2. Add `requireSiteOwner` + `resolvePersistedEditorPagePreview`
3. Parameterize `editorBasePath` on `ReadOnlyEditorShell`
4. `robots: noindex`
5. Manual test with a **real** Site + PageDraft row (created via Prisma Studio or onboarding — **no fake seed script in repo**)
6. No save API, no nav links, no middleware

---

## 13. Deferrals

Save API, persistence wiring, onboarding/site creation, `/app` landing (Sprint 163), publish, collaborators, middleware, marketing nav links, `/account`, dashboard, auto PageDraft creation on visit, schema-demo changes, new editable section types, DnD, route generation, CMS/admin/ecommerce.

---

## 14. Next sprint decision

**Recommended: AtlasFront Sprint 163 — Minimal Signed-In Landing (`/app`)** — **complete** ([`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md)).

**Next: AtlasFront Sprint 164 — First Site Onboarding Architecture Planning.** `/app` landing is live; plan how the first `Site` + `PageDraft` records are created before Sprint 165 editor scaffold.

---

*Sprint 162 — planning only. No `/app` routes, no Prisma usage in `src/`, no route protection implementation, no save API, no persistence. `/platform/editor` and `/platform/schema-demo` unchanged.*
