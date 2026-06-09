# AtlasFront Sprint 139 Report — First Editable Hero Panel Scaffold

## 1. Preflight

- **Starting commit:** `27cc43e` — `docs(platform): finalize Sprint 138 report metadata`
- **Working tree clean before changes:** No — `docs/contributor-handoff.md` had unstaged local edits; source sprint work started from `27cc43e` baseline
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `page.tsx`, `read-only-editor-shell.tsx`, `editor-shell-page-preview.ts`, `editor-section-selection.ts`, `editor-layout-tree.tsx`, `builder-metadata-registry.ts`, `builder-page-panel-models.tsx`, `builder-panel-model-summary.tsx`, `get-builder-panel-model.ts`, `parse-section-props.ts`, `render-registry.tsx`, `schema-page-renderer.tsx`, `schema-section-shell.tsx`, `schema-preview-shell.tsx`, `page-schema.ts`, `page-schema-defaults.ts`, `site-schema-defaults.ts`, `schema-demo/page.tsx`, `input.tsx`, `textarea.tsx`, `package.json`
- **Docs inspected:** Sprint 138 planning/report, Sprint 137 scaffold report, section selection reports, editor shell architecture, alignment reports, `gated-work-registry.md`, `core-boundary.md`, `public-usage-matrix.md`, `framework-backlog.md`, hub docs
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck` — pass

## 2. Summary Of Implementation

- **Answer:** Yes — `/platform/editor` can edit the selected `hero` section’s `props.eyebrow`, `props.title`, and `props.description` in a temporary local draft and update the center preview without save, persistence, auth, or fake product state.
- Added **`EditorDraftWorkspace`** client island wrapping center preview + right panel; top bar and left layout tree remain server-side.
- Added **`EditableHeroSectionPanel`** with hardcoded hero text inputs; selected hero slot **replaces** read-only summary (no duplicate panel).
- Local draft uses **`structuredClone(initialPage)`**; remount via **`key={page.id}-${selectedSectionId ?? "none"}`** resets on page/section navigation.
- Preview renders from **`draftPage`**; selected preview marker unchanged via URL `selectedSectionId`.
- Honest copy: temporary local draft, not saved, refresh/navigation resets; no save/publish UI.
- **`builder/panel/*`**, **`page.tsx`**, **`editor-shell-page-preview.ts`** unchanged.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | Client island — draft state, preview, right-rail orchestration |
| `src/platform/editor/editing/update-section-prop-path.ts` | Pure immutable hero prop updates on `PageSchema` |
| `src/platform/builder/editable-panel/editable-hero-section-panel.tsx` | Hero-only local inputs + validation warnings |
| `src/platform/builder/editable-panel/editable-panel-copy.ts` | Shared honest draft/preview copy strings |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/editor/read-only-editor-shell.tsx` | Compose `EditorDraftWorkspace` with draft reset key; remove inline preview/panel; soften top bar copy |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/first-editable-hero-panel-scaffold-report.md` | Sprint 139 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 139 complete; Sprint 140 pointer |
| `docs/public-usage-matrix.md` | First editable hero scaffold shipped on editor |
| `docs/first-editable-panel-architecture-planning.md` | Sprint 139 implementation note |
| `docs/contributor-handoff.md` | Handoff superseded for Sprint 139 complete |

## 7. Editable Hero Areas Covered

### Client Draft Boundary

- `"use client"` only in `EditorDraftWorkspace` and `EditableHeroSectionPanel`.
- No global state, no route-level client selection, no persistence APIs.

### Editable Hero Panel

- `EditableHeroSectionPanel` — eyebrow input, headline input, description textarea.
- Selected hero slot in layout order replaces `BuilderPanelModelSummary` for that section only.

### Editable Field Scope

- Editable: `props.eyebrow`, `props.title`, `props.description`.
- Not editable: id, type, variant, presentation, layout, CTA, className, style, page/site metadata, repeatables.

### Local Draft Update

- `updateSectionPropPath` immutably updates one hero prop on matching section id.
- Other sections and non-edited props preserved.

### Preview Update Behavior

- `SchemaPageRenderer page={draftPage} selectedSectionId={selectedSectionId}` inside `SchemaPreviewShell`.
- Live local preview on typing; parser fallback if required fields cleared.

### Temporary / Not Saved Copy

- Preview chrome (hero selected): *Temporary local preview — not saved.* + reset honesty.
- Panel + context: *Hero editing enabled · temporary local draft · not saved.*
- Draft banner in editable panel; top bar: *Local hero draft scaffold · No save or publish*.

### Validation Warnings

- Inline warnings when headline or description empty; typing not blocked.
- Eyebrow optional. `parseHeroSectionProps` remains render safety net.

### Selected Section Behavior

- Neutral **Selected section** context header; edit-state message below.
- Hero selected → editable panel + hero edit notice.
- URL remains selection source of truth.

### Non-Hero Behavior

- Read-only `BuilderPanelModelSummary` for all sections when non-hero or none/invalid selected.
- Notice: *Editing is only enabled for hero sections in this scaffold.*

### Schema Demo Boundary

- No changes under `/platform/schema-demo`; no editable imports in schema-demo route.

### Source / Docs Reality

- `/platform/editor` has first editable hero scaffold; local-only; refresh loses changes; schema-demo read-only.

## 8. Guardrail Confirmation

Confirm:

- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No auth/database/persistence:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No fake account state:** Yes
- **No server mutation:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No wizard UI:** Yes
- **No editing for schema-demo:** Yes
- **No editing for non-hero sections:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No fake records:** Yes
- **No real client work:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **Existing page selection preserved:** Yes
- **Existing section selection preserved:** Yes
- **Existing selected preview feedback preserved:** Yes
- **Existing selected panel highlight/context preserved:** Yes
- **Existing panel layout order preserved:** Yes
- **Existing static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 9. Verification Results

- **git status:** Source + docs changes staged at commit time
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **removed-test search:** No `src/` artifacts
- **source-boundary search:** No DnD/auth/DB implementation in `package.json` / `src`; planning mentions only
- **editable hero search:** `EditorDraftWorkspace`, `EditableHeroSectionPanel`, `structuredClone`, hero props, `useState`, inputs in isolated editor/editable-panel paths
- **forbidden persistence/save search:** No `localStorage`/`use server`/draft APIs; explanatory “not saved” copy only in editable scaffold
- **schema-demo preservation search:** No editable workspace/panel in schema-demo
- **existing editor behavior preservation search:** `selectedSectionId`, `sectionOrder`, `showPageNav`, `EditorLayoutTree`, `resolveEditorSectionSelection` preserved
- **contact/provider search:** `CONTACT_DELIVERY_NOT_CONFIGURED` / 501 unchanged

## 10. Manual QA

Test:

```txt
/platform/editor?section=hero-main
```

Expected:

- **hero editable panel appears:** Yes — `EditableHeroSectionPanel` replaces hero read-only summary
- **eyebrow can be edited:** Yes
- **title can be edited:** Yes
- **description can be edited:** Yes
- **center preview updates locally:** Yes — `draftPage` drives renderer
- **selected preview marker remains:** Yes — URL `selectedSectionId` unchanged
- **selected panel/context remains understandable:** Yes — neutral selected section + hero edit notice
- **refresh loses changes:** Yes — server remount from seed
- **copy clearly says temporary/not saved:** Yes
- **no save/publish appears:** Yes

Also test:

```txt
/platform/editor?section=faq-preview-main
```

Expected:

- **non-hero stays read-only:** Yes
- **no editable FAQ fields appear:** Yes — non-hero notice only

Also test:

```txt
/platform/schema-demo
```

Expected:

- **no editable controls appear:** Yes

## 11. Commit

- **Commit created:** Yes (at push time)
- **Commit hash:** `3d60526`
- **Commit message:** `feat(platform): scaffold editable hero panel`
- **Pushed to main:** Yes

## 12. Remaining Caveats / Follow-Up

- First client state boundary — review draft reset UX on page change vs section change (key handles both).
- Empty required hero fields show parser unsupported fallback in preview (expected).
- `page-hero` and other section types still read-only.
- No auto-scroll, preview click selection, or persistence.

## 13. Recommended Sprint 140

**AtlasFront Sprint 140 — Editable Hero Panel Review And Draft Boundary**

Sprint 139 successfully adds local hero editing with isolated client state. The next bounded step is a review pass: confirm draft boundary holds under navigation edge cases, copy is consistently honest, and read-only panel purity is preserved before expanding to `page-hero` or planning persistence.
