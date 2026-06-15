# Templates Page Implementation Handoff

## Purpose

Create a new public Daymark `/templates` page that helps users choose a refined starting point for their website before entering the setup flow.

This page should make templates feel useful, polished, and flexible. A template is a starting point, not a lock-in. Users should understand that they can choose the closest fit, then still change copy, sections, structure, and components later.

## Current Context

Daymark now has a product-marketing homepage built with AtlasFront:

- AtlasFront main baseline: `45c8589`
- Daymark main baseline: `85a2362`
- Daymark root layout opts into `daymarkProductMarketing`
- Daymark homepage uses AtlasFront product-marketing components
- The homepage has a top navigation link labeled `Templates`
- The homepage has an `Explore templates` CTA

Today, those template links point to the homepage template showcase section. The next step is to create a real `/templates` route and point both the nav link and homepage CTA to it.

## Product Principle

Use this framing:

> Choose a starting point, then shape it your way.

Avoid language that makes templates feel finished, rigid, or final.

Do not say:

- "Start with a finished structure."
- "Pick a template and launch."
- "This template includes everything you need."
- "Go live instantly."

Prefer:

- "Choose a refined starting point."
- "Pick the closest fit, then customize from there."
- "Start with structure, then expand it your way."
- "Use this as your first draft, not a box you are stuck in."
- "You can change sections, wording, and direction after setup."

## AtlasFront vs Daymark Ownership

AtlasFront is a reusable website framework for advanced users. It should not become a Daymark-only website-builder app framework.

Use this rule:

**AtlasFront owns reusable website-building primitives.**

Examples:

- marketing sections
- template preview cards
- template grids or showcase sections
- preview frames
- CTA treatments
- visual preset tokens
- reusable layout patterns

**Daymark owns product experience and product decisions.**

Examples:

- `/templates` route
- which templates Daymark offers
- what "Use this template" does
- how a template choice connects to the wizard
- account/sign-in routing
- user-facing explanations about setup, preview, and handoff

If Daymark needs custom CSS or a one-off visual component, pause and decide whether the missing pattern belongs in AtlasFront.

Ask:

1. Would an advanced AtlasFront user reasonably want this component when building a polished website?
2. Is this visual pattern likely to appear on more than one site or page?
3. Is the pattern generic website presentation, rather than Daymark-specific product behavior?

If yes, add the primitive to AtlasFront first. If no, Daymark can own the product-specific composition.

## Target User Experience

The `/templates` page should answer five questions quickly:

1. What kinds of sites can I start from?
2. Which one is closest to what I need?
3. What will this starting point include?
4. Can I change it later?
5. What happens after I choose it?

The page should not feel like a large generic marketplace. It should feel like a guided set of high-quality starting points.

## Initial Template Set

Use the existing Daymark archetype model as the source of truth.

Recommended public template cards:

1. Portfolio / studio
2. Local service site
3. Local storefront
4. Product / simple offer
5. Personal brand
6. Single-offer landing page

These should map to the existing archetypes:

| Public Label | Existing Archetype |
| --- | --- |
| Portfolio / studio | `studio-portfolio` |
| Local service site | `service-business` |
| Local storefront | `local-business` |
| Product / simple offer | `product-brand` or `landing-page`, depending on copy |
| Personal brand | `personal-brand` |
| Single-offer landing page | `landing-page` |

If Product / simple offer and Single-offer landing page feel too similar, keep both but make the distinction clear:

- Product / simple offer: show what you sell or offer, answer questions, drive inquiry.
- Single-offer landing page: focus one page on one action, campaign, signup, or launch.

## Page Content Requirements

Each template card should include:

- title
- short description
- best-for summary
- what it usually starts with
- reassurance that it can be changed later
- primary CTA: `Use this template`
- secondary CTA if useful: `Preview structure` or `Learn more`

Example card shape:

```text
Local service site
For service providers who need trust, clear offers, and an easy contact path.

Starts with:
- service-focused hero
- common questions
- optional proof
- contact call to action

Use this template
You can change sections after setup.
```

## Routing Behavior

Near-term behavior:

- `/templates` is public.
- `Templates` in the homepage nav should link to `/templates`.
- `Explore templates` on the homepage should link to `/templates`.
- Each `Use this template` CTA should route into the existing setup flow.

Preferred near-term link shape:

```text
/app/sites/new?template=service-business
```

This may require a small wizard enhancement later to read the `template` query parameter and preselect or recommend the matching archetype.

If query-parameter support is too much for the first slice, use:

```text
/app/sites/new
```

But the page copy should still explain that the setup flow will help shape the selected direction.

Do not bypass the wizard yet. The wizard still provides important personalization and honesty checks.

## Template Behavior

Templates should be actual selectable starting points, not static marketing-only previews.

However, selecting a template should not lock the user into that structure.

The intended model:

