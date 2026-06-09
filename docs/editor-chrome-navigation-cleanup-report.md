# AtlasFront Sprint 134 Report — Editor Chrome Navigation Cleanup

## 1. Preflight

- **Starting commit:** `eac37f7` — `docs(platform): finalize Sprint 133 report metadata` (review `e291dc0`)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `ReadOnlyEditorShell`, `SchemaPreviewShell`, `SchemaDemoPageNav`, `EditorLayoutTree`, `/platform/editor` route, `/platform/schema-demo` route, section selection resolver, `package.json`
- **Docs inspected:** [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md), Sprint 133 report, layout tree report (130), section selection report (132), editor-shell architecture, hub docs
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` after implementation

## 2. Summary Of Implementation

- **Answer:** Yes — `/platform/editor` no longer shows duplicate page navigation in the center preview chrome. The **left layout tree** is the sole page-switch surface on the product editor route. `/platform/schema-demo` is unchanged and still shows horizontal page pills in the preview shell.
- Added optional `showPageNav?: boolean` to `SchemaPreviewShell` (default `true` for backward compatibility).
- Editor shell passes `showPageNav={false}` and updated preview chrome copy directing users to switch pages in the left tree.
- Section selection (`?section=`), tree links, right-panel highlight, and full-page preview render are unchanged.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| *(none)* | Bounded change — prop + conditional render only |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/rendering/schema-preview-shell.tsx` | `showPageNav?: boolean`; render `SchemaDemoPageNav` only when true |
| `src/platform/editor/read-only-editor-shell.tsx` | `showPageNav={false}`; chrome description points to layout tree |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editor-chrome-navigation-cleanup-report.md` | Sprint 134 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 134 complete; Sprint 135 pointer |
| `docs/editor-shell-architecture-planning.md`, `docs/editor-shell-selection-panel-alignment-review.md`, `docs/core-boundary.md`, `docs/public-usage-matrix.md`, `docs/visual-builder-architecture-planning.md` | Chrome nav ownership documented |

## 7. Chrome Navigation Cleanup Areas Covered

### Problem (Sprint 133 review)

After Sprint 130 (layout tree) and Sprint 132 (section selection), `/platform/editor` exposed **two page pickers**:

| Surface | Mechanism |
| ------- | --------- |
| Left `EditorLayoutTree` | Vertical page list with `?page=` links (product shell) |
| `SchemaPreviewShell` | Horizontal `SchemaDemoPageNav` pills (dev scaffold chrome) |

Both used the same seed pages and `pageNavBasePath="/platform/editor"`, causing duplicate affordance, visual noise, and role confusion (schema-demo chrome inside the product shell).

### `SchemaPreviewShell.showPageNav`

- New optional prop on `SchemaPreviewShellProps`.
- Default **`true`** — schema-demo and any future consumers keep current behavior without changes.
- When **`false`**, `SchemaDemoPageNav` is not rendered; site name, description, chrome label/description, invalid-page message, and “Previewing page” summary card remain.

### Editor shell integration

- `ReadOnlyEditorShell` passes `showPageNav={false}` to `SchemaPreviewShell`.
- `chromeLabel` remains `"Editor preview"`.
- `chromeDescription` updated to: *“Switch pages in the left layout tree — not here.”*
- Left `EditorLayoutTree` unchanged — still owns all page navigation on `/platform/editor`.

### Schema-demo boundary

- `/platform/schema-demo` does **not** pass `showPageNav` — default `true`.
- Dev route keeps horizontal page nav inside preview shell for primitive/reference browsing.
- No second layout tree added to schema-demo.

### Selection loop preservation

- `?page=` and `?section=` resolution unchanged (server-only).
- Tree page links still clear `section` when changing pages (`buildEditorPageHref`).
- Tree section links, `EditorSelectedSectionContext`, and `BuilderPagePanelModels` highlight unchanged.
- `SchemaPageRenderer` still renders full page with no selection coupling.

### What was not changed

- No removal of preview shell from editor — only the nav pills inside it.
- No preview click handlers, outline, or selected-section visual in center preview.
- No panel order change (deferred Sprint 135).
- No editing, DnD, persistence, auth, or generated routes.

## 8. Guardrail Confirmation

All guardrails held.

| Guardrail | Status |
| --------- | ------ |
| Read-only editor — no `useState` / `useReducer` / `onClick` in editor paths | Preserved |
| URL-only page + section selection | Preserved |
| Schema-demo dev route intact | Preserved — nav still visible |
| Contact API **501** `CONTACT_DELIVERY_NOT_CONFIGURED` | Unchanged |
| No save/publish, DnD, auth, fake state | Preserved |
| No new dependencies | Preserved |

## 9. Verification Results

- **lint / typecheck / build:** Pass
- **build routes:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **`/platform/editor`:** No horizontal page pills in center preview chrome; page links work in left layout tree
- **`/platform/schema-demo`:** `SchemaDemoPageNav` still visible (default `showPageNav`)
- **section selection:** `?section=faq-preview-main` — tree + right panel highlight unchanged
- **source guardrail:** No new client selection state or preview click handlers in `src/platform/editor`
- **contact:** `CONTACT_DELIVERY_NOT_CONFIGURED` unchanged

## 10. Commit

- **Commit created:** Yes
- **Commit hash:** `6abaeec`
- **Commit message:** `feat(platform): clean up editor preview navigation`
- **Pushed to main:** Yes (`origin/main`)
- **Report metadata commit:** `3d44007` — `docs(platform): finalize Sprint 134 and 135 report metadata`

## 11. Remaining Caveats / Follow-Up

- Right panel still listed sections in flat `page.sections[]` order vs layout tree traversal — addressed Sprint 135.
- Center preview still does not visually indicate which section is selected — Sprint 136 candidate.
- Preview shell chrome is still tall (site copy + page summary card) even without nav pills — acceptable for read-only scaffold.

## 12. Recommended Sprint 135

**AtlasFront Sprint 135 — Builder Panel Layout Order Alignment**

Chrome cleanup removed the highest-friction duplicate nav. Next bounded alignment fix: use existing `getOrderedPageSections(page)` so right-panel builder models list sections in the same zone → container → section order as the left layout tree on `/platform/editor`, while schema-demo keeps flat `page.sections[]` order for dev reference.
