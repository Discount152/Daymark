# Platform Foundation Cutline And Layout Direction

**Sprint 121 — durable decision.** Replaces the prior plan *AtlasFront Sprint 121 — Read-Only Section Selection Model Scaffold*.

Related: [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md), [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md), [`read-only-builder-panel-model-scaffold-report.md`](read-only-builder-panel-model-scaffold-report.md), evidence report [`platform-foundation-cutline-layout-direction-review-report.md`](platform-foundation-cutline-layout-direction-review-report.md).

---

## Core decision (Sprint 121)

| Question | Answer |
| -------- | ------ |
| **What is essential before editor UI?** | Typed **layout zone / container / placement** model on top of the existing page→sections spine — not more schema-demo polish |
| **What is done enough for now?** | Schema types, render registry + parsers, renderer, builder metadata, seeds, multi-page preview, preview shell, read-only panel model, alignment audit |
| **What is deferred?** | Read-only section selection, preview highlights, demo chrome polish, editor shell, DnD, persistence, publish, dashboard |
| **What is next implementation?** | **Sprint 122 — Layout Zone Schema Scaffold** (types + honest defaults only — no DnD, no layout engine runtime) |

---

## Current platform spine (inventory)

```txt
SiteSchema
 └── pages[] → PageSchema
      └── sections[] → PageSectionSchema (type, variant, presentation, props)
           └── render registry + parse-section-props → SchemaPageRenderer
           └── builder metadata → read-only BuilderPanelModel (demo)
```

### Classification

| Area | Current state | Classification | Notes |
| ---- | ------------- | -------------- | ----- |
| **Schema types** | `PageSchema`, `PageSectionSchema`, `SiteSchema`, `SectionPresentation` in `src/platform/schema/` | **Done enough for now** | Flat `sections[]` per page; no zones/containers yet |
| **Section presentation** | `spacing` / `tone` on section; `SchemaSectionShell` | **Done enough for now** | Module wrapper only — not page layout grid |
| **Render registry** | Five types: `hero`, `page-hero`, `marketing-cta`, `faq-preview`, `testimonials-preview` | **Done enough for now** | Extend when new modules ship — not blocking layout schema |
| **Prop parsers** | `parse-section-props.ts` per type | **Done enough for now** | Runtime validation today; builder `required` is documentary |
| **Schema renderer** | `SchemaPageRenderer` + unsupported fallback | **Done enough for now** | Single render path preserved |
| **Builder metadata** | Registry + pairing + alignment audit | **Done enough for now** | Panel model derives from metadata (Sprint 120) |
| **Page defaults** | `basic-business-home`, `lead-generation-home` | **Done enough for now** | Static seeds — not persistence |
| **Site schema / defaults** | `basic-business-site`, nav hints, `homePageId` | **Done enough for now** | Not tenants or routing |
| **Multi-page preview** | `?page=` on `/platform/schema-demo` | **Done enough for now** | Proves site collection — not route generation |
| **Preview shell** | `SchemaPreviewShell` read-only chrome | **Done enough for now** | Not dashboard or publish UI |
| **Read-only panel model** | `src/platform/builder/panel/*` on demo | **Done enough for now** | No inputs/state; proves metadata → future panel |
| **Layout zone schema** | **Does not exist** | **Essential next** | Prerequisite for safe “drag anywhere” later |
| **Container / block schema** | **Does not exist** | **Near-term foundation** | Nested placement inside zones |
| **Allowed nesting rules** | **Does not exist** | **Near-term foundation** | Defines valid parent/child for editor + DnD |
| **Responsive stacking model** | Partially implied by modules only | **Near-term foundation** | Must be explicit in layout schema, not ad hoc per demo |
| **Editor selection model** | **Does not exist** | **Defer until editor phase** | Includes read-only section selection — see below |
| **Draft / preview / published** | Planning only | **Defer until editor phase** | No persistence layer yet |
| **Schema validation strategy** | Parsers at render; alignment helper in dev | **Defer expansion** | Unify with editor when controls exist |

### Confirmed absent (must not be mistaken as shipped)

- Layout zone / container / block types in `src/platform/schema/`
- Drag-and-drop runtime, grab handles, ghost blocks
- Editor shell, editable controls, autosave
- Auth, database, persistence, multi-tenant storage
- Route generation, publish/deploy pipeline, dashboard / site manager
- CMS, ecommerce, provider-backed contact (main stays **501**)

---

## Demo polish — defer

These improve the **developer demo** but do **not** advance the platform skeleton toward self-service layout:

