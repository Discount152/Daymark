# Changelog

All notable Daymark changes are tracked here. Daymark versions describe **product capability**, not AtlasFront framework capability. This changelog was added retroactively without rewriting git history; see [`docs/versioning-policy.md`](docs/versioning-policy.md), the [release ledger](docs/releases/daymark-release-ledger.md), and the [commit inventory](docs/releases/daymark-commit-inventory.md). Cross-repo compatibility lives in [`docs/dependency-compatibility.md`](docs/dependency-compatibility.md).

Format is loosely [Keep a Changelog](https://keepachangelog.com/); versions follow [`docs/versioning-policy.md`](docs/versioning-policy.md).

## [Unreleased]

### Changed
- Promoted marketing nav mega-menu v1 (Products / Solutions / Resources) from Open Design; handoff `?v=2026-06-20-nav`; ported to AtlasFront `ProductMarketingHeader` + Daymark `productMarketingNavGroups`.
- Re-synced Open Design ownership handoff + preview note sections (70px headline, copy-column padding, border, responsive stack; preview note container centering); handoff `?v=2026-06-19-handoff-note`, AtlasFront CSS, and localhost `<aside>` aligned.
- Re-synced Open Design hero side-d at ≥2400px (`right: 8vw; top: 360px; rotate: 12deg`); handoff packet `?v=2026-06-19-hero`, element map, and AtlasFront CSS aligned.
- Promoted Open Design homepage handoff to `homepage-product-marketing-visual-system-2026-06-18` (template belt: six cards, three-set carousel; hero: 1900/2400 ultrawide scene with side-c/d); packet + element map synced; ported to AtlasFront.
- Promoted Open Design homepage handoff to `homepage-product-marketing-visual-system-2026-06-17` (template showcase belt: card bodies, endless carousel, selection); June 16 packet archived under `design-handoffs/open-design/05-archive/`.
- Ported template showcase belt to AtlasFront `TemplateShowcaseSection` and Daymark `product-home.content.ts` (starts labels, Use template CTAs, Preview/Selected, seamless carousel track sets).
- Promoted Open Design homepage handoff to `homepage-product-marketing-visual-system-2026-06-16` (split `index.html`, `styles.css`, `script.js` from `daymark-visual-design.html`); previous June 15 packet archived under `design-handoffs/open-design/05-archive/`.
- Ported June 16 approved homepage handoff to AtlasFront product-marketing components/CSS and Daymark homepage content (section centering, audience examples, guided-flow preview copy, mobile nav Sign in divider).
- Homepage preview note, hosting handoff copy, and footer Templates link aligned with the approved Open Design handoff.
- Synced Open Design homepage product-marketing handoff package (`homepage-product-marketing-visual-system-2026-06-15`, now archived) with current app chrome, copy, CTA shape, and hero behavior.
- Native Open Design preview now mirrors the localhost product-marketing visual system for templates cards, CTA styling, typography, gradients, and the "What happens next" section.
- Native Open Design templates intro now matches localhost spacing and kicker/text sizing instead of reusing homepage hero spacing.
- Open Design homepage handoff now reflects the current `/templates` route, template-selected setup paths, and AtlasFront product-marketing component boundary.
- Open Design workflow now requires a plain-language scan of both local repos (`Daymark` and `AtlasFront`) before promoting visual handoffs or asking engineering to implement approved design work.

## [0.10.0-alpha.0] - 2026-06-15

### Added
- **Product-marketing homepage** — `daymarkProductMarketing` preset opt-in, AtlasFront product-marketing sections, polished layout, and product-marketing header on `/`.
- **Public `/templates` page** — six archetype starting points with links into setup via `?template=<SiteArchetypeId>`.
- **Template-respecting setup** — wizard keeps the URL-selected archetype unless the user intentionally switches structure; normal `/app/sites/new` recommendation unchanged.
- Open Design integration workflow (`docs/workflows/open-design-integration.md`) and design-intake area (`design-handoffs/README.md`).
- Retroactive version-patch system: changelog, versioning policy, commit inventory, release ledger, and Daymark↔AtlasFront dependency-compatibility matrix.
- Release-cut workflow (`docs/workflows/release-cut-checklist.md`) — standard on capability PR merge.

### Known Limitations
- Templates are structural starting points (archetypes), not distinct visual skins in the editor.
- `faq-preview` and `testimonials-preview` remain read-only.
- Export package generation is not live.

### Compatibility
- Requires AtlasFront **`atlasfront-v0.8.0-alpha.0`** (`835a66e` or later) for product-marketing sections and `TemplateGallerySection`.

## [0.9.0-alpha.0] - 2026-06-14

### Added
- Editable `marketing-cta` sections in the persisted editor — title, body, primary/secondary CTA label and link, and row/stack layout, saved through the existing draft save/publish path.
- CTA href validation (relative paths or `http(s)` URLs) and secondary-CTA label/link pairing checks; draft-save content warnings for empty CTA fields.

### Known Limitations
- `faq-preview` and `testimonials-preview` remain read-only until later slices.

## [0.8.0-alpha.0] - 2026-06-14

### Added
- Completion-loop reality audit and editability matrix.

### Changed
- Current-state docs (README, start-here, documentation map) point to editable generated sections as the next product move.

### Known Limitations
- Generated `marketing-cta`, `faq-preview`, and `testimonials-preview` sections are read-only at this point.

## [0.7.0-alpha.0] - 2026-06-10

### Added
- Wizard polish: weekly-hours widget (local business) and an optional image-URL step across archetypes.
- Site folders — create/delete folders and move sites; folder filter chips on `/app`.

### Infrastructure
- `postinstall` runs `prisma generate`; `SiteFolder` model and migration added.

### Known Limitations
- No file upload; image URLs are stored in answers but not injected into the generated draft.

## [0.6.0-alpha.0] - 2026-06-10

### Added
- Per-archetype wizard branch questions.

### Changed
- Product homepage refreshed to match the wizard workflow.

### Fixed
- Reapply-confirmation red text contrast.

## [0.5.0-alpha.0] - 2026-06-10

### Added
- Site manager (duplicate, delete).
- Redo setup — reapply the wizard to an existing site (replaces homepage draft only; slug, status, snapshots preserved).

## [0.4.1-alpha.0] - 2026-06-10

### Added
- Offerings branch question in the wizard.

### Changed
- Wizard QA hardening: multi-entry offerings, stepper navigation, status badges.

## [0.4.0-alpha.0] - 2026-06-10

### Added
- Initial get-started wizard for self-service site creation.

## [0.3.0-alpha.0] - 2026-06-09

### Changed
- Reframed preview/export language: `/sites/[siteSlug]` is an in-Daymark preview, not final hosting; export package is planned.

## [0.2.2-alpha.0] - 2026-06-09

### Fixed
- Isolated tenant route layout so `/sites/*` no longer inherits Daymark product chrome.

## [0.2.1-alpha.0] - 2026-06-09

### Fixed
- Customer journey copy repair (branding, stale copy, public URL discovery).

## [0.2.0-alpha.0] - 2026-06-09

### Added
- Product homepage and public preview route foundation.

## [0.1.0-alpha.0] - 2026-06-09

### Added
- Repo split out of AtlasFront; consumes `@atlasfront/core` via `link:../AtlasFront`.

### Infrastructure
- Turbopack root pin and package exports-resolution learnings documented.
