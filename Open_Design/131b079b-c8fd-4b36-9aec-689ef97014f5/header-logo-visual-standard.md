# Daymark header/logo visual standard

Date: 2026-06-21 (baseline sync)

Scope: Open Design reference only. Do not change Daymark app source or
AtlasFront source from this note.

## Current baseline

- Daymark latest release: `daymark-v0.13.1-alpha.0` (`8f306cf`).
- AtlasFront required release: `atlasfront-v0.11.1-alpha.0` (`1192447`).
- Auth/account visual primitives ship through AtlasFront `0.11.0-alpha.0` and later;
  header/logo/nav alignment is formally tagged in AtlasFront `0.11.1-alpha.0`.
- Source of truth: current repos + localhost. Older Open Design HTML previews
  are historical unless explicitly promoted again.
- Reviewed routes: `/`, `/templates`, `/sign-in`, `/create-account`,
  `/forgot-password`, `/reset-password?token=dummy-token`.

Historical note: before the release cut, this work was verified on AtlasFront
main `87aa6ef` and the logo shape fix landed on `b0c0dfb`. The current
released baseline is AtlasFront `v0.11.1-alpha.0` (`1192447`).

## Locked decision

The homepage Daymark brand treatment is the default for all current and future
Daymark pages unless a future brief explicitly overrides it.

- Do not design a new Daymark logo.
- Do not create a separate auth logo.
- Auth/account pages use the same Daymark mark color, wordmark color, mark
  size, and horizontal brand positioning as the homepage.
- Auth/account pages stay auth-only: no homepage mega nav, no hamburger menu,
  and no extra marketing navigation in the auth header.

## Logo treatment

Use the homepage product-marketing brand mark as the canonical mark:

- Mark size: `34px` by `34px`.
- Mark radius: `12px` (rounded square, not a circle).
- Mark gradient: Daymark homepage green-to-blue gradient, resolved through the
  `daymarkProductMarketing` visual preset.
- Mark shadow: Daymark homepage brand shadow, resolved through the
  `daymarkProductMarketing` visual preset.
- Brand gap: `11px`.
- Brand text: homepage foreground color, `18px`, semibold,
  `letter-spacing: -0.01em`.

Do not use a separate darker auth-only logo variant.

## Header geometry

Current Daymark-specific visual target:

- Header total height: `80px`.
- Top edge remains at `0`.
- Header contents are vertically centered in the `80px` band.
- Header inner bar: `3.75rem` (`60px`).
- Header vertical padding: `0.625rem` top and bottom (`10px` + `10px`).
- Desktop brand/logo left at `>=1280px`: `100px`.
- Desktop right inset at `>=1280px`: `24px`.
- Mobile side inset: `16px`.
- Logo mark: `34px` by `34px`.
- Logo center Y: `40px`; mark top is approximately `23px`.

Do not keep auth headers in a centered narrow container as the Daymark brand
standard. Auth pages should use auth-only chrome, but the brand position should
line up with the homepage.

## Framework boundary

These Daymark values are not AtlasFront universal defaults.

- Daymark-specific header/logo values belong only under the
  `[data-visual-preset="daymarkProductMarketing"]` preset.
- AtlasFront should expose configurable framework primitives and neutral
  fallback values.
- Generic AtlasFront fallback behavior may remain different, for example a
  smaller fallback mark and standard framework insets.
- Do not add Daymark-only page CSS to force the header/logo values.

## Current verified behavior

Verified from current repo + localhost against AtlasFront `0.11.1-alpha.0`:

- Homepage and `/templates`: 80px header band, brand left `100px`, right edge
  aligned to `24px`, `34px` rounded-square mark, homepage gradient.
- `/sign-in`: same 80px band, brand left `100px`, `34px` mark, same gradient,
  auth-only route switch, no hamburger or mega nav.
- `/create-account`, `/forgot-password`, and reset states: same header geometry
  and auth-only chrome.
- Mobile auth around 390px: 80px header, brand left `16px`, no hamburger.
- Daymark source did not need a page-level source change for the baseline fix.

## AtlasFront primitive status

AtlasFront `0.11.1-alpha.0` includes the preset-driven primitives:

- `ProductMarketingBrandMark`
- `ProductMarketingBrandLink`
- `ProductMarketingHeader`
- `AuthHeader`

`ProductMarketingHeader` and `AuthHeader` use the same brand link primitive.
Daymark-specific values are scoped to the `daymarkProductMarketing` preset.

Implementation note: record compatibility in
[`docs/dependency-compatibility.md`](../../docs/dependency-compatibility.md).
See also [`docs/solutions/marketing-header-nav-reference.md`](../../docs/solutions/marketing-header-nav-reference.md).