1. User chooses a template.
2. Daymark opens the setup flow with that starting direction selected or suggested.
3. User answers setup questions.
4. Daymark generates a draft from the template direction plus answers.
5. User can edit and later customize sections/components.

Do not implement a direct "create site from template and skip setup" flow in this slice unless explicitly approved.

## Scope For First Implementation

### Must Have

- New public route: `/templates`
- Page uses AtlasFront visual system and components as much as possible
- Homepage nav `Templates` link points to `/templates`
- Homepage `Explore templates` CTA points to `/templates`
- Six template starting points shown
- Honest copy: starting point, not lock-in
- CTAs route users toward the setup flow
- No final hosting claims
- No full export-generation claims

### Should Have

- Template cards visually match the homepage direction
- Page header aligns with Daymark product-marketing tone
- Clear "what happens next" section
- Clear explanation that users can still customize after setup

### Not In Scope

- Full template engine
- Component-level template editing
- Drag-and-drop
- Visual style editor
- Direct site creation that skips the wizard
- Export package generation
- Custom domains
- Paid template marketplace
- AI-assisted template generation

## Possible AtlasFront Work

Before implementing the Daymark page, check whether AtlasFront already has enough reusable components.

Current likely reusable pieces:

- product-marketing visual preset
- product-marketing CTA style
- existing homepage product-marketing sections

Potential missing AtlasFront primitive:

- a reusable template card/grid section that can be used by advanced AtlasFront users for recipe/template showcases

If a new AtlasFront primitive is needed, implement it in AtlasFront first, then consume it from Daymark.

Possible component names:

- `TemplateGallerySection`
- `TemplateStartingPointCard`
- `TemplateStartingPointGrid`

The component should stay generic. It should not include Daymark-specific routing logic or wizard behavior.

## Suggested File Locations

Daymark:

- `src/app/(daymark)/templates/page.tsx`
- `src/content/pages/templates.content.ts`
- `src/config/product-marketing-shell.config.ts`
- `src/content/pages/product-home.content.ts`
- `src/config/navigation.config.ts`

AtlasFront, only if a reusable primitive is required:

- `src/components/sections/product-marketing/template-gallery-section.tsx`
- `src/components/sections/product-marketing/product-marketing.types.ts`
- `package.json` exports
- `docs/product-marketing-visual-system.md`

## Existing Sources To Reuse

Daymark archetype source:

- `src/platform/onboarding/site-archetypes.ts`
- `src/platform/onboarding/recommend-archetype.ts`
- `src/platform/onboarding/wizard/wizard-content.ts`

Existing homepage content:

- `src/content/pages/product-home.content.ts`

Existing marketing shell:

- `src/components/layout/daymark-product-shell.tsx`
- `src/config/product-marketing-shell.config.ts`

## Implementation Order

1. Inspect current AtlasFront product-marketing components.
2. Decide whether a generic template-gallery primitive is needed in AtlasFront.
3. If needed, build the AtlasFront primitive first and run AtlasFront gates.
4. Create Daymark `/templates` page using Daymark content and AtlasFront components.
5. Update homepage `Explore templates` link to `/templates`.
6. Update marketing nav `Templates` link to `/templates`.
7. Keep setup CTAs routed to `/app/sites/new` or `/app/sites/new?template=...`.
8. Run Daymark gates.
9. Manually review desktop/mobile.

## Verification

Run in AtlasFront if touched:

```text
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run in Daymark:

```text
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Manual checks:

- `/` homepage loads
- `Templates` nav goes to `/templates`
- `Explore templates` goes to `/templates`
- `/templates` renders six starting points
- `Use this template` CTAs go to the setup flow
- Copy clearly says users can customize after setup
- No copy says Daymark hosts the final website
- No copy says export generation is live

## Recommended Commit Split

If AtlasFront changes are needed:

1. AtlasFront commit:

```text
feat(visual-system): add template gallery primitives
```

2. Daymark commit:

```text
feat(marketing): add templates starting-points page
```

If AtlasFront changes are not needed:

1. Daymark commit only:

```text
feat(marketing): add templates starting-points page
```

## Open Questions

Resolved in slice 1–2:

1. **`?template=` preselect** — implemented. `/templates` CTAs link to `/app/sites/new?template=<id>`; the wizard respects the selection and does not auto-recommend a different structure.
2. **Template detail pages** — deferred; one `/templates` page for now.
3. **Static mock previews** — decorative preview frames on cards only (no interactive previews).
4. **Product / simple offer vs single-offer landing page** — mapped to `product-brand` and `landing-page` with distinct public copy.

## Recommended First Slice

Build one public `/templates` page with all six starting points and route CTAs into the current setup flow.

Do not build a full template engine yet.

Do not skip the wizard.

Do not customize individual components from this page yet.

The goal is to give users confidence that they can start from a refined direction and still shape the site their way.
