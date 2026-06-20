# Changelog

## [Unreleased]

- Synced Open Design and Daymark docs to released header/logo/nav baseline: Daymark `0.13.1-alpha.0` (`8f306cf`) requires AtlasFront `0.11.1-alpha.0` (`1192447`); Daymark-specific values remain scoped to `daymarkProductMarketing`.
- Renamed Daymark solutions doc to `marketing-header-nav-reference.md` (from `warm-tint-detached-nav.md`) to reflect broader header/nav/logo reference scope.
- Synced Open Design header/logo references to current repo/localhost baseline: preset-driven header/logo fix is released in AtlasFront `0.11.1-alpha.0`; Daymark-specific `80px`/`100px`/`34px` values are scoped to `daymarkProductMarketing`, not AtlasFront universal defaults.
- Locked Daymark header/logo visual standard: homepage brand treatment is canonical across pages; auth/account should reuse homepage mark color and homepage-aligned header positioning through AtlasFront primitives.
- Synced Open Design auth/account notes and artifact metadata to shipped repo state: Daymark `0.13.0-alpha.0` with AtlasFront `0.11.0-alpha.0`; localhost/repo now supersede older auth HTML previews.
- Synced Open Design native nav preview and handoff notes to accepted localhost Warm tint / Direction B behavior; no Daymark or AtlasFront code changes.
- Marketing nav mega-menu v1: Products / Solutions / Resources in living HTML + handoff packet (`?v=2026-06-20-nav`); ported to `ProductMarketingHeader` on localhost.
- Embedded Geist via `@font-face` + `assets/geist-latin.woff2` so O.D./HTML preview matches localhost (`next/font`); handoff packet regenerated (`?v=2026-06-19-geist`).
- Ownership headline: explicit two-line break — “Your website” / “files stay yours.” (`.ownership-title-line` block spans + `titleLines`); handoff `?v=2026-06-19-ownership-lines`.
- Ownership handoff section: 70px headline, copy-column top padding, border, responsive stack; preview note container centering — synced to handoff packet and AtlasFront.
- Hero side-d card repositioned at ≥2400px (`right: 8vw; top: 360px; rotate: 12deg`) to sit between main and side-b and clear the export chip; synced to handoff packet and element map.
- Added a Daymark site element map illustration that labels the current homepage header, hero, preview scene, template cards, guided flow, handoff pack, audience examples, preview note, closing CTA, and footer in plain language.
- Added a Daymark visual-design handoff artifact for the approved product-marketing homepage direction, including responsive navigation, finished-site preview motion, template starters, guided creation, hosting handoff language, audience examples, and route-safe CTA copy.
