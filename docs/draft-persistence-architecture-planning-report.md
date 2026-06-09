# AtlasFront Sprint 143 Report — Draft Persistence Architecture Planning

## 1. Preflight

- **Starting commit:** `01b213e` — `docs(platform): update Sprint 142 report commit metadata` (review `6807ae2`)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `page.tsx`, `read-only-editor-shell.tsx`, `editor-draft-workspace.tsx`, `update-section-prop-path.ts`, `editable-hero-section-panel.tsx`, `editable-page-hero-section-panel.tsx`, `editable-panel-copy.ts`, `editor-section-selection.ts`, `editor-layout-tree.tsx`, `builder-metadata-registry.ts`, `builder-page-panel-models.tsx`, `parse-section-props.ts`, `render-registry.tsx`, `schema-page-renderer.tsx`, `schema-section-shell.tsx`, `schema-preview-shell.tsx`, `page-schema.ts`, `site-schema.ts`, `page-schema-defaults.ts`, `site-schema-defaults.ts`, `get-site-schema-default.ts`, `schema-demo/page.tsx`, `package.json`
- **Docs inspected:** Sprint 142 cutline/report, Sprint 141/139 reports, Sprint 138 planning, editor shell architecture, visual builder architecture, strategic direction, `gated-work-registry.md`, `core-boundary.md`, `public-usage-matrix.md`, `framework-backlog.md`, `contributor-handoff.md`, hub docs
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Planning

- **Answer:** AtlasFront should persist **page-level `PageSchema` draft snapshots** under **site ownership tied to accounts**, with **manual save only**, **separate publish**, and **client island + server write** boundary — no localStorage, fake saved state, or premature database work in Sprint 143.
- Draft shape matches today's `draftPage` — full page snapshot, not patches or field-level ops.
- Production persistence **requires auth/site ownership** — plan now, implement save after Sprint 144 ownership planning.
- Autosave, version history, publish, and strict save validation deferred; draft save may allow incomplete fields with warnings.
- **No source changes** — docs-only planning.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/draft-persistence-architecture-planning.md` | Durable Sprint 143 persistence architecture |
| `docs/draft-persistence-architecture-planning-report.md` | Sprint 143 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 143 complete; Sprint 144 pointer |
| `docs/editable-text-panels-review-persistence-cutline.md` | Sprint 143 planning note |
| `docs/first-editable-panel-architecture-planning.md` | Persistence planning cross-reference |
| `docs/public-usage-matrix.md` | Planning status |
| `docs/contributor-handoff.md` | Handoff updated |

## 5. Planning Areas Covered

### Draft Persistence Purpose

- Save working edits for return visits; preview from draft; published output separate. Not live site, autosave, or CMS-complete. Planning only.

### Draft Data Shape

- **Page-level `PageSchema` snapshot** for v1 save — matches `EditorDraftWorkspace`. Site container for ownership; multi-page via per-page records. Patches/field-ops deferred.

### Ownership Model

- Account → Site → PageDraft. No anonymous production drafts.

### Auth / Account Dependency

- Plan persistence now; **implement production save only after auth/site ownership**. No fake accounts.

### Manual Save Vs Autosave

- **Manual save v1**; autosave deferred until dirty-state/conflict design exists.

### Dirty State / Unsaved Changes

- Page-level dirty: `draftPage` vs `lastSavedDraft`. Navigation warnings planned. Section-change reset may relax after save exists.

### Reset / Revert Behavior

- Discard to last saved/seed; revert to published deferred; no version history v1.

### Draft / Preview / Published Boundary

- Client draft → saved draft → published snapshot (future). Preview renders draft. Schema-demo not published output.

### Server / Client Mutation Boundary

- Client island remains editor; future save POSTs full page JSON; server authz + store. Server Actions vs API routes deferred.

### Validation Before Save

- Draft save: shape + ownership; incomplete content allowed with warnings. Publish stricter later.

### Storage / Database Boundary

- Concepts only — Site, PageDraft JSON, future PublishedSnapshot. No ORM/package choice in Sprint 143.

### Versioning / History Boundary

- Last saved only; no history/undo v1.

### Publishing Boundary

- Save ≠ publish. Publish gated on validation, ownership, route generation.

### First Persistence Implementation Slice

- **Sprint 144:** Auth And Site Ownership Architecture Planning (recommended).
- First **implementation** after ownership: future Page Draft Save Boundary Scaffold.

### Deferrals

- Documented in planning doc §15.

## 6. Guardrail Confirmation

Confirm:

- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No auth/database/persistence:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No fake account state:** Yes
- **No server actions:** Yes
- **No API save route:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No wizard UI:** Yes
- **No editing for schema-demo:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonials editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No fake records:** Yes
- **No real client work:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **Editable hero scaffold preserved:** Yes
- **Editable page-hero scaffold preserved:** Yes
- **Existing page selection preserved:** Yes
- **Existing section selection preserved:** Yes
- **Existing selected preview feedback preserved:** Yes
- **Existing selected panel highlight/context preserved:** Yes
- **Existing panel layout order preserved:** Yes
- **Existing static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 7. Verification Results

- **git status:** Clean before Sprint 143 doc edits
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **removed-test search:** No `src/` artifacts
- **source-boundary search:** No save/auth/DB/persistence in source/package
- **persistence planning search:** Planning doc terms documented
- **forbidden implementation search:** No draft API or storage in platform source
- **schema-demo preservation search:** No editable/persistence in schema-demo
- **existing editor behavior preservation search:** Editable scaffolds + selection preserved
- **contact/provider search:** `CONTACT_DELIVERY_NOT_CONFIGURED` / 501 unchanged

## 8. Commit

- **Commit created:** Yes (at push time)
- **Primary commit hash:** `5336aba`
- **Commit message:** `docs(platform): plan draft persistence architecture`
- **Pushed to main:** Yes

## 9. Remaining Caveats / Follow-Up

- No save until auth/ownership planned and implemented.
- Page-level save first; site-level atomic save later.
- Dev-only save stub possible but not recommended before ownership planning.

## 10. Recommended Sprint 144

**AtlasFront Sprint 144 — Auth And Site Ownership Architecture Planning**

Draft persistence architecture is defined, but honest save requires knowing who owns a site and who may write drafts. Auth/ownership planning is the prerequisite before any save API, storage, or save UI.
