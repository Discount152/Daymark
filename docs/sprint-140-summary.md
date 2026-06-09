# AtlasFront Sprint 140 — Full Summary

**Sprint name:** Editable Hero Panel Review And Draft Boundary  
**Type:** Docs-first review / cutline (no source changes)  
**Status:** Complete — pushed to `origin/main`  
**Final HEAD:** `b7cc8ae` — `docs(platform): sync contributor handoff HEAD after Sprint 140 push`

---

## Executive summary

Sprint 140 reviewed the Sprint 139 editable hero scaffold and answered the main question:

> **Is the first editable hero panel / local draft boundary healthy enough to build on?**

**Yes.** The boundary is confined, honest, and buildable. **No repair sprint** is required before expansion.

**Recommended next step:** Sprint 141 — **Editable Page-Hero Panel Scaffold** (same local-draft pattern for `page-hero`). Persistence architecture planning remains deferred until a second editable section type proves the pattern.

---

## Preflight

| Item | Value |
| ---- | ----- |
| Starting commit | `d80f4d6` — sync contributor handoff after Sprint 139 (feature `3d60526`) |
| Working tree before edits | Clean |
| Pull status | Up to date with `origin/main` |
| Baseline checks | `pnpm lint`, `typecheck`, `build` — all pass |

### Source inspected

`page.tsx`, `read-only-editor-shell.tsx`, `editor-draft-workspace.tsx`, `update-section-prop-path.ts`, `editable-hero-section-panel.tsx`, `editable-panel-copy.ts`, `editor-section-selection.ts`, `editor-layout-tree.tsx`, `builder-page-panel-models.tsx`, `builder-panel-model-summary.tsx`, `get-builder-panel-model.ts`, `parse-section-props.ts`, `render-registry.tsx`, `schema-page-renderer.tsx`, `schema-section-shell.tsx`, `schema-preview-shell.tsx`, `page-schema.ts`, `page-schema-defaults.ts`, `site-schema-defaults.ts`, `schema-demo/page.tsx`, `package.json`

### Docs inspected

Sprint 139 report, Sprint 138 planning/report, Sprint 137 scaffold report, editor shell architecture, visual builder architecture, strategic direction, `gated-work-registry.md`, `core-boundary.md`, `public-usage-matrix.md`, `framework-backlog.md`, `contributor-handoff.md`, hub docs

---

## Review findings by area

### 1. Client draft boundary — Healthy

- `"use client"` confined to `EditorDraftWorkspace` and `EditableHeroSectionPanel` under platform editor paths.
- Server route (`page.tsx`), top bar, and left layout tree remain server-side.
- Left tree navigation uses URL `Link`s — selection is not client-driven.
- Single `draftPage` state in workspace — no global state, no persistence APIs.

### 2. Draft reset / navigation — Acceptable

```txt
draftWorkspaceKey = `${page.id}-${selectedSectionId ?? "none"}`
<EditorDraftWorkspace key={draftWorkspaceKey} initialPage={page} ... />
```

Inside workspace: `useState(() => structuredClone(initialPage))`.

| Event | Draft resets? | Communicated? |
| ----- | ------------- | ------------- |
| Full refresh | Yes | Yes |
| Page change (`?page=`) | Yes | Yes |
| Section change (`?section=`) | Yes | Yes |
| Typing in hero fields | No | N/A |

Reset on section change is slightly aggressive (e.g. switching `hero-main` → `faq-preview-main` on the same page drops unsaved hero edits) but matches Sprint 138 planning, prevents stale draft leakage, and is honestly communicated. **No repair needed.**

### 3. Local draft mutation — Correct

`updateSectionPropPath` in `update-section-prop-path.ts`:

- Immutable — returns new `PageSchema`, never mutates seed/server page.
- Updates only the matching section id.
- Hero prop paths only: `props.eyebrow`, `props.title`, `props.description`.
- Preserves section id, type, variant, presentation, and non-edited props.

### 4. Editable hero panel — Fit for purpose

- Only eyebrow, headline, and description are editable.
- Local warnings for empty title/description; typing is not blocked.
- Eyebrow optional.
- Copy clearly states temporary local draft / not saved.
- No save, publish, autosave, or account wording.

### 5. Preview update — Working as designed

- `SchemaPageRenderer` receives `draftPage` — live preview on typing.
- `selectedSectionId` still URL-driven — selected preview marker remains.
- Empty required fields → `parseHeroSectionProps` returns `null` → unsupported render fallback. Acceptable for now; softer draft-only fallback deferred.

### 6. Selected section / panel integration — Clean

- Selected hero **replaces** read-only `BuilderPanelModelSummary` slot — no duplicate panel.
- Non-hero sections remain read-only summaries in layout order.
- Neutral “Selected section” header; hero vs non-hero edit notices are distinct.
- Read-only panel components (`builder/panel/*`) remain pure — orchestration lives in workspace.

