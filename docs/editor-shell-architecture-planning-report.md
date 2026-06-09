# AtlasFront Sprint 127 Report — Editor Shell Architecture Planning

## 1. Preflight

- **Starting commit:** `495255b` — `docs(platform): finalize Sprint 126 report metadata` (review `b77447b`)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `src/platform/schema/`, `rendering/`, `builder/`, `builder/panel/`, `src/app/platform/schema-demo/`, `package.json` — only platform app route is schema-demo; no editor route
- **Docs inspected:** Sprint 126 layout foundation review, Sprints 122–125 reports, cutline, visual-builder architecture, strategic direction, hub docs
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` pass (docs-only)

## 2. Summary Of Planning

- **Editor shell** = future product workspace (preview, panels, tree, save/DnD later); **starts read-only**.
- **`/platform/schema-demo`** stays dev scaffold; **does not become** the product editor.
- **Phase 1 route:** `/platform/editor` (Sprint 128 scaffold, pre-auth, static seeds).
- **Phase 2 route:** `/app/sites/[siteId]/editor` when persistence + auth exist.
- **Preview** reuses `SchemaPageRenderer` + `SchemaPreviewShell` — single render path.
- **Panels** reuse read-only `BuilderPagePanelModels` until persistence + validation.
- **No** fake draft/publish, accounts, DnD, or editor source in Sprint 127.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editor-shell-architecture-planning.md` | Durable editor shell architecture |
| `docs/editor-shell-architecture-planning-report.md` | Sprint 127 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 127 complete; Sprint 128 pointer |
| `docs/visual-builder-architecture-planning.md`, `docs/atlasfront-strategic-platform-direction.md`, `docs/core-boundary.md`, `docs/public-usage-matrix.md`, `docs/gated-work-registry.md` | Editor shell planning + route boundary |

## 5. Editor Shell Planning Areas Covered

### Editor Shell Purpose

Product workspace frame; read-only first; full editing/DnD/persistence deferred.

### Schema Demo Vs Editor Shell Boundary

Schema-demo = primitive proof; editor shell = separate product route; shared platform modules only.

### Future Route Boundary

Sprint 128: `/platform/editor`; later: `/app/sites/[siteId]/editor` with auth.

### Editor Shell Regions

Top bar, center preview, right panel in 128; left tree and bottom audit deferred.

### Preview Pane Boundary

`SiteSchema` / `PageSchema` → `SchemaPreviewShell` + `SchemaPageRenderer`; no duplicate renderer.

### Builder Panel Boundary

Read-only panel models from builder metadata; editable controls after persistence plan.

### Layout Tree Boundary

Read-only tree later; obeys placement + responsive rules; DnD separate sprint.

### Selected Page / Section Model

128: static site + optional `?page=`; section selection deferred.

### Draft / Preview / Published Boundary

No fake states; persistence phase owns draft/publish.

### Persistence / Auth / Account Boundary

Documented as future phases; not implied in main today.

### DnD Boundary

Reserved conceptually; no handles/ghosts/mutation until explicit sprint.

### First Safe Implementation Slice

**Sprint 128 — Read-Only Editor Shell Route Scaffold**

## 6. Guardrail Confirmation

Docs-only. No editor source. Contact **501** unchanged. Layout foundation untouched.

## 7. Verification Results

- **lint / typecheck / build:** Pass — `ƒ /platform/schema-demo` only (no editor route yet)
- **editable-control search:** Clean in `src/platform`
- **contact:** Unchanged

## 8. Commit

- **Commit created:** Yes
- **Commit hash:** `73d147c`
- **Commit message:** `docs(platform): plan editor shell architecture`
- **Pushed to main:** Yes (`origin/main`)

## 9. Remaining Caveats / Follow-Up

- Sprint 128 must not imply accounts or saved drafts.
- Section selection can follow shell scaffold if needed before editable panels.

## 10. Recommended Sprint 128

**AtlasFront Sprint 128 — Read-Only Editor Shell Route Scaffold**

Planning is clear; next safe step is non-editable `/platform/editor` using existing render + panel primitives.
