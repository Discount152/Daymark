# Editor Shell Page Selection And Layout Tree Planning

**Sprint 129 — durable planning.** Defines how the read-only editor shell at `/platform/editor` should understand selected page, selected section, and layout tree **before** more editor UI is implemented. Sprint 128 shipped the shell scaffold — [`read-only-editor-shell-route-scaffold-report.md`](read-only-editor-shell-route-scaffold-report.md). Editor shell architecture — [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md).

Related: [`platform-layout-foundation-review.md`](platform-layout-foundation-review.md), [`platform-foundation-cutline-layout-direction-review.md`](platform-foundation-cutline-layout-direction-review.md), [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **How should page selection work next?** | Keep **read-only** `?page=<pageId>` as the source of truth; static seed site only; invalid id → home + honest message (already implemented). |
| **How should section selection be introduced?** | **After** a read-only layout tree exists; use **tree-driven** selection (links/query) before preview click overlays. Plan `?section=<sectionId>` — do not implement in Sprint 129. |
| **What is the first layout tree?** | **Read-only** left rail: site pages → selected page’s zones → containers → sections; optional audit warning badges; **no** DnD, handles, or reorder. |
| **What is Sprint 130?** | **Shipped** — read-only left layout tree on `/platform/editor` ([`read-only-editor-layout-tree-scaffold-report.md`](read-only-editor-layout-tree-scaffold-report.md)). |
| **What stays deferred?** | Client React selection state, preview click/hover outlines, editable panels, bottom audit strip, save/publish, auth, DB. |

**Sprint 129 does not implement any of the above in source** — planning only.

---

## 1. Page selection boundary

### Current state (Sprint 128)

| Mechanism | Behavior |
| --------- | -------- |
| Route | `/platform/editor` |
| Query param | `?page=<pageId>` optional |
| Resolver | `resolveEditorShellPagePreview()` — `basic-business-site` seed via `getSchemaDemoRenderSite()` |
| Invalid page | Falls back to home + `invalidPageMessage` |
| Navigation UI | `SchemaPreviewShell` seed page nav with `pageNavBasePath="/platform/editor"` |

### Decisions

1. **Keep query-param page selection** as the first read-only approach through Sprint 130+ until persistence exists. Server-rendered links (`<a href="/platform/editor?page=...">`) — no `useState` for selected page.
2. **Do not** add generated routes, dashboard page pickers, or persistence-backed page lists yet.
3. **Invalid page behavior** (keep): show home page, surface message in preview chrome — never silent wrong page, never fake “saved page list.”
4. **Where page selection UI lives (phased):**

   | Phase | UI location | Notes |
   | ----- | ----------- | ----- |
   | Sprint 128 (done) | Preview shell nav | Acceptable temporary bridge |
   | Sprint 130 (next) | **Left read-only tree** — page list + layout tree for selected page | Primary product direction |
   | Later | Top bar page dropdown | Only when many pages / accounts exist — not Sprint 130 |
   | Defer | Duplicate page nav only in preview forever | After left tree ships, consider slimming preview chrome nav |

5. **Editor shell vs `SchemaPreviewShell`:** Shared preview chrome remains valid for site frame + honest labels. **Page ownership** moves toward editor left rail over time; preview shell should not become the only page navigator in the product shell.

6. **Static seed only:** `siteId` is implicit (`basic-business-site`); no `?site=` until real multi-site persistence.

---

## 2. Section selection boundary

### Future needs (not implemented)

The editor must eventually bind:

- `sectionId` → section record in `page.sections[]`
- `sectionType` → registry / builder metadata
- `zoneId` / `containerId` → layout placement context
- `BuilderPanelModel` → right panel focus

### Decisions

1. **Plan section selection; do not implement in Sprint 129 or 130.**
2. **First section selection mechanism (recommended):** `?section=<sectionId>` query param on `/platform/editor`, combined with **layout tree click** (plain links, server-rendered) — same pattern as page selection.
3. **Prefer layout-tree-based selection before preview click overlays.** Tree establishes canonical placement context (zone/container) before canvas interaction.
4. **Defer preview click / hover / outline selection** until a dedicated editor interaction sprint after read-only tree + query selection work.
5. **Invalid / missing section behavior:**

   | Case | Behavior |
   | ---- | -------- |
   | Unknown `section` id | Ignore param or show message; do not break preview render |
   | Section id not in layout tree | Still list in flat `sections[]` if present; tree shows orphan warning via layout audit |
   | Missing builder metadata | Existing `BuilderPanelModelSummary` “missing metadata” status — no fake controls |

6. **Do not** add `selectedSectionId` to React client state in Sprint 130 — URL + server resolution only.

---

## 3. Layout tree boundary

### What the tree represents

For the **selected page** (from `?page=` or home):

```txt
Site (static seed name)
└── Pages (seed page ids / titles)     ← Sprint 130 page list
    └── Selected page
        └── Zones (getPageLayoutZones)
            └── Containers
                └── Sections (id + type)
```

Data sources (existing platform — no new schema):

| Node | Source |
| ---- | ------ |
| Pages | `SiteSchema.pages` / `getSitePageById` |
| Zones | `getPageLayoutZones(page)` — implicit main if no `page.layout` |
| Containers | `zone.containers` |
| Sections | `getSectionsForContainer(page, container)` |
| Section type | `PageSectionSchema.type` |

### Decisions

1. **First layout tree is read-only** — display + navigation links only.
2. **Lives in the left panel** (new shell region), not in schema-demo diagnostics.
3. **Shows zones → containers → sections** in layout order (not flat `page.sections[]` order alone).
4. **Warning badges (Sprint 130 or 131):** surface non-blocking counts or icons from `getPageLayoutFullAudit(page)` at zone/container/section level where applicable — do not dump full audit JSON in editor shell (keep dumps on schema-demo).
5. **Integrates with builder panels:** tree selection eventually drives which panel is highlighted; Sprint 130 may show tree without section query param yet.
6. **Selection before movement:** tree may highlight selected section via URL in Sprint 131; **DnD/move/reorder** remains a dedicated future sprint obeying placement + responsive rules.
7. **No drag handles, ghost blocks, or reorder** in tree until explicit DnD sprint.

---

## 4. Editor shell region update

### Sprint 127 plan vs Sprint 128 shipped

| Region | Sprint 128 | Sprint 129 planning |
| ------ | ---------- | ------------------- |
| Top bar | Shipped — honest read-only copy | Unchanged |
| Center preview | Shipped — `SchemaPreviewShell` + `SchemaPageRenderer` | Unchanged |
| Right panel | Shipped — `BuilderPagePanelModels` | Unchanged until section selection |
| Left rail | **Deferred** | **Next source slice (Sprint 130)** |
| Bottom audit strip | Deferred | Still deferred |

### Next region addition

**Add left read-only page + layout tree region** in Sprint 130:

- Width: reserve ~`14–18rem` at `lg+`; stack above preview on small screens if needed.
- Content: seed page list + layout tree for current page.
- **Do not** implement in Sprint 129.

**Defer:** bottom audit strip, top-only page selector, right panel editable controls.

---

## 5. Selected state model (planned shape)

Conceptual type for **future** implementation (not exported from source in Sprint 129):

```ts
type EditorSelectionState = {
  siteId: string;           // static seed now; persisted id later
  pageId: string;           // from ?page= or default home
  sectionId?: string;       // from ?section= later
  zoneId?: string;          // derived when section selected from tree
  containerId?: string;     // derived when section selected from tree
};
```

### What belongs now vs later

| Field | Sprint 128–130 | Persistence phase |
| ----- | -------------- | ----------------- |
| `siteId` | Constant seed (`basic-business-site`) | DB site record |
| `pageId` | `?page=` query | Saved last-opened page (optional) |
| `sectionId` | Planned `?section=` (Sprint 131+) | Optional saved selection |
| `zoneId` / `containerId` | Derived from layout helpers when section known | Same |

### URL mapping (recommended)

| Param | Purpose | Sprint |
| ----- | ------- | ------ |
| `page` | Selected page id | 128 done, 130 tree links |
| `section` | Selected section id | 131+ (after tree) |
| `site` | **Defer** until multi-site persistence | — |

### React client state

**Do not add** `useState` / `useReducer` for editor selection in Sprint 130. Server components + URL are sufficient for read-only scaffold and keep refresh/share behavior honest.

---

## 6. Builder panel integration

### Current state

`BuilderPagePanelModels` lists **all** sections on the selected page in **flat** `page.sections[]` order (documented in component copy — may differ from layout container order).

### Phased recommendations

| Phase | Right panel behavior |
| ----- | -------------------- |
| Sprint 130 | Keep **all panels visible**; tree added on left without panel filtering |
| Sprint 131 | Add **selected-section highlight** (visual only) when `?section=` active; still read-only |
| Later | Option: scroll-to / collapse non-selected panels — evaluate after highlight |
| Much later | Single selected panel only — risks hiding context; not first UX |

**Do not** duplicate builder field definitions in shell components — continue `getBuilderPanelModelsForPage()` / `createBuilderPanelModel()`.

**Future enhancement:** optional “layout order” panel sort using `getSectionsForContainer` traversal — separate sprint; not required for Sprint 130.

---

## 7. Preview interaction boundary

| Interaction | Decision |
| ----------- | -------- |
| Click section in preview to select | **Defer** until post–tree + query selection |
| Hover outline | **Defer** |
| Selected section outline in preview | **Defer** |
| Drag handles / resize | **Defer** — DnD sprint |
| Ghost blocks | **Defer** |

**Sprint 130–131:** selection via **left tree links** (and later `?section=`), not canvas events.

---

## 8. Layout audit / warning integration

### Existing audits

`getPageLayoutFullAudit(page)` combines structure, placement, and responsive layers.

### Editor shell surfacing (planned)

| Surface | Sprint | Content |
| ------- | ------ | ------- |
| Schema-demo summaries | Today | Full audit dumps — **stay on schema-demo** |
| Left layout tree badges | 130 or 131 | Compact warning indicators per page/zone/container |
| Right builder panel | Later | Section-level metadata gaps (partially exists) |
| Bottom audit strip | **Defer** | Not Sprint 130 |

**Rule:** Warnings are **non-blocking** read-only signals — never fake “fixed” or auto-repair UI.

---

## 9. Persistence / auth boundary

All selection and layout tree work in Sprint 130–131 remains:

- Static seed site (`basic-business-site`)
- No saved selected page or section
- No user accounts or site ownership
- No database-backed editor state
- No drafts, autosave, or publishing
- Pre-auth `/platform/editor` only — Phase 2 `/app/sites/[siteId]/editor` unchanged in planning

Honest copy in shell chrome must continue to state read-only / static seed / no save or publish.

---

## 10. First safe implementation slice

### Sprint 130 — shipped

Read-only left layout tree — [`read-only-editor-layout-tree-scaffold-report.md`](read-only-editor-layout-tree-scaffold-report.md).

### Sprint 131 — shipped (planning)

Section selection — [`editor-shell-section-selection-planning.md`](editor-shell-section-selection-planning.md).

### Recommended: Sprint 132 — Read-Only Editor Section Selection Scaffold

- Implement `?section=`, tree section links, panel highlight (read-only)

### Not recommended unless planning blocked

- Editor Shell Selection Planning Follow-Up — boundaries are clear after this doc
- Read-Only Editor Shell Repair — Sprint 128 route is sound
- Pause / Business Direction — unchanged

---

## Dependency map

```txt
Sprint 128: /platform/editor shell (top, preview, right panel)
Sprint 129: this planning doc
Sprint 130: left read-only page + layout tree (shipped)
Sprint 131: section selection planning (shipped)
Sprint 132: ?section= + panel highlight implementation
Later: preview interaction → editable panels → persistence → DnD → publish
```

---

*Last updated: Sprint 130 — layout tree scaffold shipped; Sprint 131 = section selection planning.*
