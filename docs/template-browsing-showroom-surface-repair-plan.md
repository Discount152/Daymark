# Template Browsing And Showroom Surface Repair Plan

**Status:** **Direction locked** — 2026-06-22. No runtime implementation authorized by this doc alone.

**Locked handoff:** [`Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-browsing-direction.html`](../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-browsing-direction.html)

**Feasibility review:** [`runs/2026-06-22-external-template-browsing-direction-feasibility-review.md`](runs/2026-06-22-external-template-browsing-direction-feasibility-review.md)

**Closeout summary:** [`runs/2026-06-22-template-browsing-repair-direction-locked-summary.md`](runs/2026-06-22-template-browsing-repair-direction-locked-summary.md)

**Related:** [`runs/2026-06-22-phase-d-homepage-carousel-retrospective-summary.md`](runs/2026-06-22-phase-d-homepage-carousel-retrospective-summary.md), [`template-journey-and-showroom-architecture.md`](template-journey-and-showroom-architecture.md), [`templates-page-implementation-handoff.md`](templates-page-implementation-handoff.md)

**Phase E:** Blocked until browsing/showroom repair milestones complete and a full-journey review passes.

---

## Purpose

Define a concrete repair path for Daymark’s three customer-facing template discovery surfaces—homepage carousel, `/templates` gallery, and `/templates/[templateSlug]` showrooms—before any wizard/template-starter (Phase E) work continues.

Phases A–D wired registry metadata, routes, and scaffold UI. User review and Open Design direction show the surfaces are **functionally connected but visually and experientially not ready** for top-of-funnel self-service browsing.

This plan separates product decisions already made, implementation needs, Open Design needs, open questions, deferred work, and a recommended milestone sequence.

---

## Direction Locked (2026-06-22)

Product owner, Open Design, and external lanes are complete. Implementation may proceed per the sequence below.

### Locked product decisions

- Use **v2 template visual matrix PNGs** as the approved visual source (promote optimized runtime copies — do not serve raw Open Design paths).
- **Gallery cards:** image-led, **4:5** aspect, minimal overlay (name + one honest line + facet chip); **no heavy footer blocks**; **no card buttons**.
- **Carousel cards:** full-bleed imagery; **no buttons, description boxes, footers, or dots**.
- **Showroom:** **medium-depth guided demos** — static, registry-keyed, honest placeholder sections; **one primary Use this template** action; no fake complete business sites or invented claims.
- **Carousel interaction:** side-card click/tap **recenters first**; **focused card** opens showroom; **mobile/tablet swipe** changes focus; reduced-motion snap behavior.
- **Slugs:** preserve `single-offer` and `product-showcase`; defer `simple-offer` → `single-offer` alias/redirect until later unless implementation requires it.
- **Phase E blocked** until carousel, gallery, showroom repairs and full journey QA pass.

### Locked Open Design direction

Unified handoff: `Open_Design/.../template-browsing-direction.html` — full-bleed v2 imagery, large centered focused carousel, set-back side cards, redesigned centered-glyph arrows, gallery 3-column 4:5 grid with live filters, showroom medium-depth guided demo. Carousel live interaction detail also in `daymark-template-carousel-direction.html` (referenced by unified handoff).

### Locked external implementation order

1. Asset and registry preparation (optimized `public/images/templates/` copies + registry metadata)
2. Homepage carousel repair
3. `/templates` gallery repair (four browse facets: All, Local business, Creative & personal, Products & offers)
4. Showroom repair (static guided demos)
5. Full journey QA
6. Reconsider Phase E

Build in Daymark; **do not** force AtlasFront `TemplateShowcaseSection` into this role.

---

## Current State

### Homepage Template Carousel

**Location:** `/` — `HomepageTemplateCarousel` (`src/features/templates/homepage-template-carousel.tsx`)

**What works today (pushed `7f9a030`):**

