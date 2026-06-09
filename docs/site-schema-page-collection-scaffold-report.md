# AtlasFront Sprint 116 Report — Site Schema And Page Collection Scaffold

## 1. Preflight

- **Starting commit:** `d6c107f` — `feat(platform): scaffold schema defaults seed data` (report `184b92b` on main)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `src/platform/schema/`, defaults, registry, rendering, builder, `schema-demo`, `package.json`
- **Docs inspected:** Sprint 112–115 reports, visual-builder architecture, strategic direction, gated-work-registry, core-boundary, public-usage-matrix, framework-backlog, README, start-here, documentation-map
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` pass after implementation

## 2. Summary Of Implementation

- Refined **`SiteSchema`** with `homePageId`, `description`, `navigation`, and `metadata` in `site-schema.ts`.
- Added **`SiteNavigationItem`** and **`SiteMetadata`** types (seed `href` only — not app routes).
- Created **`SiteSchemaDefault`** and **`basic-business-site`** composing cloned `basic-business-home` + `lead-generation-home` pages.
- Added site helpers: `listSiteSchemaDefaults`, `getSiteSchemaDefault`, `getSiteHomePage`, `getSchemaDemoRenderSite`, `getSchemaDemoRenderPage`.
- Updated **`/platform/schema-demo`** with read-only site summary; still renders home page + fallback section only.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/platform/schema/site-schema.ts` | Site, navigation, metadata types |
| `src/platform/schema/defaults/site-schema-default.ts` | `SiteSchemaDefault` type |
| `src/platform/schema/defaults/site-schema-defaults.ts` | `basic-business-site` seed |
| `src/platform/schema/defaults/get-site-schema-default.ts` | Site lookup + demo render |
| `src/platform/schema/defaults/site-page-collection.ts` | Page lookup helpers |
| `src/platform/schema/defaults/clone-page-schema.ts` | Safe page clone for composition |
| `src/platform/schema/defaults/site-schema-demo-summary.tsx` | Read-only site summary UI |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/schema/page-schema.ts` | Re-export site types |
| `src/platform/schema/defaults/get-page-schema-default.ts` | Demo page delegates to site helper |
| `src/platform/schema/defaults/schema-defaults-demo-summary.tsx` | Mention site composition |
| `src/app/platform/schema-demo/page.tsx` | Sprint 116 site demo |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/site-schema-page-collection-scaffold-report.md` | Sprint 116 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Status + Sprint 117 pointer |
| `docs/public-usage-matrix.md`, `docs/core-boundary.md`, `docs/visual-builder-architecture-planning.md` | Site schema alignment |

## 7. Site Schema Areas Covered

### SiteSchema Type

- `id`, `name`, `description?`, `homePageId`, `pages`, `navigation?`, `metadata?`

### Navigation / Metadata Types

- `SiteNavigationItem`: `id`, `label`, `pageId`, optional seed `href`
- `SiteMetadata`: `title`, `description?`

### Site Schema Defaults

- **`basic-business-site`:** 2 pages, nav entries, site metadata

### Page Collection Behavior

- Pages composed via `clonePageSchema` from page defaults — no shared mutation
- `getSitePageById`, `listSitePageSummaries`

### Home Page Selection

- `homePageId: page-basic-business-home` (from `basic-business-home` template)

### Site Lookup Helpers

- `listSiteSchemaDefaults()`, `getSiteSchemaDefault(id)`, `getSchemaDemoRenderSite()`, `SCHEMA_DEMO_SITE_DEFAULT_ID`

### Demo Route Integration

- Renders home page from site + unsupported fallback section
- Read-only site/pages/nav summary — no page switching UI

### Source / Docs Reality

- Site collection is static seed — not persistence, routing, dashboard, or publish

## 8. Guardrail Confirmation

All sprint guardrails held.

## 9. Verification Results

- **lint / typecheck / build:** Pass
- **Build route:** `○ /platform/schema-demo`
- **Contact 501:** Unchanged

## 10. Commit

- **Commit created:** Yes
- **Commit hash:** `02b5899`
- **Commit message:** `feat(platform): scaffold site schema page collection`
- **Pushed to main:** Yes (`184b92b..02b5899`)

## 11. Remaining Caveats / Follow-Up

- Demo renders **home page only** — landing page exists in site seed but is not previewed yet
- Nav `href` values are `#seed-*` hints — not Next.js routes
- No `SiteSchema` renderer (multi-page layout shell) — pages still use `SchemaPageRenderer` per page

## 12. Recommended Sprint 117

**AtlasFront Sprint 117 — Schema Demo Navigation And Page Preview Scaffold**

Site schema groups pages cleanly. Next safe step: read-only preview of non-home pages in the demo route (static links or query-less separate demo paths) — still no editor, persistence, or route generation.
