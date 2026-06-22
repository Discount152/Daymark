# Template Browsing And Showroom Surface Repair Plan

**Status:** Planning document — no runtime implementation authorized by this doc alone.

**Related:** [`runs/2026-06-22-phase-d-homepage-carousel-retrospective-summary.md`](runs/2026-06-22-phase-d-homepage-carousel-retrospective-summary.md), [`template-journey-and-showroom-architecture.md`](template-journey-and-showroom-architecture.md), [`templates-page-implementation-handoff.md`](templates-page-implementation-handoff.md)

**Phase E:** Blocked until browsing/showroom repair milestones complete and a full-journey review passes.

---

## Purpose

Define a concrete repair path for Daymark’s three customer-facing template discovery surfaces—homepage carousel, `/templates` gallery, and `/templates/[templateSlug]` showrooms—before any wizard/template-starter (Phase E) work continues.

Phases A–D wired registry metadata, routes, and scaffold UI. User review and Open Design direction show the surfaces are **functionally connected but visually and experientially not ready** for top-of-funnel self-service browsing.

This plan separates product decisions already made, implementation needs, Open Design needs, open questions, deferred work, and a recommended milestone sequence.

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

- Homepage carousel, `/templates`, and showrooms all need **major rework** before Phase E.
- **Phase E is blocked** until browsing/showroom repair path is implemented and reviewed.
- Template browsing uses **marketing slugs** (`/templates/portfolio-studio`, etc.) mapped via registry to wizard archetype ids.
- Showrooms and gallery stay **public**; sign-in required for site creation, not for viewing.
- **`/sites/*` is owner preview/export verification**, not template showroom or public hosting.
- Homepage carousel cards: **real matrix imagery**, full-bleed, **no visible buttons or description boxes** on cards.
- Focused carousel card: **whole card → showroom**; side cards: **recenter/focus first**.
- Carousel: arrow redesign + **swipe on mobile/tablet**; manual navigation only (no autoplay/dots).
- `/templates`: **grid, three wide on desktop**, left filter menu, **image-dominant cards**, **no card buttons**, card click → showroom.
- Showrooms: demonstrate selected template **“at work”** with honest claims — no fake reviews, clients, checkout, booking, hosting, AI, or integrations.
- Open Design owns visual/aesthetic direction; engineering owns planning, implementation, verification.
- Registry (Phase A) remains single source of truth — repairs should extend registry/preview components, not duplicate maps.

---

## Open Design Direction To Preserve

Read-only references (do not edit in implementation milestones without Open Design role):

| Artifact | Relevance |
| --- | --- |
| `Open_Design/.../daymark-template-carousel-direction.html` | Homepage belt: centering math, full-bleed `<img>`, side-card focus-first, frosted arrows, swipe mobile, no dots/buttons/description boxes |
| `Open_Design/.../template-carousel-visual-direction.html` | Companion carousel visual direction |
| `Open_Design/.../template-visual-matrix.md` | Matrix naming, section rhythms, Phase 2A gap alignment for all six templates |
| Registry `openDesignAssetPath` + matrix PNGs under `template-visual-matrix-assets/` | Intended preview imagery source when promoted |

**Carousel direction highlights to preserve in runtime repair:**

- Transform-based centering (not padding/grid hacks)
- Single anchor per focused card; image `object-fit: cover` edge-to-edge
- Side-card click → focus transition, not immediate navigation
- 58px frosted arrow controls, SVG chevrons, vertically centered to belt
- Swipe on tablet/mobile; `aria-live` for position (no visible dot row)

**Gallery/showroom:** Matrix-first visual language from `template-visual-matrix.md` should inform card and showroom preview stages even where carousel HTML does not specify every pixel.

---

## Implementation Needs

### Shared / cross-surface

1. **Preview asset strategy** — Decide how matrix PNGs (or approved handoff copies) become runtime-safe URLs; flip or gate `runtimeReady` per asset in registry.
2. **Shared preview component layer** — Replace or branch `TemplateGalleryCardPreview` into matrix-image mode vs legacy structure scaffold (carousel + gallery + possibly showroom hero).
3. **Registry-driven paths only** — Keep slug/archetype/showroom/use-template paths in registry helpers.
4. **Honest copy audit** — Re-verify CTAs and disclaimers after visual repair.
5. **Tests** — Extend unit tests for carousel focus-first logic, swipe handlers, and preview asset selection; browser QA on `/`, `/templates`, all six showrooms.

### Homepage carousel (likely Milestone 3)

