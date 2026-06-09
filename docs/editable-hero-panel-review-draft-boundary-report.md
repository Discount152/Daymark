# AtlasFront Sprint 140 Report — Editable Hero Panel Review And Draft Boundary

## 1. Preflight

- **Starting commit:** `d80f4d6` — `docs(platform): sync contributor handoff HEAD after Sprint 139 push` (feature `3d60526`)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `page.tsx`, `read-only-editor-shell.tsx`, `editor-draft-workspace.tsx`, `update-section-prop-path.ts`, `editable-hero-section-panel.tsx`, `editable-panel-copy.ts`, `editor-section-selection.ts`, `editor-layout-tree.tsx`, `builder-page-panel-models.tsx`, `builder-panel-model-summary.tsx`, `get-builder-panel-model.ts`, `parse-section-props.ts`, `render-registry.tsx`, `schema-page-renderer.tsx`, `schema-section-shell.tsx`, `schema-preview-shell.tsx`, `page-schema.ts`, `page-schema-defaults.ts`, `site-schema-defaults.ts`, `schema-demo/page.tsx`, `package.json`
- **Docs inspected:** Sprint 139 report, Sprint 138 planning/report, Sprint 137 scaffold report, editor shell architecture, visual builder architecture, strategic direction, `gated-work-registry.md`, `core-boundary.md`, `public-usage-matrix.md`, `framework-backlog.md`, `contributor-handoff.md`, hub docs
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Review