- Registry-driven six-template belt
- Desktop three-card window with prev/next arrows and circular index
- Mobile single-card layout
- Keyboard `ArrowLeft` / `ArrowRight`
- `aria-live` focused-template announcement
- `motion-reduce` CSS transitions
- Links to `/templates/{slug}` and `/app/sites/new?template={archetypeId}`

**What it looks like / behaves like:**

- Three-column CSS grid with scaled side cards (`scale-[0.88]`)
- Shared `TemplateGalleryCardPreview` — gradient shell + dashed “Preview direction” mini-panels (not matrix PNGs)
- Footer overlay on focused card: title, summary, **Preview this template** and **Use this template** buttons
- Full-card invisible link to showroom on all three positions (side cards navigate immediately)
- Simple circular arrow buttons with text glyphs (`←` / `→`)

**Registry / assets:**

- Matrix asset paths exist on registry entries with `runtimeReady: false`
- No runtime image serving from Open Design paths

### `/templates` Gallery

**Location:** `/templates` — `TemplateGallery` + `TemplateGalleryCard`

**What works today (Phase C):**

- Registry-driven item list and filter scaffold
- Left aside with five filter groups (single-select per group)
- Whole-card links to showrooms (no card buttons)
- Responsive grid: `sm:grid-cols-2`, `xl:grid-cols-3`
- Honest page copy (no hosting/checkout claims)

**What it looks like / behaves like:**

- Same structure-only `TemplateGalleryCardPreview` as carousel (dashed mini-panels, “Preview direction” label, image-mode badge)
- Card footer with name, summary, “Best for” line, and tag chips
- Preview area is text/placeholder dominant, not image-dominant matrix art
- Filters are client-side only (no URL state)

**Alignment with target direction:**

- Left filter menu and three-wide desktop grid are **directionally correct**
- Card visual treatment and preview fidelity are **not**

### `/templates/[templateSlug]` Showroom Pages

**Location:** `/templates/[templateSlug]` — `TemplateShowroomPage` + `TemplateShowroomPreviewStage`

**What works today (Phase B):**

- Registry lookup; unknown slugs → `notFound()`
- Breadcrumb, kicker, title, summary, honest disclaimer copy
- Header CTAs: **Use this template**, **Browse all templates**
- Structure-only preview stage with layout variants (`minimal`, `image-led`, `practical`, `balanced`)
- Metadata sections: Best for, Visitor goals, Section needs, style/use-case tags
- `Use this template` → registry `useTemplatePath`

**What it looks like / behaves like:**

- “Preview stage” is labeled placeholder panels (“Section placeholder”), not a visual demonstration of the template matrix
- Explicit note that Open Design matrix refs are planning-only (`runtimeReady: false`)
- Reads as **metadata + wireframe**, not “this template at work”
- Correctly **not** `/sites/[siteSlug]` owner preview — route model is sound

**Route boundary (preserve):**

- `/templates/[templateSlug]` = public marketing showroom
- `/sites/[siteSlug]` = owner export/preview verification — not final public hosting

---

## Known Problems

### Homepage Template Carousel

| Problem | Detail |
| --- | --- |
| Visual misalignment | Three-column grid does not mathematically center the focused card on the live homepage |
| Card scale | Cards feel too small; focused card lacks poster-like presence |
| Placeholder preview | Gray/gradient dashed panels instead of approved visual matrix imagery |
| Wrong card chrome | Visible title/summary footer and two CTA buttons — product direction is image-led, no buttons or description boxes on cards |
| Side-card interaction | Side cards link directly to showroom; should **recenter/focus first**, navigate only when centered |
| Arrow design | Functional but not aligned with Open Design frosted 58px chevron treatment |
| Mobile/tablet | Arrow-only navigation; no swipe |
| Focused-card link model | Product wants **one** whole-card link to showroom when focused; Phase D splits behavior across overlay link + buttons |
| Dev hydration overlay | Dev-only sensitivity on interaction (pre-existing shell issue); not a production blocker but may resurface during repair QA |

### `/templates` Gallery

