# Editor Shell Architecture Planning

**Sprint 127 — durable planning.** Defines editor shell boundaries before any editor source implementation. Layout foundation readiness: [`platform-layout-foundation-review.md`](platform-layout-foundation-review.md). Evidence: [`editor-shell-architecture-planning-report.md`](editor-shell-architecture-planning-report.md).

Related: [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md), [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **What is the editor shell?** | Future self-service **workspace** for preview, navigation, builder panels, layout awareness, and (later) save/DnD — starts **read-only**. |
| **Where does it live?** | **Not** `/platform/schema-demo`. **Phase 1 route:** `/platform/editor` (platform scaffold, pre-auth). **Phase 2+ (with accounts):** `/app/sites/[siteId]/editor` or dashboard equivalent — migrate without changing render path. |
| **What must it avoid?** | Fake accounts, fake draft/publish, editable controls, DnD, persistence, divergent render stack, turning schema-demo into product UI. |
| **First implementation slice (Sprint 128)?** | **Read-Only Editor Shell Route Scaffold** — shell chrome + preview + read-only panel models from static seeds; no editing, selection state, auth, or DB. |

---

## 1. Editor shell purpose

The editor shell is the **product-facing frame** around schema-driven site building. Eventually it hosts:

| Capability | Phase |
| ---------- | ----- |
| Site / page preview | Read-only first (Sprint 128+) |
| Page selection | Query-param or static first; state later |
| Section selection | After shell exists; before DnD |
| Builder panel / module controls | Read-only panel model first (Sprint 120) |
| Layout / placement / responsive awareness | Read-only tree/summary; audits visible in dev |
| Draft / preview / publish status | Persistence phase only — no fake UI |
| Save / autosave | Persistence phase |
| Drag-and-drop | Dedicated DnD sprint(s) after shell + selection |

**Sprint 127 does not implement any of the above in source** — planning only.

---

## 2. Schema demo vs editor shell

| | `/platform/schema-demo` | Future editor shell |
| --- | --- | --- |
| **Audience** | Developers / contributors proving primitives | Future small-business users (via product route) |
| **Purpose** | Low-level proof: registry, layout audits, alignment, seeds | Composed workspace: preview + panels + navigation |
| **UI** | Collapsible dev summaries, audit dumps | Product shell regions (chrome, preview, panels) |
| **Evolution** | **Frozen as dev scaffold** — extend only to prove new **foundation** primitives | **Product path** — grows toward editor UX |
| **robots** | noindex (stays) | noindex until product launch policy defined |

**Rule:** Do not rename or expand schema-demo into “the editor.” New behavior that belongs in the product workspace goes on the **editor shell route** (starting Sprint 128).

Schema-demo may still import shared platform modules (`SchemaPageRenderer`, `getPageLayoutFullAudit`, etc.) — **shared library, separate routes.**

---

## 3. Future route boundary

### Options considered

| Route pattern | Pros | Cons |
| ------------- | ---- | ---- |
| `/platform/editor` | Matches `platform/*` scaffold; no auth yet; easy static seed | Not final customer URL |
| `/platform/sites/[siteId]/editor` | Site id in URL early | Dynamic route before persistence may imply fake tenancy |
| `/app/editor` | App-like naming | Vague site scope pre-auth |
| `/dashboard/sites/[siteId]/editor` | Fits Phase 2 B2B / accounts | Requires auth, DB, tenancy — **not Sprint 128** |

### Recommendation

1. **Sprint 128 (pre-auth scaffold):** `src/app/platform/editor/page.tsx` → **`/platform/editor`**
   - Query params for scaffold only: e.g. `?page=<pageId>` (same pattern as schema-demo).
   - Static seed site (`basic-business-site`) until persistence exists.
   - `robots: noindex` like schema-demo.

2. **Phase 2 (persistence + auth):** Introduce **`/app/sites/[siteId]/editor`** (or `/dashboard/sites/[siteId]/editor`) as the **canonical** authenticated route; keep `/platform/editor` as internal/dev fallback or redirect.

3. **Published site:** Remains **separate** — generated/static routes from published schema (future); not the editor URL.

**Do not** implement routes in Sprint 127.

---

## 4. Editor shell regions

Conceptual layout (not pixel design):

```txt
┌─────────────────────────────────────────────────────────────┐
│ Top bar — site name, read-only status, future save/publish  │
├──────────┬──────────────────────────────┬───────────────────┤
│ Left     │ Center preview pane         │ Right builder     │
│ rail     │ (SchemaPreviewShell +       │ panel area        │
│ Site/    │  SchemaPageRenderer)        │ (BuilderPanel     │
│ page/    │                             │  models)          │
│ layout   │                             │                   │
│ tree     │                             │                   │
│ (future) │                             │                   │
├──────────┴──────────────────────────────┴───────────────────┤
│ Optional bottom — audits/debug (dev-only, defer Sprint 128) │
└─────────────────────────────────────────────────────────────┘
```

### Sprint 128 minimum (read-only shell)

| Region | Sprint 128 | Defer |
| ------ | ---------- | ----- |
| **Top bar** | Title + honest “Read-only editor shell” label | Save, publish, account menu |
| **Center preview** | Yes — reuse `SchemaPreviewShell` + `SchemaPageRenderer` | Breakpoint toggle UI |
| **Right panel** | Yes — `BuilderPagePanelModels` (flat section order) | Editable controls |
| **Left rail** | Optional stub (“Pages” list from seed nav) or defer | Full layout tree, DnD tree |
| **Bottom audit strip** | Defer | `getPageLayoutFullAudit` dump (keep on schema-demo) |

---

## 5. Preview pane boundary

- **Input data:** `SiteSchema` + selected `PageSchema` (from seeds initially).
- **Render path:** `SchemaPageRenderer` → render registry → same modules as future published site.
- **Chrome:** `SchemaPreviewShell` for read-only site frame (Sprint 118).
- **Layout traversal:** Existing zone → container → section path (Sprints 122–123).
- **Rule:** No second “editor preview renderer.” Editor preview **is** the platform renderer inside shell chrome.

---

## 6. Builder panel boundary

- **Source of truth for controls (future):** `BuilderModuleMetadata` + `createBuilderPanelModel()` (Sprint 120).
- **Sprint 128:** Display **read-only** `BuilderPagePanelModels` — no `<input>`, no `onChange`, no save.
- **Order:** Flat `page.sections[]` until **selected section** exists; then panel may filter to selection (later sprint).
- **Validation:** Prop parsers enforce render-time rules; builder `required` stays documentary until editor validation sprint.
- **Do not** duplicate field definitions in shell components.

---

## 7. Layout tree boundary

Future left rail shows:

- Zones → containers → section ids (from `page.layout` or implicit main zone)
- Placement rule id + allowed types (read-only badges)
- Responsive rule id + breakpoint hints
- Warnings from `getPageLayoutFullAudit()` (non-blocking)

| Phase | Behavior |
| ----- | -------- |
| Sprint 128 | Defer full tree OR minimal static page list only |
| Post–shell | Read-only tree with click → future selection |
| DnD sprint | Drag handles obey `canPlaceSectionInContainer` + responsive rules |

**No DnD** until explicit implementation sprint; shell may reserve rail width only.

---

## 8. Selected page / section model (planned, not implemented)

| State | Scaffold (Sprint 128) | Later |
| ----- | --------------------- | ----- |
| Selected site | Static seed (`basic-business-site`) | URL + persisted site id |
| Selected page | `?page=` query param (optional) | Editor state / URL segment |
| Selected section | **Defer** | Highlight + panel filter |
| Selected zone/container | **Defer** | Layout tree selection |
| Panel model binding | All sections on page | Selected section only |

**Read-only selection** (query-param highlight, no persistence) is allowed **after** shell exists — not required for Sprint 128.

---

## 9. Draft / preview / published boundary

| State | Today | Editor shell |
| ----- | ----- | -------------- |
| **Draft** | N/A — static seeds | Do not fake “Draft saved” UI |
| **Preview** | Schema-demo + shell preview = read-only render of seed | Same — honest label |
| **Published** | Static marketing/recipe routes only | Future promote draft → published snapshot |

Persistence sprint must define storage and promotion; editor shell planning only **reserves** top-bar status area.

---

## 10. Persistence / auth / account boundary

Future phases (not Sprint 128):

| Concern | Phase hint |
| ------- | ---------- |
| Auth / login | Platform infrastructure |
| Account owns sites | Tenancy model |
| Database / document store | Persistence sprint |
| Draft save / autosave | After schema + shell stable |
| Publish pipeline | After draft storage |
| `siteId` in routes | When real sites exist in DB |

Planning **must not** imply AtlasFront already has user accounts or saved sites in main.

---

## 11. DnD boundary

Editor shell **may reserve** layout tree and canvas regions for future drop targets.

**Must not** ship until dedicated work:

- `@dnd-kit` / pragmatic-drag-and-drop (evaluate in DnD sprint per visual-builder doc)
- Grab handles, ghost blocks, drop overlays
- `moveSection` / `reorderSection` / mutation APIs

Future DnD must obey:

- `layout-placement-rules.ts` (`canPlaceSectionInContainer`)
- `layout-responsive-rules.ts` (breakpoint constraints)
- `getPageLayoutFullAudit()` warnings (developer feedback)

---

## 12. First safe implementation slice

### Sprint 128 — shipped

Read-only shell at `/platform/editor` — [`read-only-editor-shell-route-scaffold-report.md`](read-only-editor-shell-route-scaffold-report.md).

### Sprint 129 — shipped (planning)

Page selection, section selection, and layout tree boundaries — [`editor-shell-page-selection-layout-tree-planning.md`](editor-shell-page-selection-layout-tree-planning.md).

### Sprint 130 — shipped

Read-only left layout tree on `/platform/editor` — [`read-only-editor-layout-tree-scaffold-report.md`](read-only-editor-layout-tree-scaffold-report.md).

### Sprint 131 — shipped (planning)

Section selection boundaries — [`editor-shell-section-selection-planning.md`](editor-shell-section-selection-planning.md).

### Sprint 132 — shipped

Read-only `?section=` selection — [`read-only-editor-section-selection-scaffold-report.md`](read-only-editor-section-selection-scaffold-report.md).

### Sprint 133 — shipped (review)

Selection/panel alignment — [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md).

### Sprint 134 — shipped

Editor chrome nav cleanup — [`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md).

### Sprint 135 — shipped

Builder panel layout order alignment — [`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md).

### Sprint 136 — shipped (planning)

Preview feedback boundaries — [`read-only-selected-preview-feedback-planning.md`](read-only-selected-preview-feedback-planning.md).

### Sprint 137 — shipped

Passive preview section marker — [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md).

### Sprint 138 — shipped (planning)

First editable panel architecture — [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md).

### Recommended: Sprint 139 — First Editable Hero Panel Scaffold

- Isolated client draft + hero text inputs + temporary local preview; no save/persistence

### Not recommended unless planning blocked

- Editor Shell Selection Planning Follow-Up — Sprint 129 planning is sufficient
- Read-Only Editor Shell Repair — Sprint 128 route is sound
- Pause / Business Direction — unchanged

---

## Dependency map (what exists today)

```txt
Sprint 112–121: PageSchema, SiteSchema, registry, renderer, builder metadata, seeds, preview shell, panel model
Sprint 122–125: layout zones, shells, placement + responsive rules, full audit
Sprint 126–127: foundation + editor shell planning (docs)
Sprint 128: read-only editor shell route
Sprint 129: page/section/layout tree planning (docs)
Sprint 130: read-only left layout tree
Sprint 131: section selection planning (docs)
Sprint 132: read-only section selection scaffold
Sprint 133: selection and panel alignment review (docs)
Sprint 134: editor chrome nav cleanup
Sprint 135: panel layout order alignment
Sprint 136: preview feedback planning (docs)
Sprint 137: passive preview outline/label scaffold
Sprint 138: first editable panel architecture planning (docs)
Sprint 139 (next): first editable hero panel scaffold
Future: page-hero parity → persistence → publish → DnD
```

---

*Last updated: Sprint 138 — editable panel planning; Sprint 139 = hero scaffold.*
