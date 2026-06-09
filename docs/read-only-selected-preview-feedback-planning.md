# Read-Only Selected Preview Feedback Planning

**Sprint 136 — durable planning.** Defines how `/platform/editor` should show **passive selected-section feedback** in the center preview before implementation. Section selection shipped Sprint 132 — [`read-only-editor-section-selection-scaffold-report.md`](read-only-editor-section-selection-scaffold-report.md). Chrome nav cleanup Sprint 134 — [`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md). Panel layout order Sprint 135 — [`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md). Prior deferral context — [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md).

Related: [`editor-shell-section-selection-planning.md`](editor-shell-section-selection-planning.md), [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **What is preview feedback for?** | Read-only **context confirmation** — the selected tree section corresponds to this rendered block in the center preview. Not editing, DnD, or persistence. |
| **Recommended feedback type (Sprint 137)?** | **Passive outline/ring + small non-interactive label** on the selected section wrapper — no click/hover/drag handlers. |
| **Where should it live?** | **`SchemaSectionShell`** (per-section wrapper) fed by optional `selectedSectionId` on **`SchemaPageRenderer`**, passed from **`ReadOnlyEditorShell` only**. |
| **Selection source?** | Existing **URL-only** `?section=` → `resolveEditorSectionSelection` → `selectedSectionId` string (already derived in shell). No React client state. |
| **Invalid / missing section?** | **No preview feedback** when `sectionSelection.status !== "selected"`. Missing builder metadata does **not** block feedback if section exists and renders. |
| **Schema-demo?** | **Unchanged** — do not pass `selectedSectionId`; no preview feedback by default. |
| **Auto-scroll / focus?** | **Defer** — static passive feedback only in Sprint 137. |
| **What is Sprint 137?** | **Shipped** — read-only preview scaffold ([`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md)). |

**Sprint 136 did not implement source** — planning only. **Sprint 137 shipped** passive preview feedback on `/platform/editor`.

---

## 1. Preview feedback purpose

Preview feedback closes the last visible gap in the read-only selection loop:

```txt
URL ?section=
  → resolveEditorSectionSelection
  → left tree highlight (aria-current)
  → EditorSelectedSectionContext (right rail)
  → BuilderPagePanelModels highlight
  → SchemaPageRenderer (full page — no selection coupling today)
```

### What feedback should communicate

| User question | Answer preview feedback provides |
| ------------- | -------------------------------- |
| “Which block did I select in the tree?” | This outlined region in the preview is that section. |
| “Does the tree match what I see?” | Visual anchor on the rendered section, not a second picker. |

### What feedback must not imply

| Risk | Guardrail |
| ---- | --------- |
| Click to edit | No `onClick`, no buttons, no `cursor-pointer` on section wrappers |
| Drag to move | No drag handles, `draggable`, or grab cursor |
| Resize / inline edit | No resize handles, `contentEditable`, or inputs in preview |
| Save / publish | Copy remains “read-only”; no draft chrome |
| Live editing | No toolbars, hover overlays, or floating controls |

**Verdict:** Preview feedback is **context feedback**, not editor interaction.

---

## 2. Feedback type options

| Option | Description | Classification | Notes |
| ------ | ----------- | -------------- | ----- |
| **Passive outline/ring** | Subtle `ring` or `outline` on selected section wrapper | **Safe now (Sprint 137)** | Primary recommendation; pair with honest copy |
| **Small selected label** | Non-interactive badge, e.g. “Selected section (read-only)” | **Safe now (Sprint 137)** | Complements ring; use text + not color alone |
| **`data-schema-section-id` only** | Stable DOM id attribute without visible styling | **Useful as foundation** | Required for targeting; insufficient alone for users |
| **Chrome-side summary only** | Extend preview shell header with section name | **Useful later / optional** | Right rail already has `EditorSelectedSectionContext`; redundant as sole feedback |
| **Auto-scroll into view** | Scroll preview to selected section | **Defer** | Implies focus management; may need client behavior |
| **Preview click selection** | Click section in preview to set `?section=` | **Too interactive — defer** | Separate interaction sprint after passive feedback stable |
| **Hover outline** | Highlight section on mouseover | **Too interactive — defer** | Implies canvas tooling |
| **No preview feedback** | Current state | **Superseded** | Acceptable through Sprint 135; alignment gap now primary |

### Recommended Sprint 137 combination

1. Add `data-schema-section-id={section.id}` on every `SchemaSectionShell` (foundation).
2. When `selectedSectionId === section.id`, apply read-only ring/outline classes.
3. Add a small **non-interactive** label (visually subtle, accessible name).
4. Keep `SchemaPreviewShell` chrome copy stating preview is read-only.

---

## 3. Renderer integration boundary

### Current render stack (inspected)

| Component | Role today |
| --------- | ---------- |
| `ReadOnlyEditorShell` | Derives `selectedSectionId` from `sectionSelection`; passes to tree + panels only |
| `SchemaPreviewShell` | Site/page chrome; wraps children; no section awareness |
| `SchemaPageRenderer` | Walks zones → containers → sections; calls `renderSection(section)` |
| `SchemaLayoutZoneShell` | `data-layout-zone-id`, `data-layout-zone-type` |
| `SchemaLayoutContainerShell` | `data-layout-container-id`, `data-layout-container-type` |
| `SchemaSectionShell` | Presentation spacing/tone only — **no `section.id` on DOM today** |

`section.id` is used as React `key` in `renderSection` but is **not** exposed as a stable wrapper attribute for CSS/query targeting.

### Recommended integration (Sprint 137 — not Sprint 136)

```txt
ReadOnlyEditorShell
  selectedSectionId (from URL resolution)
    → SchemaPageRenderer { page, selectedSectionId? }
        → renderSection(section)
            → SchemaSectionShell {
                 sectionId: section.id,
                 isSelected: selectedSectionId === section.id
               }
```

| Layer | Change in 137? | Rationale |
| ----- | -------------- | --------- |
| `ReadOnlyEditorShell` | Pass `selectedSectionId` into `SchemaPageRenderer` | Editor-only wiring |
| `SchemaPageRenderer` | Optional `selectedSectionId?: string \| null` | Default `null` — schema-demo unchanged |
| `SchemaSectionShell` | `sectionId`, `isSelected` (or compare inside renderer) | Single wrapper per rendered section |
| `SchemaLayoutZoneShell` / container | No selection styling in 137 | Section-level feedback sufficient |
| `SchemaPreviewShell` | Optional one-line “selected section” in chrome | **Defer** — prefer in-section label first |

### Schema-demo boundary

- `/platform/schema-demo` uses `SchemaPageRenderer` without `selectedSectionId`.
- Default prop `null` / omitted → no ring, no label, no `data-selected-section`.
- Opt-in later only if dev route needs selection proofs (not required now).

### Unsupported section types

- Sections without registry module still render via `UnsupportedSection` inside `SchemaSectionShell`.
- Selection feedback applies to the **shell wrapper**, not registry success — same as tree/panel selection today.

---

## 4. URL / selection source boundary

Preview feedback must use the **existing server-resolved selection model** — no new state channel.

| Source | Field / behavior |
| ------ | ---------------- |
| Query | `?page=`, `?section=` parsed in `page.tsx` |
| Resolver | `resolveEditorShellPagePreview(pageParam, sectionParam)` |
| Section | `resolveEditorSectionSelection(page, sectionId)` |
| Shell | `selectedSectionId` when `status === "selected"`, else `null` |

### Rules

1. **No React client selection state** — no `useState` / `useReducer` for selection in editor.
2. **No persistence** — feedback reflects URL on each server render / navigation only.
3. **No save behavior** — feedback does not write or mutate seed data.
4. **Same id everywhere** — tree, context, panel, and preview must use `sectionSelection.sectionId` string equality.

---

## 5. Invalid / missing section behavior

| Case | Current behavior | Preview feedback (137) |
| ---- | ---------------- | ------------------------ |
| No `?section=` | `status: "none"` | No outline/label |
| Invalid section id on page | `status: "invalid"` + context message | No outline/label |
| Valid section, unsupported type | Selected; renders `UnsupportedSection` | Outline on shell if section renders |
| Missing builder metadata | Selected; honest tree/panel copy | Outline allowed — metadata not required for render |
| Section in `page.sections[]` but not in layout refs | Orphan; still in tree/panels (end) | Outline if renderer outputs section (via orphan append path) |
| Layout references missing section id | Audit warnings; section may not render | No outline if section not in DOM |
| Wrong-page section after invalid page fallback | Re-resolved against **displayed** page → often invalid | No outline unless id exists on displayed page |

**Verdict:** Preview feedback appears **only** when `sectionSelection.status === "selected"` and the section is actually rendered in the preview DOM.

---

## 6. Accessibility / honest UI

### Requirements for Sprint 137

| Requirement | Implementation direction |
| ----------- | ------------------------ |
| Not color-only | Ring **plus** visible label text or `aria-label` on wrapper |
| No fake buttons | Label is `<span>` / text, not `<button>` |
| No pointer cursor | `cursor: default` on selected wrapper |
| No draggable affordance | No `draggable`, no grab cursor |
| Selected state announced | Consider `aria-current="true"` on selected section wrapper (mirror tree/panel) |
| Honest copy | Label includes “read-only” or “preview only” |
| No hidden interactivity | No `tabIndex` that implies focusable control unless scroll focus deferred sprint |

### Existing patterns to mirror

- Tree section links: `aria-current` on `Link`
- Panel: `aria-current` on selected `article`
- Context: `role="status"` for invalid/none states

Preview wrapper should **not** steal keyboard focus from tree navigation in Sprint 137.

---

## 7. Styling boundary

### Allowed in Sprint 137

| Mechanism | Example |
| --------- | ------- |
| Read-only class | `schema-section-shell--selected-read-only` |
| Subtle outline/ring | `ring-2 ring-primary/40` (project tokens) |
| Small label | Absolute or block-start badge, non-interactive |
| Data attributes | `data-schema-section-id`, `data-selected-section="true"` |

### Not allowed

| Mechanism | Why |
| --------- | --- |
| Drag handles | DnD deferred |
| Resize handles | Editing deferred |
| Hover toolbar | Interaction deferred |
| Floating edit button | Implies editing |
| `onClick` / `onPointerDown` | Preview click selection deferred |
| `contentEditable` | Editing deferred |
| `<input>` / `<textarea>` / `<select>` in preview | Editing deferred |

Styling must read as **inspection chrome**, not **canvas tooling**.

---

## 8. Scroll / focus boundary

| Option | Decision |
| ------ | -------- |
| Auto-scroll selected section into view | **Defer** |
| `scrollIntoView` on mount | **Defer** — client effect; disorienting on page load |
| Focus trap in preview | **Defer** |
| Static passive ring/label at natural document position | **Sprint 137** |

If users cannot see off-screen sections, tree + panel context remain sufficient until scroll sprint.

---

## 9. Relationship to future editing

Preview feedback is a **stepping stone**, not editing.

```txt
Sprint 132: URL selection + tree + panel
Sprint 134–135: chrome + panel order alignment
Sprint 137 (planned): passive preview outline/label
Later: preview click → same ?section= URL (no new state)
Later: editable panel controls bound to selected section
Later: DnD/reorder, persistence, publish
```

Passive outline establishes:

- Stable per-section DOM anchors (`data-schema-section-id`)
- Editor-only optional prop path into renderer
- Visual language for “selected block” without mutating content

Future preview click selection should **reuse** `?section=` URLs (same as tree), not introduce parallel client selection state.

---

## 10. Sprint 137 implementation boundary

**Recommended next sprint:** **AtlasFront Sprint 137 — Read-Only Selected Preview Feedback Scaffold**

### In scope (137)

| Item | Detail |
| ---- | ------ |
| `SchemaSectionShell` | Accept `sectionId`; emit `data-schema-section-id` |
| `SchemaPageRenderer` | Optional `selectedSectionId?: string \| null` (default null) |
| `ReadOnlyEditorShell` | Pass `selectedSectionId` to renderer inside preview |
| Selected styling | Passive ring/outline + small read-only label |
| Schema-demo | No prop — default unchanged |
| Copy | Shell or section label states read-only preview feedback |

### Out of scope (137)

- Preview click / hover selection
- Auto-scroll / focus management
- Zone/container selection params
- Editable controls, DnD, persistence, auth
- Changes to `?section=` resolution rules
- Schema-demo opt-in selection UI

### Blockers found in Sprint 136 planning

**None.** Renderer boundary is clear; only missing piece is `section.id` on `SchemaSectionShell` DOM — small, bounded addition.

---

## 11. Deferrals

- Preview click selection
- Hover outlines / toolbars
- Auto-scroll / focus into selected section
- Zone/container-level preview feedback
- Preview breakpoint toggle
- Editable panel controls
- Drag-and-drop, move/reorder
- Draft/save/publish, auth, database, persistence
- CMS/admin/ecommerce/provider work
- Route generation / publish system

---

## Dependency map

```txt
Sprint 132: ?section= + tree + panel highlight
Sprint 134: editor preview nav cleanup
Sprint 135: panel layout order alignment
Sprint 136: preview feedback planning (this doc)
Sprint 137 (next): passive preview outline/label scaffold
Later: preview click → editable panels → persistence → DnD
```