| Item | Decision | Reason |
| ---- | -------- | ------ |
| **Read-only section selection** | **Defer** | Useful only when tied to editor shell / selected-section state; otherwise demo-polish creep |
| **Query-param section highlighting** | **Defer** | Same — no product value without selection driving panel + canvas |
| **Preview section outlines / hover chrome** | **Defer** | Visual affordance for future editor, not foundation |
| **Panel ordering / grouping polish** | **Defer** | Panel model already proves metadata mapping |
| **Demo chrome styling** | **Defer** | Dev scaffold is honest; product chrome comes with editor shell |
| **Extra preview convenience UI** | **Defer** | e.g. more collapsibles, copy tweaks — stop schema-demo expansion |

**Replaced plan:** Sprint 121 is **not** read-only section selection. Revisit section selection when implementing **editor shell + layout zones** (likely post–layout schema scaffold).

---

## Essential platform skeleton (before editor UI)

Ordered by dependency:

1. **Layout zone schema** — named regions on a page (e.g. main, sidebar, full-bleed band) with ordered children
2. **Container / block schema** — rows, columns, stacks inside zones; optional nesting depth cap
3. **Section placement model** — sections live inside zones/containers, not only flat `page.sections[]`
4. **Allowed children & movement boundaries** — which types can drop where (planning → types in Sprint 122)
5. **Responsive stacking rules** — breakpoint behavior as data (stack vs row), aligned with future DnD “bumper lanes”
6. **Module placement constraints** — tie registry types to allowed zones (metadata extension later)

**After layout schema (later sprints, not Sprint 122 scope):** editor selection state, panel bound to selection, DnD runtime, draft/publish, validation UX.

---

## Layout direction (planning level — not implemented)

**Product goal:** “Make it Disney” — drag-anything-anywhere **feel**, with **safe** boundaries (no infinite canvas, no arbitrary pixel positioning in Phase 1).

### Conceptual hierarchy

```txt
Page
 └── layoutZones[]          // e.g. "main", "hero-band", "footer-adjacent"
      └── containers[]      // row | column | stack presets
           └── sections[]   // existing PageSectionSchema instances
                └── (optional future) blocks / elements inside section content
```

### Future concepts (Sprint 122+ implementation slices)

| Concept | Role |
| ------- | ---- |
| **Layout zone** | Top-level page region; defines width behavior and allowed child kinds |
| **Container** | Groups sections side-by-side or stacked; column presets |
| **Section** | Current module instance (`type`, `variant`, `presentation`, `props`) |
| **Block / element** | Finer-grained content inside a section — later; not Sprint 122 MVP |
| **Allowed children** | Schema-level allowlist per zone/container |
| **Allowed movement** | DnD drop targets derived from schema — not freeform canvas |
| **Responsive behavior** | Per-container/section breakpoint rules (stack on mobile, etc.) |
| **Spacing / tone constraints** | Continue `SectionPresentation`; page-level spacing tokens later |
| **Drag/drop boundaries** | Engine reads zone/container rules — implementation **after** typed schema |

Aligns with [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md) § Layout engine: vertical reorder, library add/remove, columns via zones, grab handles later.

### Migration note

Today `PageSchema.sections` is a **flat ordered list**. Sprint 122 should introduce **parallel or transitional** layout types without breaking existing demo seeds in one step — e.g. optional `layout` on page with fallback “implicit single main zone” until defaults migrate.

---

## Deferral list (“not yet”)

- Read-only section selection & preview highlights
- Real editor shell & editable controls
- Drag-and-drop, grab handles, ghost blocks, undo/redo stack
- Autosave, auth, database, persistence, multi-tenant
- Dashboard / site manager
- Publishing, route generation, deploy pipeline
- CMS / admin / ecommerce / booking packs
- Provider-backed contact (main **501** unchanged)
- Wizard UI (onboarding) — after core layout + editor spine
- `props.className` in builder metadata until editor scope defines it
- Workflow-doc polishing (stopped)

---

## Gated-work alignment

Per [`gated-work-registry.md`](gated-work-registry.md):

- **Authorized platform lanes** remain: schema registry, builder metadata, layout engine, DnD — when explicitly scoped
- **Deferred lanes** remain: CMS, commerce, booking, agency workspace, contact provider in main
- **Sprint 121** does not authorize implementation — planning only
- **Fake client / fork safeguards** unchanged

---

## Recommended Sprint 122

**AtlasFront Sprint 122 — Layout Zone Schema Scaffold**

Add first typed `layoutZones` / container scaffold in `src/platform/schema/` (and minimal seed/demo wiring if needed), with:

- No drag-and-drop runtime
- No layout engine rendering changes beyond honest fallback or single-zone compatibility
- No editor UI, persistence, or route generation

**Not recommended unless review fails:**

- *Layout Architecture Planning Follow-Up* — only if zone model cannot be defined safely (not the case after Sprint 121)
- *Platform Foundation Alignment Repair* — no broken assumption found
- *Pause / Business Direction* — strategic direction unchanged

---

*Last updated: Sprint 121 — foundation cutline and layout direction.*
