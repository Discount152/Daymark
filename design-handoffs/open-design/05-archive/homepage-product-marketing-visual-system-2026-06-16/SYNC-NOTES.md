# Sync Notes — June 16, 2026

Scope: Open Design handoff files only. Daymark and AtlasFront production source files were used as local references and were not edited.

## Supersedes

This packet supersedes `homepage-product-marketing-visual-system-2026-06-15`. The previous packet has been moved to `05-archive/`.

## Synced

- All content extracted from `daymark-visual-design.html` (single-file source of truth in `Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/`).
- Source split into three files: `index.html` (HTML structure), `styles.css` (all CSS), `script.js` (all JS). Cache-bust parameter `?v=2026-06-16` applied.
- Section container centering overrides added for six sections using `margin-left: auto; margin-right: auto` on `.container` direct children of `#template-showcase`, `#guided-creation-flow`, `#hosting-handoff`, `[data-od-id="audience-examples"]`, `.closing`, and `.site-footer`.
- Flex centering (`flex-direction: column; align-items: center; text-align: center`) applied to section heads for template showcase, guided creation flow, and audience examples.
- Responsive block-display override (`.section-head { display: block }` at ≤980px) is counteracted with explicit per-section flex rules so centering survives tablet viewport.
- Mobile/tablet nav: `.nav-actions .sign-in` and `.nav-actions .button.primary` hidden at ≤980px. "Sign in" added as the last hamburger link after a `mobile-nav-sep` divider.
- Desktop and mobile hero alignment, template belt 3%/97% vignette, guided-flow Step 01 and Step 04 copy, hosting-handoff ownership language, preview-note treatment, SiteFooter, and CTA routes are preserved from the previous sync.

## Verification

- Source file `daymark-visual-design.html` was the only source of truth. No other files in the working directory were used.
- The old duplicate `index.html` in the same folder was intentionally excluded per the source-of-truth rule.

## Open / Intentional

- Mobile hero hybrid remains TBD. This static homepage mirrors the current app by hiding the hero scene below 768px instead of locking a final mobile preview.
- Small-screen hero and closing CTA width remains under evaluation: full-width stacked buttons versus wrapped intrinsic buttons.
- Signed-in marketing-header state is still TBD.
- The old packet had separate `templates.html`, `templates/index.html`, `app/sites/new/index.html`, and `assets/geist-latin.woff2` — these were route-style copies and a font slice. The new packet uses only the single homepage source; route-style copies and assets can be re-added if the sync scope expands.