### 7. Schema-demo boundary — Preserved

- No `EditorDraftWorkspace`, `EditableHeroSectionPanel`, or editable inputs on `/platform/schema-demo`.
- Editable behavior is `/platform/editor` only.

### 8. Copy honesty — Honest enough to build on

**Present and correct:**

- Temporary local draft
- Not saved
- Refresh/navigation resets changes
- No save, autosave, publish, account, or database

**Minor non-blocking lag:**

- `page.tsx` route intro still mentions “read-only layout tree” at page level — workspace copy is authoritative during edit.
- `data-editor-shell="read-only"` on shell wrapper — developer marker only.

### 9. Guardrail / search review — Passed

- No `localStorage`, `sessionStorage`, `IndexedDB`, server actions, or draft APIs in platform editor source.
- No new editable section types, save/autosave/publish, auth, or database implementation.
- Contact API **501** `CONTACT_DELIVERY_NOT_CONFIGURED` unchanged.
- `lint`, `typecheck`, `build` pass; routes `ƒ /platform/editor` and `ƒ /platform/schema-demo` preserved.

---

## Manual QA review

### `/platform/editor?section=hero-main`

| Check | Result |
| ----- | ------ |
| Editable hero panel appears | Pass |
| Eyebrow / title / description editing | Pass |
| Center preview updates locally | Pass |
| Selected preview marker remains | Pass |
| Selected panel/context understandable | Pass |
| Refresh loses changes | Pass |
| Page/section navigation resets draft | Pass |
| Copy says temporary / not saved | Pass |
| No save/publish UI | Pass |

### `/platform/editor?section=faq-preview-main`

| Check | Result |
| ----- | ------ |
| Non-hero stays read-only | Pass |
| No editable FAQ fields | Pass |
| Non-hero copy honest | Pass |

### `/platform/schema-demo`

| Check | Result |
| ----- | ------ |
| No editable controls | Pass |

---

## What changed in Sprint 140

**Source:** No changes.

**Docs created:**

| Doc | Purpose |
| --- | --- |
| `docs/editable-hero-panel-review-draft-boundary.md` | Durable review + cutline |
| `docs/editable-hero-panel-review-draft-boundary-report.md` | Sprint evidence report |
| `docs/sprint-140-summary.md` | This full summary |

**Docs updated:**

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 140 complete; Sprint 141 pointer |
| `docs/first-editable-panel-architecture-planning.md` | Sprint 140 review note |
| `docs/public-usage-matrix.md` | Review status alignment |
| `docs/contributor-handoff.md` | Handoff updated |

---

## Commits (pushed to `main`)

| Hash | Message |
| ---- | ------- |
| `8ed2371` | `docs(platform): review editable hero draft boundary` |
| `26b4607` | `docs(platform): finalize Sprint 140 report metadata` |
| `b7cc8ae` | `docs(platform): sync contributor handoff HEAD after Sprint 140 push` |

---

## Guardrails confirmed

All Sprint 140 guardrails held. No new editable section types, no persistence, no save/publish/auth/database, no schema-demo editing, no drag/drop, no route generation, no provider/CMS/admin/ecommerce work. Editable hero scaffold and all prior editor behaviors preserved. Contact 501 unchanged.

---

## Remaining caveats

1. Section change on same page discards hero draft — intentional; may revisit if product requires draft retention across section picks.
2. Empty required hero fields show parser unsupported fallback in preview — acceptable; softer draft UI deferred.
3. `page.tsx` route-level copy still says read-only — minor polish opportunity.
4. `page-hero` and other section types remain read-only until Sprint 141+.

---

## Deferrals (unchanged)

Save, autosave, publish, database, auth, accounts, draft persistence, `marketing-cta` / FAQ / testimonials editing, repeatable fields, presentation/variant/layout editing, drag-and-drop, preview click selection, auto-scroll, CMS/admin/ecommerce, provider-backed contact.

---

## Recommended Sprint 141

**AtlasFront Sprint 141 — Editable Page-Hero Panel Scaffold**

Apply the proven local-draft pattern to `page-hero` with the same three text fields (`props.eyebrow`, `props.title`, `props.description`). Manual QA target: `/platform/editor?page=<non-home>&section=page-hero-main`. Still no persistence.

**Not recommended now:**

- Draft persistence architecture planning (wait until page-hero proves the pattern)
- Editable hero repair (boundary is healthy)
- Expansion planning doc (Sprint 138 + 140 already cut the line)
- Business pause (not indicated)

---

## Related documentation

- Durable review: [`editable-hero-panel-review-draft-boundary.md`](editable-hero-panel-review-draft-boundary.md)
- Sprint report: [`editable-hero-panel-review-draft-boundary-report.md`](editable-hero-panel-review-draft-boundary-report.md)
- Sprint 139 implementation: [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md)