- Rebuild layout: transform/translate belt centering per Open Design direction
- Remove card footer, buttons, and description boxes from carousel cards
- Implement side-card focus-first interaction (click/tap/keyboard)
- Redesign arrow controls
- Add touch swipe for mobile/tablet
- Wire matrix images when asset strategy allows
- Retain accessibility: `aria-live`, focus rings, keyboard arrows, `motion-reduce`

### `/templates` gallery (likely Milestone 4)

- Image-dominant cards with matrix fill (minimal or no text overlay per PO sign-off)
- Confirm desktop three-column grid at standard desktop breakpoint (not only `xl`)
- Keep left filter aside; whole-card link to showroom
- Align hover/focus states with marketing visual system
- Optional: minimal title overlay inside image (PO question)

### Showroom pages (likely Milestone 5)

- Replace wireframe preview stage with matrix-led or recipe-aligned visual demo
- Clarify above-the-fold hierarchy: visual demo before metadata walls
- Keep **Use this template** + breadcrumb; preserve honest starter-direction disclaimer
- Ensure clear visual distinction from `/sites/[siteSlug]` owner preview
- Evaluate performance if moving toward embed/live preview (may be v2)

---

## Open Design Needs

| Need | Notes |
| --- | --- |
| Carousel direction sign-off | HTML artifacts exist locally; confirm they are the implementation source-of-truth vs `design-handoffs/` packet |
| Gallery card visual spec | Image-only vs minimal label; hover state; aspect ratio; filter aside spacing at desktop |
| Showroom preview spec | Static full-width matrix screenshot vs multi-section scroll mock vs embedded recipe frame |
| Matrix asset promotion | Which PNGs are approved for runtime; alt text; any crop variants for carousel vs grid vs showroom |
| Arrow + swipe motion | Duration/easing tokens aligned with Daymark marketing motion (respect `motion-reduce`) |
| Tablet breakpoint behavior | When swipe replaces vs supplements arrows |

If gallery/showroom visual specs are incomplete, run an **Open Design repair direction milestone** before engineering gallery/showroom implementation.

---

## Product-Owner Questions

Simple language; answer before or during the first implementation milestone for each surface:

1. **Preview images:** Are the existing Open Design matrix PNGs approved for runtime, or do they need a handoff promotion step first?
2. **Gallery cards:** Image only with no text on the card, or a small template name overlay on the image?
3. **Showroom demo v1:** Is a large static matrix image enough to show the template “at work,” or do we need a taller multi-section visual?
4. **Legacy links:** Should external `simple-offer` links redirect to `single-offer`, or leave as-is?
5. **Carousel side cards:** Confirm second tap on an already-focused side card does not navigate (focus only until centered)?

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

**Phase E remains blocked until step 6 completes.**

| Order | Milestone | contributor | Goal |
| --- | --- | --- | --- |
| **1** | **Open Design — template surface repair direction** | Open Design | Sign off carousel (existing HTML), add gallery grid + showroom preview specs if gaps remain; record decisions in handoff/decision docs |
| **2** | **engineering — homepage carousel runtime repair** | engineering | Implement Open Design carousel direction against live registry; matrix images if PO approves assets |
| **3** | **engineering — `/templates` gallery runtime repair** | engineering | Image-dominant three-wide grid, matrix cards, filter aside preserved |
| **4** | **engineering — showroom page runtime repair** | engineering | Visual demo stage showing template “at work”; tighten hierarchy; honest CTAs |
| **5** | **Review — full template browsing journey** | engineering + PO | Browser QA `/` → `/templates` → each showroom → Use template path; accessibility and mobile swipe |
| **6** | **Reconsider Phase E** | engineering | Only after step 5 passes — wizard/starter differentiation |

**Dependency notes:**

- Milestone 2 can start when carousel Open Design direction is signed off (likely ready).
- Milestones 3–4 may depend on Milestone 1 for gallery/showroom pixels.
- Shared preview asset work should be planned in Milestone 2 or a thin pre-milestone spike to avoid three different image pipelines.

---

## Verification Targets (for future implementation milestones)

- `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`
- Browser QA: `/`, `/templates`, all six `/templates/{slug}` routes
- Mobile/tablet: swipe on carousel; three-wide desktop gallery
- Link audit: focused carousel card → showroom; side card focus-first; gallery card → showroom; showroom Use template → wizard preselect
- No regression: `/sites/*` still owner preview only
- Production build check for hydration issues on marketing shell

---

*Planning milestone — 2026-06-22. No runtime changes authorized by this document alone.*
