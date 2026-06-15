# Design Decision Handoff

## Design Area

Homepage / landing page product-marketing visual system.

## Approved Visual Direction

This is approved as the new main Daymark homepage direction, not just a visual exploration.

The homepage should feel premium, polished, friendly, guided, and more visually alive than the earlier clean draft. The first impression should be a bold brand page that shows finished website outcomes, not an editor dashboard.

The current homepage message is approved for now and can be refined later.

## Screens Affected

- Main Daymark homepage / landing page.
- Public templates page (`/templates`) as the destination for homepage template links.
- Product-marketing sections that explain the Daymark promise.
- Future homepage visual system references for editor and preview polish, if approved later. This approval does not include editor or export implementation.

## Elements To Add

- Large bold hero headline.
- Animated finished-site preview hero.
- Large template showcase cards.
- Guided flow section: choose, shape, preview, handoff.
- Ownership / hosting handoff block.
- Audience example coverage for local service, portfolio/studio, local storefront, product/simple offer, and personal brand users.
- Primary CTA wording: "Create your site."
- Secondary CTA wording: "Explore templates."
- Future CTA idea: "Let AI help you."
- Public templates-page path for browsing starting points before setup.

## Elements To Remove

- Generic small feature-grid feeling.
- Editor-like tool panels on the homepage hero.
- Any homepage copy that implies Daymark hosts the final customer website.
- Any copy that makes full export-code generation sound live unless Move 3 is paired with the technical review.

## Elements To Change

- Replace "Generate export code" in the primary homepage flow with "Prepare hosting handoff."
- Use "export-ready," "host elsewhere," "hosting handoff," and "preview before handoff" as safe language.
- Treat direct "Generate export code" language as future-facing until the real export work is implemented.
- Make code ownership a strong homepage message.
- Use "Let AI help you" only as a future-facing CTA idea until the AI-assisted flow is ready for product review.
- Make the homepage sell the outcome before explaining tools.
- Route `Templates` and `Explore templates` to `/templates`.
- Route `Create your site` to `/sign-in`.
- Route each templates-page `Use this template` action to `/app/sites/new?template=<template-id>`.
- When setup opens with `?template=...`, keep that starting point selected while still asking for website details.
- Do not auto-recommend a different structure when a user arrived from a selected template. Let the user intentionally switch only if they choose to.
- Keep homepage section anchors aligned with the app: `/#guided-creation-flow` and `/#hosting-handoff`.

## Visual Style Notes

- Premium and polished, but still friendly for beginners.
- Start with calm and premium motion. Test a more playful or active version later only if this direction does not feel right.
- Clean minimal layout with more energy, not sterile whitespace.
- Large confident type.
- Keep the current finished-site preview motion in the hero for this review.
- Big visual cards with calm hover and motion states.
- For this sprint, localhost is the visual source of truth. Native Open Design templates-page cards should match the AtlasFront `TemplateGallerySection`: gradient preview panels, rounded marketing cards, pill CTAs, subtle hover lift, muted body text, green accent labels, and the centered product-marketing closing section.
- Motion is decorative. The page must still make sense if motion is reduced or disabled.
- Reduced-motion behavior should remain in the implementation.

## Assets Created

- `01-active-drafts/landing-homepage-bold-motion-2026-06-15/index.html`
- `01-active-drafts/landing-homepage-bold-motion-2026-06-15/styles.css`
- `01-active-drafts/landing-homepage-bold-motion-2026-06-15/script.js`
- `01-active-drafts/landing-homepage-bold-motion-2026-06-15/README.md`
- `01-active-drafts/landing-homepage-bold-motion-2026-06-15/critique.json`

Approved review copy:

- `02-approved-for-technical-review/homepage-product-marketing-visual-system-2026-06-15/`

## Functionality Implied

- Animated hero/site-preview scene.
- Decorative hero motion that still works if motion is reduced or disabled.
- Guided-flow step preview interaction.
- Template showcase hover and movement.
- Templates page with six starting points and setup handoff links.
- Setup flow should respect the selected template from the URL while still collecting the user's website information.
- Reduced-motion support.
- Product copy system that avoids final-hosting claims.

## Daymark Fit

This appears to be Daymark-only product-marketing UI. It belongs to the customer-facing Daymark homepage first.

## AtlasFront Component Boundary

AtlasFront now provides reusable product-marketing support for this direction:

- Animated builder/site-preview hero.
- Large template showcase cards.
- Template gallery cards for the public `/templates` page.
- Guided flow section.
- Ownership/export handoff block.

Daymark still owns the homepage copy, template copy, routes, CTA destinations, and product promise language.

Token fit looks mostly compatible with semantic tokens, but the review should check these possible gaps:

- Strong homepage accent token.
- Soft surface token.
- Card and hero shadow tokens.
- Larger radius scale for premium marketing cards.
- Motion timing tokens for calm decorative animation.

## Questions For planning / engineering

- Are the current AtlasFront product-marketing components flexible enough for the next homepage visual pass?
- Does the `/templates` page need extra visual states beyond the current template gallery cards?
- Does Move 3 need to be paired with this homepage review before "Generate export code" can appear as live product copy?
- Should "Let AI help you" wait for a later homepage pass, or be included as a future-facing CTA in the first implementation plan?
- Are any new semantic tokens needed, or can current AtlasFront tokens express the visual direction cleanly?

## Do Not Implement Yet

- Do not change Daymark runtime behavior from this handoff alone.
- Do not change AtlasFront source from this handoff alone.
- Do not claim final export-code generation is live unless the related product work is implemented.
- Do not present `/sites/[siteSlug]` as a final hosted customer website.
