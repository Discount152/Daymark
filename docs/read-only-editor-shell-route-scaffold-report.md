# AtlasFront Sprint 128 Report — Read-Only Editor Shell Route Scaffold

## 1. Preflight

- **Starting commit:** `fb4c97b` — `docs(platform): finalize Sprint 127 report metadata` (planning `73d147c`)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** schema-demo, preview shell, panel models, seed helpers, sitemap
- **Docs inspected:** editor-shell architecture, layout foundation, hub docs
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` pass after implementation

## 2. Summary Of Implementation

- **Answer:** Yes — `/platform/editor` is a separate read-only shell reusing `SchemaPreviewShell`, `SchemaPageRenderer`, and `BuilderPagePanelModels` without editing, DnD, auth, or persistence.
- Added `ReadOnlyEditorShell` with top bar, center preview, right panel.
- Static seed via `resolveEditorShellPagePreview` (no unsupported fallback section on home).
- Optional `?page=` reuses site seed ids; nav links target `/platform/editor`.
- `robots: noindex`; route not in `sitemap.ts` static list (convention unchanged).

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/app/platform/editor/page.tsx` | Editor route, noindex metadata |
| `src/platform/editor/read-only-editor-shell.tsx` | Shell layout regions |
| `src/platform/editor/editor-shell-page-preview.ts` | Seed page resolution (no demo fallback section) |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/rendering/schema-preview-shell.tsx` | Optional chrome label + `pageNavBasePath` for editor |
| `src/platform/schema/defaults/schema-demo-page-nav.tsx` | Configurable `basePath` for editor links |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/read-only-editor-shell-route-scaffold-report.md` | Sprint 128 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 128 complete; Sprint 129 pointer |
| `docs/editor-shell-architecture-planning.md`, `docs/core-boundary.md`, `docs/public-usage-matrix.md` | `/platform/editor` shipped read-only |

## 7. Editor Shell Areas Covered

### Route Scaffold

- `ƒ /platform/editor` in build output

### Shell Regions

- Top bar, center preview (flex), right aside panel

### Top Bar

- Honest: read-only, static seed, no save/publish/accounts — no fake saved/published state

### Preview Pane

- `SchemaPreviewShell` + `SchemaPageRenderer`; `basic-business-site` seed

### Right Panel Area

- `BuilderPagePanelModels` — flat section order, no inputs

### Schema Demo Boundary

- Schema-demo unchanged; link from editor page to schema-demo; no diagnostic panels on editor route

### Noindex / Sitemap Boundary

- `metadata.robots: { index: false, follow: false }`
- `src/app/sitemap.ts` lists only marketing paths — platform routes excluded by design

### Source / Docs Reality

- Editor shell ≠ schema-demo; not editable; no DnD/persistence

## 8. Guardrail Confirmation

All guardrails held. Schema-demo preserved. Contact **501** unchanged.

## 9. Verification Results

- **lint / typecheck / build:** Pass
- **build routes:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **editable-control search:** Clean in `src/platform/editor` and `src/app/platform`

## 10. Commit

- **Commit created:** Yes
- **Commit hash:** `40d7189`
- **Commit message:** `feat(platform): scaffold read-only editor shell route`
- **Pushed to main:** Yes (`origin/main`)

## 11. Remaining Caveats / Follow-Up

- Left layout tree and section selection not implemented.
- Preview chrome still includes seed page nav inside `SchemaPreviewShell` (intentional for `?page=` switching).

## 12. Recommended Sprint 129

**AtlasFront Sprint 129 — Editor Shell Page Selection And Layout Tree Planning**

Shell route works cleanly; next step is planning read-only page/section selection and layout tree before implementation.
