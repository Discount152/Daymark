# Platform Layout Foundation Review

**Sprint 126 — durable decision.** Reviews layout foundation after Sprints 122–125 and sets the lane before editor-shell work.

Related: [`platform-foundation-cutline-layout-direction-review.md`](platform-foundation-cutline-layout-direction-review.md), evidence [`platform-layout-foundation-review-report.md`](platform-layout-foundation-review-report.md), sprint reports 122–125 under `docs/`.

---

## Core decision (Sprint 126)

| Question | Answer |
| -------- | ------ |
| **Is layout foundation enough for editor-shell planning?** | **Yes** — zones, containers, rendering traversal, placement rules, responsive defaults, and combined audits are sufficient to **plan** editor shell boundaries. |
| **Is layout foundation enough for editor implementation?** | **Not yet** — shell UI, selection, DnD, persistence, and validation UX remain future lanes. |
| **More layout source code now?** | **No** — stop layout primitives unless a critical bug appears. |
| **More schema-demo polish?** | **No** — dev scaffold only; defer convenience UI. |
| **Next sprint** | **Sprint 127 — Editor Shell Architecture Planning** (docs-only planning, not implementation). |

---

## Layout foundation inventory

| Area | Location | Classification | Notes |
| ---- | -------- | -------------- | ----- |
| **Layout schema** | `layout-schema.ts`, `page-schema.ts` (`layout?`) | Ready for editor-shell planning | Zones, containers, settings; flat `sections[]` preserved |
| **Layout helpers** | `layout-helpers.ts` | Ready | `getPageLayoutZones`, implicit main zone, ordering |
| **Layout-aware renderer** | `schema-page-renderer.tsx` | Ready | Zone → container → section ids; no DnD |
| **Layout shells** | `schema-layout-shell.tsx` | Ready | `data-layout-*`, `data-responsive-*`; conservative CSS |
| **Structure audit** | `layout-integrity.ts` | Ready | Missing/unreferenced/duplicate section refs |
| **Placement rules** | `layout-placement-rules.ts` | Ready | What can go where; registered section types |
| **Placement audit** | `layout-placement-audit.ts` | Ready | Non-blocking placement warnings |
| **Responsive rules** | `layout-responsive-rules.ts` | Ready | Breakpoint defaults per container type |
| **Responsive audit** | `layout-responsive-audit.ts` | Ready | Mobile stack, settings mismatch, freeform claims |
| **Full layout audit** | `getPageLayoutFullAudit()` | Ready | Structure + placement + responsive |
| **Read-only layout summary** | `page-layout-demo-summary.tsx` | Defer expansion | Sufficient for dev proof; not product UI |

---

## Essential coverage (confirmed)

| Capability | Status |
| ---------- | ------ |
| Layout zones | Yes — explicit + implicit main |
| Containers | Yes — stack, grid, split, freeform-placeholder (reserved) |
| Section IDs in containers | Yes — `sectionIds[]` |
| Flat `sections[]` compatibility | Yes — always present |
| Explicit layout pages | Yes — e.g. `basic-business-home` |
| Implicit flat pages | Yes — e.g. `lead-generation-home` |
| Placement rules + warnings | Yes — non-blocking |
| Responsive defaults + warnings | Yes — non-blocking |
| Reserved freeform | Yes — no active freeform canvas |
| Combined audit model | Yes — `getPageLayoutFullAudit` |
| Preview/debug visibility | Yes — schema demo + data attributes |

**Not in foundation (by design):** per-breakpoint runtime CSS from responsive rules, user-editable breakpoints, move/reorder, DnD, editor routes, persistence.

---

## Demo polish cutline

**Stop** adding `/platform/schema-demo` convenience unless proving a new foundation primitive.

| Item | Decision |
| ---- | -------- |
| Read-only section selection / `?section=` | Defer until editor shell + selection model |
| Preview highlight overlays | Defer |
| Extra schema-demo panels / chrome styling | Defer |
| Panel ordering polish | Defer |
| Interactive preview beyond `?page=` | Defer |

Schema demo remains: multi-page preview, layout summary, builder panel models (flat order), alignment helper — **not** the visual editor.

---

## Editor-shell readiness

**Ready to plan** (Sprint 127), not to implement:

- App/editor route boundaries vs public site vs `platform/schema-demo`
- Shell regions: preview pane, module/panel area, future layout tree, future chrome
- Read-only module panel bound to selection (later)
- How placement + responsive rules become DnD drop constraints (later)
- Save/persistence/auth boundaries (document only — no implementation)

**Not blocking planning:**

- Full schema validation UX (parsers + audits exist for dev)
- Draft/preview/published storage (persistence phase)
- Auth/tenancy (infrastructure phase)
- Business wizard (onboarding phase)

---

## Remaining foundation gaps

| Gap | Classification | Notes |
| --- | -------------- | ----- |
| Schema validation strategy (editor UX) | Plan during editor shell | Parsers enforce render; builder `required` documentary |
| Selected-section model | Defer until editor implementation | Query-param highlight was explicitly deferred |
| Layout tree UI model | Plan during editor shell | Data model exists (zones/containers); tree UI does not |
| Draft / preview / published | Defer until persistence phase | Document boundaries in shell planning |
| Editor route boundary | **Plan in Sprint 127** | e.g. `/app/editor` vs demo vs static routes |
| Client/server persistence boundary | Defer until persistence phase | No DB/auth in main |
| Auth / account assumptions | Defer until persistence phase | Gated in registry |
| Module library grouping (customer-facing) | Plan during editor shell | Registry + metadata exist |
| Business-category wizard | Defer until onboarding sprint | Not layout foundation |

---

## What exists upstream of layout (unchanged)

Sprints 112–121 platform spine still valid:

- `PageSchema` / `SiteSchema`, render registry, `SchemaPageRenderer`, builder metadata, seeds, preview shell, read-only panel model, metadata alignment audit.

Layout Sprints 122–125 **extend** pages with optional `layout` without replacing flat sections or render registry.

---

## Guardrails

Per [`gated-work-registry.md`](gated-work-registry.md): visual builder and layout engine lanes are **authorized for platform sprints when scoped**; DnD, persistence, CMS, commerce, and contact provider remain deferred or pack-gated. Sprint 126 adds **no** new implementation.

Contact main path remains **501** `CONTACT_DELIVERY_NOT_CONFIGURED`.

---

## Recommended Sprint 127

**AtlasFront Sprint 127 — Editor Shell Architecture Planning**

Produce a planning doc for editor shell boundaries (routes, panes, selection/persistence placeholders, relationship to layout audits) — **no** editor UI, DnD, or persistence code.

**Not recommended unless review fails:**

- Layout Foundation Repair — no broken assumption found in Sprint 126
- Another Platform Foundation Cutline — cutline already set in Sprint 121
- Pause / Business Direction — strategic direction unchanged

---

*Last updated: Sprint 126 — platform layout foundation review.*
