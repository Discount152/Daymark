# Visual Builder Architecture Planning

**Sprint 110 — planning.** **Sprint 112–121 — scaffold + cutline** (not full builder): registry, renderer, metadata, seeds, demo preview + shell (112–118); alignment (119); read-only panel model (120); foundation cutline — layout zones before editor, section selection deferred (121) — [`platform-foundation-cutline-layout-direction-review.md`](platform-foundation-cutline-layout-direction-review.md). **Sprint 122:** layout zone/container types + implicit main zone — [`layout-zone-schema-scaffold-report.md`](layout-zone-schema-scaffold-report.md). **Sprint 123:** layout shells + integrity summary — [`layout-aware-schema-rendering-refinement-report.md`](layout-aware-schema-rendering-refinement-report.md). **Sprint 124:** placement rules + audit — [`layout-placement-rules-constraints-scaffold-report.md`](layout-placement-rules-constraints-scaffold-report.md). **Sprint 125:** responsive defaults + audit — [`layout-constraint-defaults-responsive-rules-scaffold-report.md`](layout-constraint-defaults-responsive-rules-scaffold-report.md). **Sprint 126:** layout foundation review — ready for editor-shell planning — [`platform-layout-foundation-review.md`](platform-layout-foundation-review.md). **Sprint 127:** editor shell architecture — [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md). **Sprint 128:** read-only shell at `/platform/editor` shipped. **Sprint 129:** page/section/layout tree planning — [`editor-shell-page-selection-layout-tree-planning.md`](editor-shell-page-selection-layout-tree-planning.md). **Sprint 130:** read-only layout tree shipped. **Sprint 131:** section selection planning. **Sprint 132:** read-only `?section=` shipped. **Sprint 133:** alignment review — [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md). **Sprint 134:** editor chrome nav cleanup — [`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md). **Sprint 135:** panel layout order alignment — [`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md). **Sprint 136:** preview feedback planning — [`read-only-selected-preview-feedback-planning.md`](read-only-selected-preview-feedback-planning.md). **Sprint 137:** passive preview scaffold — [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md). **Sprint 138:** first editable panel planning — [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md). **Next:** editable hero scaffold (139). Schema-demo remains dev scaffold. Still **no** editable editor UI, DnD runtime, persistence, generated site routes, or auth.

Related: [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md), [`contact-provider-implementation-planning.md`](contact-provider-implementation-planning.md), [`feature-module-contract.md`](feature-module-contract.md), [`recipe-variation.ts`](../src/components/recipes/homepage/recipe-variation.ts) (no-clone metadata — evolve, do not delete blindly).

**Baseline code:** tag `framework-era-final` (`e433858`) — static composition remains alongside new `src/platform/` scaffold.

---

## Core decision

| Decision | Choice |
| -------- | ------ |
| **Rendering** | **Schema-driven** — pages/sites stored as structured data, not hand-authored TS page trees as the product path |
| **Single render path** | Editor, preview, and published site use the **same render modules** from one **registry** |
| **Builder pairing** | Every user-facing **render module** has a matching **builder module** (controls only — no provider SDKs in UI primitives) |
| **Layout** | **Drag-and-drop** on a **layout engine** with zones and responsive rules — not arbitrary pixel freeform in Phase 1 |
| **Persistence** | Draft ≠ preview ≠ published; autosave writes **draft** only |

---

## Conceptual data model

```txt
Site
 └── settings (name, domain hints, default theme preset)
 └── pages[]
      └── Page (id, slug, title, seo, status metadata)
           └── sections[]  (ordered)
                └── SectionInstance
                     ├── type: "hero" | "services" | "faq" | ...
                     ├── variant: "split-image" | "centered" | ...
                     ├── content: { ... }   // module-specific, validated
                     ├── style: { themeRef, alignment, ... }  // token-safe
                     └── layout: { width, columns?, order }
```

Optional later: nested **containers** (row/column/grid) inside sections for side-by-side composition.

**Migration note:** Current `src/content/pages/*.content.ts` + `satisfies` types are **prototypes** of section content shapes — extract shapes into schema validators, not duplicate forever.

---

## Render registry

| Piece | Responsibility |
| ----- | ---------------- |
| `RenderModuleDefinition` | `type`, allowed variants, content schema, React render component |
| Registry map | `type` → definition; used by preview route + public site + (indirectly) builder pickers |
| Existing code | `src/features/*/components`, Core sections, recipe section shells → **register**, don’t rewrite blindly |

**Rule:** No second visual implementation for the same `type` in editor vs live site.

---

## Builder modules

