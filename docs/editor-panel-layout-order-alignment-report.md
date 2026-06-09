# AtlasFront Sprint 135 Report — Builder Panel Layout Order Alignment

## 1. Preflight

- **Starting commit:** `6abaeec` — `feat(platform): clean up editor preview navigation` (Sprint 134)
- **Working tree clean before changes:** Yes (Sprint 134 committed before Sprint 135 source changes)
- **Pull status:** Up to date with `origin/main` after Sprint 134 push
- **Source inspected:** `getBuilderPanelModelsForPage`, `BuilderPagePanelModels`, `getOrderedPageSections`, `iteratePageSectionIdsInLayoutOrder`, `EditorLayoutTree`, `ReadOnlyEditorShell`, `/platform/schema-demo` panel usage, section selection resolver, `package.json`
- **Docs inspected:** [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md) — panel order as Sprint 135 candidate; Sprint 134 report; layout tree report (130); section selection report (132); hub docs
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` after implementation

## 2. Summary Of Implementation

- **Answer:** Yes — `/platform/editor` right panel now lists read-only builder panel models in **layout traversal order** (zone → container → section), matching the left layout tree and `SchemaPageRenderer`. `/platform/schema-demo` intentionally keeps **flat** `page.sections[]` order as a dev reference surface.
- Added `sectionOrder?: "flat" | "layout"` to `getBuilderPanelModelsForPage` and `BuilderPagePanelModels`.
- `"layout"` uses existing `getOrderedPageSections(page)` from `layout-helpers.ts` — no duplicate ordering logic.
- Editor passes `sectionOrder="layout"`; schema-demo omits the prop (default `"flat"`).
- Section selection highlight (`selectedSectionId`), tree order, and preview render unchanged.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| *(none)* | Reused `getOrderedPageSections`; option prop only |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/builder/panel/get-builder-panel-model.ts` | `BuilderPanelModelsSectionOrder` type; `sectionOrder` option; `"layout"` → `getOrderedPageSections` |
| `src/platform/builder/panel/builder-page-panel-models.tsx` | `sectionOrder` prop; header copy reflects layout vs flat mode |
| `src/platform/editor/read-only-editor-shell.tsx` | `sectionOrder="layout"` on `BuilderPagePanelModels` |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editor-panel-layout-order-alignment-report.md` | Sprint 135 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 135 complete; Sprint 136 pointer |
| `docs/editor-shell-architecture-planning.md`, `docs/editor-shell-selection-panel-alignment-review.md`, `docs/core-boundary.md`, `docs/public-usage-matrix.md`, `docs/visual-builder-architecture-planning.md` | Panel layout order on editor documented |

## 7. Panel Layout Order Areas Covered

### Problem (Sprint 133 review)

After Sprint 132 section selection, three surfaces could disagree on **section list order** on the same page:

| Surface | Order source (before Sprint 135) |
| ------- | -------------------------------- |
| `EditorLayoutTree` | `getPageLayoutZones` → containers → `getSectionsForContainer` |
| `BuilderPagePanelModels` | `page.sections.map` via `getBuilderPanelModelsForPage` (flat array) |
| `SchemaPageRenderer` | Layout zone traversal (matches tree) |

Selection highlight reduced scan confusion when a section was selected, but unselected browsing still required mentally mapping flat panel index to tree position. Platform already exposed `getOrderedPageSections(page)` in `layout-helpers.ts` — used by renderer/tree paths conceptually, but **not** by builder panels.

### `getOrderedPageSections` behavior (reused)

- Walks zones → containers → `sectionIds` via `iteratePageSectionIdsInLayoutOrder`.
- Resolves each id to `PageSectionSchema` from `page.sections`.
- **Safety append:** any section in flat `page.sections[]` not referenced in layout is appended at the end (orphan / seed-authoring safety).
- Implicit main zone used when `page.layout.zones` is absent — flat order often matches layout order on simple pages.

### `sectionOrder` option

- New exported type: `BuilderPanelModelsSectionOrder = "flat" | "layout"`.
- `getBuilderPanelModelsForPage(page, { sectionOrder })`:
  - **`"flat"`** (default): `page.sections` — prior behavior.
  - **`"layout"`**: `getOrderedPageSections(page)` — editor alignment.
- Panel model resolution per section (`resolveBuilderPanelModelForSection`) unchanged — only iteration order changes.

### `BuilderPagePanelModels` UI copy

- New optional prop `sectionOrder` (default `"flat"`).
- Header description dynamically states:
  - **layout:** *“in layout zone → container → section order (matches left layout tree on `/platform/editor`)”*
  - **flat:** *“in flat `page.sections[]` order (not layout container order)”*
- `selectedSectionId` highlight behavior unchanged — all panels still render; selected panel gets border + “Selected ·” label.

### Editor vs schema-demo split

| Route | `sectionOrder` | Rationale |
| ----- | -------------- | --------- |
| `/platform/editor` | `"layout"` | Product shell — panels should match tree |
| `/platform/schema-demo` | default `"flat"` | Dev bench — exposes raw seed section array order |

Schema-demo `BuilderPagePanelModels` call site unchanged (no `sectionOrder` prop). Schema-demo `SchemaPreviewShell` unchanged (Sprint 134 `showPageNav` default still applies).

### Selection loop preservation

- `?section=` still resolves server-side; panel highlight keys on `sectionId`, not list index.
- Invalid section, missing metadata, and wrong-page behavior unchanged.
- Tree section link order was already layout-based — now right panel matches when browsing without selection.

### Commit split note

Sprint 134 and 135 both touched `read-only-editor-shell.tsx`. Commits were split with `git add -p`: Sprint 134 hunk (`showPageNav`, chrome copy) first; Sprint 135 hunk (`sectionOrder="layout"`) second.

### What was not changed

- No reordering of `page.sections[]` in seed data.
- No DnD, drag handles, or move controls.
- No preview outline/ring for selected section.
- No zone/container-level selection query params.
- No editable panel controls or persistence.

## 8. Guardrail Confirmation

All guardrails held.

| Guardrail | Status |
| --------- | ------ |
| Read-only builder panels — no inputs, state, persistence | Preserved |
| URL-only section selection in editor | Preserved |
| Schema-demo flat order preserved intentionally | Preserved |
| Contact API **501** `CONTACT_DELIVERY_NOT_CONFIGURED` | Unchanged |
| No save/publish, DnD, auth, fake state | Preserved |
| No new dependencies | Preserved |

## 9. Verification Results

- **lint / typecheck / build:** Pass
- **build routes:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **`/platform/editor` right panel:** Section panel order matches left layout tree traversal on seed pages with explicit layout
- **`/platform/schema-demo` panels:** Still flat `page.sections[]` order; copy says “not layout container order”
- **section selection:** `?section=faq-preview-main` — tree + panel highlight still works; highlight not index-dependent
- **unreferenced sections:** Appended at end via `getOrderedPageSections` safety path — no dropped panels
- **source guardrail:** No `useState` / preview click handlers added in editor paths
- **contact:** `CONTACT_DELIVERY_NOT_CONFIGURED` unchanged

## 10. Commit

- **Commit created:** Yes
- **Commit hash:** `e273dbd`
- **Commit message:** `feat(platform): align editor panel order with layout tree`
- **Pushed to main:** Yes (`origin/main`)
- **Report metadata commit:** `3d44007` — `docs(platform): finalize Sprint 134 and 135 report metadata`

## 11. Remaining Caveats / Follow-Up

- Center preview still renders full page with **no** visual indication of selected section (outline, ring, or label) — highest-value next alignment gap.
- `SchemaPageRenderer` does not yet expose stable per-section wrapper ids for outline targeting — Sprint 136 may need renderer or shell wrapper work.
- Zone/container selection (not just section) remains out of scope.
- Editable controls, DnD, persistence, and auth remain deferred.

## 12. Recommended Sprint 136

**AtlasFront Sprint 136 — Read-Only Selected Preview Feedback**

Sprints 134–135 aligned page-nav ownership and panel/tree section order. The remaining visible gap: when `?section=` is set, tree and right panel show selection but the **center preview** does not. Next bounded sprint: passive outline, ring, or chrome label on the selected section in the preview, driven only by existing URL resolution — no preview click handlers, editing, DnD, or persistence.