| Problem | Detail |
| --- | --- |
| Preview fidelity | Structure-only mini-panels instead of matrix imagery filling the card |
| Card composition | Heavy text footer (summary, best-for, tags) — target is **image-dominant** cards |
| Visual consistency | Gallery preview matches carousel placeholder treatment — both need matrix-first repair together |
| Grid breakpoint | `xl:grid-cols-3` may delay three-wide layout until extra-large; product expects three cards wide on desktop |
| Filter UX (minor) | Single-select scaffold works; URL persistence and taxonomy finalization deferred — not blocking first visual repair |
| Journey coherence | Gallery → showroom handoff works via links, but both sides look like wireframes — weak “browse templates” product feel |

### `/templates/[templateSlug]` Showroom Pages

| Problem | Detail |
| --- | --- |
| Weak visual demo | Preview stage is wireframe placeholders, not template matrix or recipe-quality demonstration |
| “At work” gap | Page explains the template but does not **show** the template direction convincingly |
| Asset strategy unset | Registry points at Open Design matrix PNGs with `runtimeReady: false`; no approved runtime serving path |
| Possible over-index on metadata | Best-for / tags / section lists are useful but may dominate when visual demo is weak |
| Header CTAs | **Use this template** is appropriate for showroom; ensure repair keeps honest copy and does not imply hosting/checkout/integrations |
| Future depth | Optional recipe embed or live preview not decided — affects how far showroom repair can go in v1 |

---

## Product Decisions Already Made

*(Locked 2026-06-22 — see Direction Locked section.)*

- Homepage carousel, `/templates`, and showrooms all need **major rework** before Phase E.
- **Phase E is blocked** until browsing/showroom repair path is implemented and reviewed.
- Template browsing uses **marketing slugs** mapped via registry to wizard archetype ids.
- Showrooms and gallery stay **public**; sign-in required for site creation, not for viewing.
- **`/sites/*` is owner preview/export verification**, not template showroom or public hosting.
- **v2 matrix PNGs** approved as visual source; runtime copies under Daymark `public/` path.
- Homepage carousel: full-bleed imagery, no card chrome/buttons; side-card recenter; focused card → showroom; swipe + arrows; no autoplay/dots.
- `/templates`: three-wide desktop grid, left filter rail, **4:5 image-dominant cards**, minimal overlay, four browse facets, whole-card → showroom.
- Showrooms: **medium-depth guided demo**, honest language, one primary **Use this template**.
- Open Design owns visual direction; engineering owns implementation and verification.
- Registry remains single source of truth for slugs, paths, and extended preview metadata.

---

## Open Design Direction To Preserve

**Primary unified handoff (locked):**

| Artifact | Role |
| --- | --- |
| [`Open_Design/.../template-browsing-direction.html`](../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-browsing-direction.html) | All three surfaces — carousel recap, gallery 4:5 grid, showroom guided demo |
| [`Open_Design/.../daymark-template-carousel-direction.html`](../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/daymark-template-carousel-direction.html) | Full carousel interaction demo (arrows, swipe, recenter, reduced-motion) |
| [`Open_Design/.../template-visual-matrix.md`](../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-visual-matrix.md) | Matrix naming, section rhythms |
| v2 PNGs under `template-visual-matrix-assets/` | Source art for runtime promotion |

**Do not use stale drafts** (`template-carousel-visual-direction.html`) as implementation source when unified handoff exists.

**Carousel highlights:** transform centering, single showroom link on focused card, side-card recenter, frosted centered-glyph arrows, swipe, `aria-live`, no dots/buttons/footers.

**Gallery highlights:** 4:5 cards, sticky left filter rail, three-column desktop grid, minimal overlay, four browse facets.

**Showroom highlights:** medium-depth guided demo, browser-chrome framing optional, honest placeholder sections, one primary CTA.

---

## Implementation Needs

### Shared / cross-surface

