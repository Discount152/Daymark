# Homepage Product-Marketing Visual System

Stage: Approved for technical review

This is the approved homepage visual direction for technical review. It is an Open Design handoff, not production app code.

Source sync: refreshed June 15, 2026 against the current local Daymark and AtlasFront working trees. Version baseline remains Daymark `0.10.0-alpha.0` and AtlasFront `0.8.0-alpha.0`; Daymark main was previously referenced at `5c7705a`, but local uncommitted homepage/header/footer/style work is authoritative for this handoff.

Local visual reference: `http://localhost:3001/` for Daymark.

## Locked Decisions

- Homepage role: new main Daymark homepage direction, not just a visual exploration.
- Homepage message: good for now, but expected to be refined later.
- Visual energy: calm and premium first. Playful or more active motion can be tested later if this direction does not feel right.
- Header CTA shape: primary and ghost CTAs use the Open Design product-marketing button style, with a 6px radius. Homepage CTAs are not pill-shaped.
- Header Sign in: stays visible until the user is signed in. Signed-in marketing-header behavior is still TBD.
- Mobile nav: Templates, How it works, and Handoff move into a hamburger menu on small screens. Brand, Sign in, and Create your site stay in the header.
- SiteFooter: marketing pages include the shared footer treatment.
- Template showcase belt: `.template-belt` is a full-viewport-width sibling of `.container` (not nested inside the 1180px column). Edge vignette mask is `transparent → black 3% → black 97% → transparent`. Do not revert to the older `7% / 93%` inset or constrain belt width to the marketing container.
- Marketing column alignment: `.container` is left-aligned with a `1rem` viewport gutter (`margin-left: 1rem; margin-right: auto`), not centered. Brand, hero copy, and section heads share this left edge. Primary nav links stay viewport-centered separately.
- Hero visual: keep the finished-site preview scene for this review: scene grid, side-a/main/side-b site cards, toolbar, export chip, and the current heroFloat/cardSlideA/cardSlideB/sectionRise/exportPulse motion.
- Mobile hero preview: current app hides the hero scene below 768px. Hybrid mobile behavior is not final and should not be locked from this handoff.
- Audience examples: cover local service, portfolio/studio, local storefront, product/simple offer, and personal brand.
- Export promise: code ownership should be a strong homepage message.
- CTA wording: use "Create your site" and "Explore templates" now. Treat "Let AI help you" as a future CTA idea.
- Scope: homepage direction only. Do not treat this as editor or export implementation.

## Current Route Behavior To Preserve

- `Templates` in the top nav goes to the public `/templates` page.
- Footer `Templates` goes to `/templates`, not `/#template-showcase`.
- `Explore templates` goes to `/templates`, not to a homepage section.
- `Create your site` goes to `/sign-in` before setup.
- On the templates page, `Use this template` goes to `/app/sites/new?template=<template-id>`.
- When setup opens with `?template=...`, that starting point stays selected while the user still enters website details.
- `How it works` anchors to `/#guided-creation-flow`.
- `Handoff` anchors to `/#hosting-handoff`.
- The native preview includes route-style copies for `/templates` and `/app/sites/new`.

## What This Review Covers

- A bigger, more confident homepage headline.
- An animated hero area showing finished website previews instead of editor panels.
- Large visual template cards for common customer starting points.
- A companion templates-page preview that reflects the current `/templates` behavior.
- Example coverage for local service, portfolio/studio, local storefront, product/simple offer, and personal brand users.
- A simple guided flow: choose, shape, preview, handoff.
- Clear export language: Daymark prepares the website files, and the user hosts elsewhere.
- The preview-note band: top/bottom borders, soft tinted background, centered text, bold label, and `/sites/your-site-slug` chip.

## Files

- `index.html` - homepage static preview.
- `templates.html` - static preview of the current public templates route.
- `templates/index.html` - route-style copy for `/templates`.
- `app/sites/new/index.html` - setup-flow preview for selected template behavior.
- `styles.css` - visual design and motion.
- `script.js` - mobile menu and guided-flow preview interactions.
- `SYNC-NOTES.md` - current sync notes and known deltas.
- `assets/geist-latin.woff2` - local copy of the current Daymark/AtlasFront marketing font slice for preview matching.

## Important Product Language

Use:

- Preview site
- Export-ready files
- Prepare hosting handoff
- Generate export code only as future-facing language until that product work is implemented
- Hosting handoff
- Host it anywhere

Avoid:

- Daymark hosts the final website
- Go live instantly on Daymark
- Fully automated host setup

## Open Items

- Final mobile hero hybrid is TBD. The static homepage currently mirrors the app by hiding the hero scene below 768px.
- Small-screen hero and closing CTA width remains under evaluation: full-width stacked buttons versus wrapped intrinsic buttons.
- Signed-in marketing-header state is TBD.
- Templates-page CTAs can keep the templates-page direction for now unless a future review explicitly locks them to the homepage CTA treatment.

## Technical Review Boundary

Review this as a homepage/product-marketing visual system. Do not treat it as editor or export implementation.

Full export-code generation should be treated as future-facing unless Move 3 is paired with this review.