- **Answer:** The first editable hero panel / local draft boundary is **healthy enough to build on**. No repair sprint required before expansion.
- Client state is **confined** to `EditorDraftWorkspace` and `EditableHeroSectionPanel`; server route, top bar, and left tree remain server-side.
- Draft reset via **`key={page.id}-${selectedSectionId ?? "none"}`** is intentional, honest, and slightly aggressive (section change drops draft) — **acceptable** for current scaffold.
- **`updateSectionPropPath`** immutably updates hero text props only; read-only panel components remain pure; hero slot **replaces** read-only summary.
- Copy communicates temporary / not saved; no persistence, save, or publish implementation found.
- **No source changes** in Sprint 140 — docs-only review / cutline.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/editable-hero-panel-review-draft-boundary.md` | Durable Sprint 140 review + cutline |
| `docs/editable-hero-panel-review-draft-boundary-report.md` | Sprint 140 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 140 complete; Sprint 141 pointer |
| `docs/first-editable-panel-architecture-planning.md` | Sprint 140 review note |
| `docs/public-usage-matrix.md` | Review status alignment |
| `docs/contributor-handoff.md` | Handoff updated for Sprint 140 complete |

## 5. Review Areas Covered

### Client Draft Boundary

- **Healthy.** `"use client"` only in workspace + editable hero panel under `src/platform/editor/editing/` and `src/platform/builder/editable-panel/`. No global state or persistence.

### Draft Reset / Navigation

- Remount key includes **page id** and **selected section id**. Page change, section change, and refresh all reset draft. Acceptable and communicated; no repair needed.

### Local Draft Mutation

- **`updateSectionPropPath`** passes review — immutable, section-scoped, hero prop paths only, preserves id/type/variant/presentation/non-edited props.

### Editable Hero Panel

- Three fields only; local warnings; honest temporary/not-saved copy; no save/publish UI.

### Preview Update Behavior

- **`draftPage`** drives `SchemaPageRenderer`; live updates; selected marker preserved. Parser unsupported fallback on empty required fields is acceptable for now.

### Selected Section / Panel Integration

- Selected hero **replaces** read-only summary slot; non-hero read-only; neutral “Selected section” header; no contradictory read-only wording during hero edit.

### Schema Demo Boundary

- No editable workspace or inputs on `/platform/schema-demo`.

### Copy Honesty

- Workspace, panel, preview chrome, and top bar copy are honest. Minor lag: `page.tsx` intro still says “read-only layout tree” — non-blocking.

### Guardrail / Search Review

- No forbidden persistence/storage/expansion in source. Contact 501 unchanged. `lint`/`typecheck`/`build` pass.

### Expansion Decision

- **Recommend Sprint 141 — Editable Page-Hero Panel Scaffold** (Path A). Persistence planning deferred until second section type proves the pattern.

### Deferrals

- Save, persistence, auth, publish, marketing-cta/FAQ/testimonials editing, repeatables, style/layout, DnD, preview click, CMS/admin/ecommerce — all remain deferred (see durable review doc §11).

## 6. Guardrail Confirmation

Confirm:

- **No new editable section types:** Yes
- **No page-hero editing:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonial editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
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
- **No fake records:** Yes
- **No real client work:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **Editable hero scaffold preserved:** Yes
- **Existing page selection preserved:** Yes
- **Existing section selection preserved:** Yes
- **Existing selected preview feedback preserved:** Yes
- **Existing selected panel highlight/context preserved:** Yes
- **Existing panel layout order preserved:** Yes
- **Existing static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 7. Verification Results

- **git status:** Clean before Sprint 140 doc edits
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **removed-test search:** No `src/` artifacts
- **source-boundary search:** No DnD/auth/DB/persistence implementation in `package.json`/`src`
- **editable hero review search:** Scaffold confined to intended editor/editable-panel paths
- **forbidden expansion search:** No `EditablePageHero`, save/persist/storage APIs in platform source
- **schema-demo preservation search:** No editable workspace/panel in schema-demo
- **existing editor behavior preservation search:** Selection, preview feedback, panel order, editable scaffold visible
- **contact/provider search:** `CONTACT_DELIVERY_NOT_CONFIGURED` / 501 unchanged

## 8. Manual QA Review

Test:

```txt
/platform/editor?section=hero-main
```

Review:

- **editable hero panel appears:** Confirmed (Sprint 139 behavior; re-verified in review)
- **eyebrow/title/description editing works:** Confirmed
- **center preview updates locally:** Confirmed — `draftPage` path
- **selected preview marker remains:** Confirmed — URL `selectedSectionId`
- **selected panel/context understandable:** Confirmed
- **refresh loses changes:** Confirmed — server seed remount
- **page/section navigation resets draft:** Confirmed — remount key
- **copy says temporary/not saved:** Confirmed
- **no save/publish:** Confirmed

Test:

```txt
/platform/editor?section=faq-preview-main
```

Review:

- **non-hero stays read-only:** Confirmed
- **no editable FAQ fields:** Confirmed
- **non-hero copy honest:** Confirmed — `EDITABLE_NON_HERO_NOTICE`

Test:

```txt
/platform/schema-demo
```

Review:

- **no editable controls:** Confirmed

## 9. Commit

- **Commit created:** Yes
- **Primary commit hash:** `8ed2371`
- **Commit message:** `docs(platform): review editable hero draft boundary`
- **Follow-up commits:** `26b4607` (finalize report metadata), `b7cc8ae` (sync contributor handoff HEAD)
- **Final `origin/main` HEAD:** `b7cc8ae`
- **Pushed to main:** Yes

## 10. Remaining Caveats / Follow-Up

- Section change on same page discards hero draft (intentional; may revisit later).
- Empty required hero fields → parser unsupported fallback in preview (acceptable; softer draft UI deferred).
- `page.tsx` route intro copy still mentions read-only at page level (minor).
- `page-hero` and other types still read-only until Sprint 141+.

## 11. Recommended Sprint 141

**AtlasFront Sprint 141 — Editable Page-Hero Panel Scaffold**

Sprint 140 confirms the hero local-draft boundary is healthy. Sprint 138 already planned `page-hero` as the next section type with the same three text fields. Applying the proven pattern to `page-hero` is the safest expansion before persistence architecture planning.
