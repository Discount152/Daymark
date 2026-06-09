# AtlasFront Sprint 117 Report — Schema Demo Navigation And Page Preview Scaffold

## 1. Preflight

- **Starting commit:** `02b5899` — `feat(platform): scaffold site schema page collection` (report `fa15ad2` on main)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `src/platform/schema/defaults/`, `schema-demo/page.tsx`, registry, rendering, builder, `sitemap.ts`, `package.json`
- **Docs inspected:** Sprint 112–116 reports, visual-builder architecture, gated-work-registry, core-boundary, public-usage-matrix, framework-backlog, README, start-here, documentation-map
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` pass after implementation

## 2. Summary Of Implementation

- Added **`resolveSchemaDemoPagePreview(pageId?)`** and **`getSitePreviewPage`** for honest page resolution from `basic-business-site`.
- Preview navigation uses **Option A — `?page=` query param** (e.g. `/platform/schema-demo?page=page-lead-generation-home`).
- **`SchemaDemoPageNav`** — read-only links; home uses bare `/platform/schema-demo`.
- Demo renders **home** (`page-basic-business-home`) and **landing** (`page-lead-generation-home`); invalid ids show status message and fall back to home.
- Home preview still appends unsupported registry fallback section; landing preview does not.
- Route remains **noindex**; not in sitemap (`STATIC_PATHS` unchanged).

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/platform/schema/defaults/schema-demo-page-preview.ts` | Preview resolution + fallback rules |
| `src/platform/schema/defaults/schema-demo-page-nav.tsx` | Read-only query-param navigation |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `get-site-schema-default.ts` | Delegates home render to preview resolver |
| `site-schema-demo-summary.tsx` | Copy points to preview nav |
| `src/app/platform/schema-demo/page.tsx` | `searchParams`, nav, preview render |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/schema-demo-navigation-page-preview-scaffold-report.md` | Sprint 117 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Status + Sprint 118 pointer |
| `docs/public-usage-matrix.md`, `docs/core-boundary.md`, `docs/visual-builder-architecture-planning.md` | Preview alignment |

## 7. Page Preview Areas Covered

### Page Resolution

- No `?page=` → home + fallback section
- Valid `?page=` → that page from site seed
- Invalid `?page=` → message + home + fallback section

### Read-Only Navigation

- `SchemaDemoPageNav` with `Link` to query URLs

### Selected Page Rendering

- `SchemaPageRenderer` for resolved `PageSchema`

### Invalid Page ID Behavior

- Honest `role="status"` message; no silent success

### Demo / Noindex Boundary

- `metadata.robots` noindex/nofollow unchanged
- Sitemap excludes platform demo (not in `STATIC_PATHS`)

### Static Route Preservation

- No new marketing routes; seed slugs not wired to app router

### Source / Docs Reality

- Multi-page preview from one site seed — not builder, persistence, or route generation

## 8. Guardrail Confirmation

All sprint guardrails held.

## 9. Verification Results

- **lint / typecheck / build:** Pass
- **Build route:** `ƒ /platform/schema-demo` (dynamic due to `searchParams` — expected)
- **Contact 501:** Unchanged

## 10. Commit

- **Commit created:** Yes
- **Commit hash:** `f157734`
- **Commit message:** `feat(platform): scaffold schema demo page preview`
- **Pushed to main:** Yes (`fa15ad2..f157734`)

## 11. Remaining Caveats / Follow-Up

- No shared preview shell/chrome around rendered pages yet
- Query param only — no `[pageId]` segment (intentional to avoid implying generated routes)

## 12. Recommended Sprint 118

**AtlasFront Sprint 118 — Schema Preview Shell And Site Chrome Scaffold**

Read-only multi-page preview works. Next safe step: lightweight read-only site chrome (seed nav + page title band) wrapping `SchemaPageRenderer` — still not editor or persistence.
