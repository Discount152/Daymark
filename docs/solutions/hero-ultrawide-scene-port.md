# Hero ultrawide scene port

## Problem

Open Design hero edit added 1900px/2400px responsive layout and side-c/side-d preview cards. AtlasFront only had three side cards and older side-a/b inner markup.

## Fix

- `BuilderHeroShowcaseSection`: side-c/d cards; side-a/b use kicker/title/lines markup matching HTML.
- `product-marketing-visual-system.css`: `--side-c/d` styles, `@media (min-width: 1900px)` and `2400px`, scene grid mask 94%, side-a base `right: 28vw`.
- `globals.css`: `af-card-slide-c`, `af-card-slide-d` keyframes.
- `product-home.content.ts`: hero secondary CTA `arrow-right` icon; proof list `aria-label="Daymark promise"`.

## Verify

- `localhost:3001` at 1920: 3 scene cards + export chip; side-c/d `display: none`.
- At 2560: side-c/d `display: block`; side-d at `right: 8vw; top: 360px; rotate: 12deg`.
- Handoff packet regenerated from `daymark-visual-design.html` (`?v=2026-06-19-hero`).

## Side-d reposition (2026-06-19)

Open Design moved side-d at ≥2400px from bottom-right (`right: 0; bottom: 60px`) to diagonal placement (`right: 8vw; top: 360px; rotate: 12deg`) so it sits between main and side-b without overlapping the export chip.