1. **Preview asset promotion** — Optimize v2 PNGs to WebP/AVIF under `public/images/templates/`; add runtime URLs, dimensions, alt, facets, overlay lines to registry; keep `openDesignAssetPath` as traceability only.
2. **Shared preview component layer** — Replace structure-only `TemplateGalleryCardPreview` with matrix-image components.
3. **Registry-driven paths only** — Extend registry metadata; keep slug/archetype/showroom/use-template paths.
4. **Honest copy audit** — Re-verify CTAs after visual repair.
5. **Tests and browser QA** — Per external review checklist.

### Homepage carousel (Milestone 2 after asset prep)

- Transform-based belt; remove card footer/buttons
- Side-card buttons for focus-first (not nested in link)
- Redesigned arrows; touch swipe with `touch-action: pan-y`
- Full-bleed promoted matrix images
- Accessibility: `aria-live`, keyboard, `motion-reduce`

### `/templates` gallery (Milestone 3)

- 4:5 image-dominant cards; minimal overlay; no footer blocks
- Four browse facets (replace five tag groups)
- Three-column desktop grid; sticky left filter rail
- Client-side filtering for fixed six-template catalog

### Showroom pages (Milestone 4)

- Static registry-keyed guided demos (not recipe embed or `/sites/*`)
- Medium-depth visual demo with honest placeholder sections
- One primary **Use this template**; secondary browse link
- Typed demo data module separate from identity registry when needed

---

## Open Design Needs

**Status: complete (2026-06-22).** Unified handoff committed with this direction lock. No further Open Design milestone required before carousel implementation unless PO requests visual revision.

---

## Product-Owner Questions — Resolved

| Question | Resolution |
| --- | --- |
| Preview images | v2 matrix PNGs approved; promote optimized runtime copies |
| Gallery card text | Minimal overlay: name + one honest line + facet chip |
| Showroom demo v1 | Medium-depth guided demo (static, registry-keyed) |
| Legacy `simple-offer` links | Defer alias/redirect |
| Side-card behavior | Recenter/focus first; focused card navigates to showroom |

---

## Deferred Work

- Phase E wizard/starter differentiation per archetype
- Filter URL query state and multi-select taxonomy
- Recipe embed or live iframe preview in showrooms (pending honesty/performance review)
- Legacy `simple-offer` redirect (optional)
- AtlasFront new marketing primitives (prefer Daymark-local repair unless pattern is clearly reusable)
- Dev-only marketing shell hydration hardening (non-blocking)
- Autoplay, dots, or progress indicators on carousel (explicitly out of scope)

---

## Recommended Milestone Sequence

**Phase E remains blocked until step 5 completes.**

| Order | Milestone | contributor | Goal |
| --- | --- | --- | --- |
| **1** | **Asset and registry preparation** | engineering | Promote optimized v2 images; extend registry preview metadata + tests |
| **2** | **Homepage carousel runtime repair** | engineering | Locked focus-first full-bleed carousel per Open Design |
| **3** | **`/templates` gallery runtime repair** | engineering | 4:5 cards, four facets, image-dominant grid |
| **4** | **Showroom page runtime repair** | engineering | Static guided demos per template |
| **5** | **Full template browsing journey review** | engineering + PO | QA `/` → `/templates` → showrooms → wizard preselect |
| **6** | **Reconsider Phase E** | engineering | Wizard/starter differentiation — only after step 5 |

external targeted review recommended after each implementation milestone.

---

## Verification Targets (for future implementation milestones)

- `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`
- Browser QA: `/`, `/templates`, all six `/templates/{slug}` routes
- Mobile/tablet: swipe on carousel; three-wide desktop gallery
- Link audit: focused carousel card → showroom; side card focus-first; gallery card → showroom; showroom Use template → wizard preselect
- No regression: `/sites/*` still owner preview only
- Production build check for hydration issues on marketing shell

---

*Direction locked — 2026-06-22. Implementation milestones authorized per sequence above; no runtime changes in the direction-lock milestone itself.*
