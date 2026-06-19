# Sync Notes - June 15, 2026

Scope: Open Design handoff files only. Daymark and AtlasFront production source files were used as local references and were not edited.

## Synced

- Homepage static preview now includes the product-marketing header, Sign in link, mobile hamburger navigation, and SiteFooter treatment.
- Desktop layout follows the attached guide: brand and hero content align to the teal 100px left guide, header links are centered as their own group, Sign in / Create your site sit in the right-side marked areas, and the side-a hero animation starts at the orange guide.
- Desktop right edge is corrected: the header no longer reserves a 100px right gutter, and the hero scene/card/grid runs to the browser edge instead of ending early.
- Edit-mode alignment now cache-busts `styles.css` with `?v=2026-06-16-right-edge`, and `.page .container` explicitly keeps the preview margin if the editor canvas tries to restore centered container defaults.
- Tablet/mobile keeps the existing responsive breakpoints; below the hamburger breakpoint, Create your site is removed from the nav bar and Sign in moves into the hamburger menu.
- Footer `Templates` link points to `/templates`.
- Homepage CTAs use the 6px product-marketing primary/ghost treatment instead of pill buttons.
- Hero scene keeps the current app-targeted structure: scene grid, side-a/main/side-b cards, 46px toolbar, export chip, and heroFloat/cardSlideA/cardSlideB/sectionRise/exportPulse motion.
- Guided-flow Step 01 and Step 04 preview copy matches Daymark content in both `index.html` and `script.js`.
- Hosting-handoff copy uses two sentences: "You choose where the finished site goes next. Daymark does not host your final website."
- Preview note uses the bordered soft band treatment with centered text and the `/sites/your-site-slug` chip.
- Template showcase belt fade is locked at the page edges: full-width belt outside `.container`, mask stops at **3% / 97%**. The older **7% / 93%** inset is obsolete and should not be restored during manual edits or revert passes.

## Verification

- Static handoff served at `http://127.0.0.1:4173/` returned the expected homepage hero, CTAs, preview note, footer, Sign in, and footer business copy.
- Local Daymark at `http://localhost:3001/` returned the same key homepage/chrome copy.
- Static `/templates/` route returned 200, includes the updated marketing chrome, and does not contain the old `/#template-showcase` link.
- A true rendered side-by-side screenshot pass was not available in this session because the in-app browser surface was not registered and this Open Design CLI build does not expose a render/screenshot wrapper command.

## Open / Intentional

- Mobile hero hybrid remains TBD. This static homepage mirrors the current app by hiding the hero scene below 768px instead of locking a final mobile preview.
- Small-screen hero and closing CTA width remains under evaluation: full-width stacked buttons versus wrapped intrinsic buttons.
- Signed-in marketing-header state is still TBD.
- Templates page was checked for route/link drift only. Its page-specific CTA treatment can remain until a dedicated templates review says otherwise.