| Piece | Responsibility |
| ----- | ---------------- |
| `BuilderModuleDefinition` | Same `type` as render; form controls, image picker hooks, link editor, variant picker |
| Paired IDs | `hero` render ↔ `hero` builder |
| Boundaries | Builder imports **no** Resend/SMTP; contact builder configures **outcome**, adapter lives server-side in fork/platform |

Phase 1 builder controls (minimum):

- Text (inline or panel)
- Rich-enough plain text for small business (not full WordPress editor on day one)
- Image upload/replace (storage TBD — platform sprint)
- Button label + URL
- Section variant picker
- Reorder / remove / add from library

---

## Layout engine (drag-and-drop)

**Goal:** Disney freedom with bumper lanes.

| Capability | Phase 1 scope |
| ---------- | ------------- |
| Vertical section reorder | **Yes** — primary |
| Add/remove sections from library | **Yes** |
| Side-by-side / columns | **Yes** — via layout zones + column presets, not infinite canvas |
| Grab handles + ghost preview | **Yes** |
| Snap / alignment guides | **Yes** — basic |
| Undo / redo | **Yes** — required for experimentation |
| Arbitrary pixel positioning | **No** |
| Freeform canvas | **No** |

**Tech candidates (implementation sprint):** `@dnd-kit/core`, Pragmatic Drag and Drop — pick in first implementation sprint with bundle/size review.

**Responsive:** Every section declares breakpoint behavior (stack on mobile, etc.). Editor shows breakpoint toggle.

---

## Style system

Evolve current `globals.css` semantic tokens into **named presets**:

- Palette (curated sets)
- Typography pairing
- Radius / density
- Button style family

User picks preset + allowed overrides — not unlimited raw CSS in Phase 1 main path. Advanced CSS → later “power user” layer.

Align with existing [`visual-preset-strategy.md`](visual-preset-strategy.md) but **runtime selection becomes platform-required**, not manual fork-only.

---

## Persistence & publish states

| State | Meaning |
| ----- | ------- |
| **Draft** | Autosave + manual save target; editable |
| **Preview** | Render draft schema read-only in preview mode |
| **Published** | Live site snapshot; publish promotes draft → published |

**Storage (implementation sprint — options):**

- Phase 1 lean: DB per tenant (Postgres/SQLite) or document store — **decide in Sprint 111 implementation planning**
- Version history: MVP = last published rollback; full history later

---

## Auth & tenancy (Phase 1 minimum)

- User account owns one or more **sites**
- Editor routes require auth
- Published site may be public static/SSR from published schema

Detail in first platform infrastructure sprint — not Sprint 110.

---

## Module library UI

Customer-facing panel:

- Thumbnail + plain name + one-line “best for”
- Categories: Hero, Services, Gallery, Testimonials, FAQ, Contact, Team, Pricing, Map, Footer, …
- Drag into page at valid drop zones

Internal registry and customer library share **the same type keys**.

---

## AI assistance (Phase 1 — assist only)

- Wizard: business description → suggested category + variant
- Generate draft copy for hero/services/FAQ
- Tone rewrite
- Suggest missing sections
- Launch readiness summary in plain language

Never auto-publish without user confirmation.

---

## Contact & honesty

Preserve [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) outcomes in wizard copy. Platform may implement provider in **tenant/fork** context; main reference can stay 501 until product policy changes.

---

## What stays in the repo short-term

Until schema rendering exists:

- Tag `framework-era-final` remains the reference for static framework.
- `main` may add **parallel** `platform/` or `src/platform/` tree in a future sprint — prefer **additive** structure over big-bang delete of `src/app` routes.

---

## Phased implementation sprints (recommended)

| Order | Sprint theme | Delivers |
| ----- | ------------ | -------- |
| **112** | Schema + registry scaffold | Zod/TS types, registry, one page rendered from JSON in dev |
| **113** | Layout engine spike | Section reorder DnD prototype on schema |
| **114** | First builder module pair | One section (e.g. Hero) render + builder + save |
| **115** | Wizard shell | Category + variant selection → initial schema |
| **116** | Persistence + draft/preview/publish | DB + API + state transitions |
| **117** | Module library panel | Add sections from registry |
| **118** | Expand modules | Migrate feature modules into registry |
| **119** | Auth + dashboard | Account, site list, editor entry |
| **120+** | AI assist, packs (commerce/admin), Phase 2 workspace | Gated by product decision |

Numbers are **illustrative** — compress or split based on velocity. **Do not** start 112 until Sprint 110 docs merged and hub docs synced.

---

## Anti-patterns (do not build)

- Two render trees (editor components ≠ live components)
- Giant static React page per customer as the product path
- Plugin-style uncontrolled third-party widgets in core
- Drag-anywhere without responsive contract
- Autosave directly to published
- Fake contact success

---

*Sprint 110 — visual builder architecture planning. No source changes in this document.*
