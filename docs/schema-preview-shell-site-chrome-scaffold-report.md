# AtlasFront Sprint 118 Report — Schema Preview Shell And Site Chrome Scaffold

## 1. Preflight

- **Starting commit:** `f157734` — `feat(platform): scaffold schema demo page preview` (report `6287811` on main)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `schema-demo/page.tsx`, preview helpers, nav, rendering, site defaults, `sitemap.ts`, `package.json`
- **Docs inspected:** Sprint 115–117 reports, visual-builder architecture, gated-work-registry, core-boundary, public-usage-matrix, framework-backlog, README, start-here, documentation-map
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` pass after implementation

## 2. Summary Of Implementation

- Added **`SchemaPreviewShell`** in `src/platform/rendering/schema-preview-shell.tsx` — read-only site chrome wrapping `SchemaPageRenderer`.
- Shell shows site name/description, selected page title/id/slug, invalid page status, and integrated **`SchemaDemoPageNav`**.
- **`/platform/schema-demo`** reframed: developer seed/metadata reference in collapsible `<details>` above the preview frame; live preview in shell below.
- Invalid `?page=` messaging preserved inside shell; home/landing preview behavior unchanged.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/platform/rendering/schema-preview-shell.tsx` | Read-only preview chrome + nav + children slot |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/app/platform/schema-demo/page.tsx` | Shell integration; dev docs collapsed |
| `schema-demo-page-nav.tsx` | Slimmer copy inside shell |
| `site-schema-demo-summary.tsx` | Points to shell navigation |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/schema-preview-shell-site-chrome-scaffold-report.md` | Sprint 118 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Status + Sprint 119 pointer |
| `docs/public-usage-matrix.md`, `docs/core-boundary.md`, `docs/visual-builder-architecture-planning.md` | Shell alignment |

## 7. Preview Shell Areas Covered

### Preview Shell / Chrome

- Full-width framed preview with site header band and content area

### Site / Page Context

- `site.name`, `site.description`, `selectedPage.title`, id, slug seed, section count

### Read-Only Navigation

- `SchemaDemoPageNav` inside shell; query-param links unchanged

### Invalid Page ID Behavior

- Status message in shell chrome before nav

### Demo / Noindex Boundary

- `metadata.robots` noindex; not in sitemap

### Static Route Preservation

- No new app routes; seed slugs not wired

### Source / Docs Reality

- Preview shell is read-only framing — not editor, dashboard, persistence, or routing

## 8. Guardrail Confirmation

All sprint guardrails held.

## 9. Verification Results

- **lint / typecheck / build:** Pass
- **Build route:** `ƒ /platform/schema-demo`
- **Contact 501:** Unchanged

## 10. Commit

- **Commit created:** Yes
- **Commit hash:** `2163400`
- **Commit message:** `feat(platform): scaffold schema preview shell`
- **Pushed to main:** Yes (`6287811..2163400`)

## 11. Remaining Caveats / Follow-Up

- Shell does not render site-level header/footer from future `SiteSchema` chrome fields yet
- Dev metadata summaries remain in collapsible block above shell (intentional separation)

## 12. Recommended Sprint 119

**AtlasFront Sprint 119 — Schema Preview Module Controls Metadata Review**

Preview shell works cleanly. Next safe step: audit alignment between builder metadata, page/site defaults, and preview shell fields before any editor UI — documentation + small consistency fixes only if needed.
