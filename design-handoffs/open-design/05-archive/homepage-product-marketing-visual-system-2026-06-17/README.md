# Homepage Product-Marketing Visual System

Stage: Approved for technical review

This is the approved homepage visual direction for technical review. It is an Open Design handoff, not production app code.

Source sync: refreshed June 17, 2026. Supersedes the June 16 packet (archived to `05-archive/`).

Version baseline remains Daymark `0.10.0-alpha.0` and AtlasFront `0.8.0-alpha.0`. Local uncommitted homepage work in `Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/daymark-visual-design.html` is authoritative for this handoff.

Local visual reference: `http://localhost:3001/` for Daymark.

## Locked Decisions (June 17 delta)

- **Template showcase belt (full section):** endless carousel via duplicated card sets in `.template-track-set` wrappers + `template-drift` (`translateX(-50%)`). Hover pauses animation. Belt padding-left lives on `.template-belt`, not the animated track (seamless loop).
- **Template card bodies:** preview thumbnail, title, description, uppercase starts label, ghost **Use template** CTA, **Preview / Selected** status. Click card (not link) toggles selection.
- **Template belt vignette:** `transparent → black 3% → black 97% → transparent`. Full viewport width; not nested in the 1180px column.

See the June 16 README baseline for nav, hero, section centering, CTA routes, and product language.

## Files

- `index.html` — homepage static preview (links to external `styles.css` and `script.js`, `?v=2026-06-17`).
- `styles.css` — visual design, layout, motion, and responsive breakpoints.
- `script.js` — mobile menu, guided-flow preview, template card selection.
- `SYNC-NOTES.md` — sync notes and verification.

## Technical Review Boundary

Review this as homepage/product-marketing visual system. Template belt is approved for port to `@atlasfront/core` `TemplateShowcaseSection` + Daymark `product-home.content.ts`. Do not treat as editor or export implementation.
