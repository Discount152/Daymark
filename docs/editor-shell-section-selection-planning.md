# Editor Shell Section Selection Planning

**Sprint 131 — durable planning.** Defines how `/platform/editor` should support **read-only section selection** before implementation. Layout tree shipped Sprint 130 — [`read-only-editor-layout-tree-scaffold-report.md`](read-only-editor-layout-tree-scaffold-report.md). Page/section/tree boundaries — [`editor-shell-page-selection-layout-tree-planning.md`](editor-shell-page-selection-layout-tree-planning.md).

Related: [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **What is section selection for?** | Read-only **navigation/context** linking tree row → builder panel → (later) preview — not editing, DnD, or persistence. |
| **How is selection stored?** | **URL-first:** `?page=` + optional `?section=` — no React client selection state in Sprint 132. |
| **How does the tree select?** | Section rows become **plain links** preserving `?page=` and adding `?section=` — `aria-current` on selected section. |
| **What does the right panel do?** | **All panels stay visible**; selected panel gets clear visual + `aria` marking — no filter/hide yet. |
| **What does preview do?** | **Sprint 137 shipped** — passive ring/label on selected section when `?section=` valid; no click/hover. |
| **What is Sprint 132?** | **Shipped** — read-only `?section=` ([`read-only-editor-section-selection-scaffold-report.md`](read-only-editor-section-selection-scaffold-report.md)). |

**Sprint 131 does not implement any of the above in source** — planning only.

---

## 1. Section selection purpose

Section selection answers: **“Which block on this page am I inspecting?”** in the editor shell.

| Connects | Role |
| -------- | ---- |
| Left tree section row | Canonical placement context (zone → container → section) |
| Right builder panel | Read-only control model for that section |
| Center preview (future) | Visual confirmation of the same section |
| Layout audits | Warnings stay non-blocking; selection does not “fix” issues |

### What selection is not

- Not editing props or saving drafts
- Not drag-and-drop or reorder
- Not persistence, accounts, or publish state
- Not a fake “active tool” or disabled form controls

### What selection is

- A **read-only focus model** so the shell can eventually show the right panel and preview context before editable controls exist.

---

## 2. URL / query param model

### Current (Sprint 130)

| Param | Behavior |
| ----- | -------- |
| `page` | Optional; static seed page id; invalid → home + message |

### Planned (Sprint 132+)

| Param | Behavior |
| ----- | -------- |
| `page` | Unchanged |
| `section` | Optional section id on the **resolved** page |

Example:

```txt
/platform/editor?page=page-lead-generation-home&section=hero-main
```

Home page without explicit page param:

```txt
/platform/editor?section=hero-main
```

### Decisions

1. **`?section=` is the first implementation approach** — same server-rendered pattern as `?page=`.
2. **URL-first, not React state** — `page.tsx` passes `section` to resolver; shell receives resolved selection; no `useState` / `useReducer` in Sprint 132.
3. **Invalid `section` id** — do not crash preview; show honest status (e.g. in preview chrome or tree header): unknown id, no selection applied; keep rendering the page.
4. **Section not on selected page** — ignore `section` param (or clear with message); never show a section from another page while preview shows current page.
5. **Page link changes** — page links in tree **omit** `section` (or only include section if it exists on target page). **Default:** page links clear `section` — simplest and avoids cross-page stale selection.
6. **No `zone` / `container` query params yet** — section id is enough; zone/container derived from layout helpers when needed for display.

### Conceptual resolved shape (planning only)

Extend editor preview resolution (Sprint 132) roughly as:

```ts
type EditorSectionSelectionResolution =
  | { status: "none" }
  | { status: "selected"; sectionId: string; zoneId: string; containerId: string }
  | { status: "invalid"; requestedSectionId: string; message: string };
```

---

## 3. Tree-driven selection

### Current (Sprint 130)

- Section rows: read-only `<li>` text, not links
- Page rows: `Link` with `?page=`

### Sprint 132 target

| Element | Behavior |
| ------- | -------- |
| **Page links** | `href` without `section` (clears selection on page change) |
| **Section rows** | `Link` with `?page=` (if non-home) + `&section=` |
| **Selected section** | `aria-current="true"` (or `location` if multiple — prefer `true` on section link) |
| **Zone / container rows** | Stay display-only — not selectable in 132 |
| **Selected page** | Keep existing `aria-current="page"` on page link |

### Link builder rules

- Home page: `/platform/editor?section=<id>`
- Other pages: `/platform/editor?page=<pageId>&section=<id>`
- Encode query values with `encodeURIComponent`

### Why tree-first (not preview click)

- Tree already exposes layout placement (zone/container).
- Avoids half-built canvas interaction before panel sync is proven.
- Matches Sprint 129 decision: preview click deferred to editor interaction phase.

---

## 4. Right panel behavior

### Current

`BuilderPagePanelModels` renders **every** section on the page in **flat** `page.sections[]` order.

### Sprint 132 recommendation

| Behavior | Decision |
| -------- | -------- |
| Visibility | **Keep all panels visible** |
| Selected panel | Distinct border/background + heading note “Selected section” |
| Non-selected | Unchanged styling, not collapsed |
| Order | **Keep flat order** in 132 — do not reorder to layout order yet |
| Missing metadata | Existing `BuilderPanelModelSummary` missing state; when selected, same honest message with stronger `aria-labelledby` context |

### Why not hide/filter yet

- Hiding panels feels like a mini-editor and hides adjacent context.
- Missing-metadata sections remain visible for developers.
- Layout-order sort is a separate refinement sprint.

### Sprint 132 implementation hint

- Pass optional `selectedSectionId?: string` into `BuilderPagePanelModels` / `BuilderPanelModelSummary` for styling only — no inputs.

---

## 5. Preview pane boundary

| Option | Sprint |
| ------ | ------ |
| No preview change | **132** (recommended) |
| Read-only “Viewing section X” label in `SchemaPreviewShell` chrome | Optional 132 if trivial |
| Selected section DOM outline / ring | Defer to **133+** read-only polish |
| Preview click to select | Defer to interaction sprint |
| Hover outlines | Defer |

**Sprint 132:** preview continues to render full page via `SchemaPageRenderer`; selection does not change render output.

Optional chrome line (honest, static):

> Selected section: `hero-main` (read-only — preview highlight not implemented yet).

---

## 6. Missing / unsupported metadata behavior

| Case | Selection behavior |
| ---- | ------------------- |
| Section id in `?section=` but not in `page.sections[]` | Invalid selection; message; no panel highlight |
| Section in flat list but not in layout tree | Still selectable if id matches `page.sections[]`; tree may show orphan warnings |
| Section in layout reference but missing from flat list | Invalid for selection; tree may show structure warning |
| Section exists, no builder metadata | **Selectable** — panel shows existing missing-metadata article |
| Section type unsupported by renderer | Selection still allowed; preview may use fallback; panel/metadata honest |

**Rule:** Selection must never throw or blank the shell.

---

## 7. Layout order vs flat panel order

| Surface | Order today |
| ------- | ----------- |
| Layout tree | Zone → container → **layout** section order |
| Right panel | Flat `page.sections[]` |

### Decision

- **Sprint 132:** keep flat panel order; highlight selected section only.
- **Future sprint (optional):** sort panel models with `getOrderedPageSections()` or tree walk — not blocking for selection scaffold.
- Document in UI copy if needed: panel order may differ from tree order until alignment sprint.

---

## 8. Accessibility / honest UI

| Expectation | Notes |
| ----------- | ----- |
| Section links | Real `<Link>` / `<a>`, not `<button>` pretending to save |
| Selected tree row | `aria-current` + visible selected styles |
| Selected panel | `aria-labelledby` / short “Selected” label in heading |
| Status messages | `role="status"` for invalid section / invalid page |
| No fake controls | No disabled inputs implying edit |
| Keyboard | Native link focus order; no roving tabindex in 132 |

---

## 9. Sprint 132 source boundary

### Sprint 132 — shipped

Implementation complete — see [`read-only-editor-section-selection-scaffold-report.md`](read-only-editor-section-selection-scaffold-report.md).

### Sprint 133 — shipped (review)

[`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md) — chrome nav Sprint 134; panel order Sprint 135. Preview feedback — [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md) (Sprint 137 shipped).

### Recommended: Sprint 134 — Editor Chrome Navigation Cleanup

Hide `SchemaDemoPageNav` on `/platform/editor` only.

---

## 10. Deferrals

| Item | When |
| ---- | ---- |
| Preview click / hover selection | Post–132 interaction sprint |
| Selected section outline in preview | Optional read-only polish sprint |
| Zone/container selection | After section selection stable |
| Panel order = layout order | Refinement sprint |
| Preview shell nav dedup with tree | Chrome cleanup sprint |
| Editable controls, validation UX | Persistence/editor sprints |
| DnD, move/reorder | Dedicated DnD sprint |
| Draft/save/publish, auth, DB | Platform infrastructure sprints |

---

## Dependency map

```txt
Sprint 128: editor shell route
Sprint 129: page/section/tree planning
Sprint 130: left layout tree
Sprint 131: this doc
Sprint 132: read-only ?section= + tree links + panel highlight
Later: preview outline → click selection → editable panels → persistence → DnD
```

---

*Last updated: Sprint 131 — editor shell section selection planning.*
