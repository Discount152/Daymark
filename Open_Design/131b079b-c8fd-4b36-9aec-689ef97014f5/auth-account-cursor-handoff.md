# Daymark auth/account current reference

Date: 2026-06-21 (baseline sync)

Scope: design/reference sync only. Do not change auth behavior, callback
routing, template routing, onboarding behavior, Daymark app source, or
AtlasFront source from this Open Design note.

## Current baseline

- Daymark latest release: `daymark-v0.13.1-alpha.0` (`8f306cf`).
- AtlasFront required release: `atlasfront-v0.11.1-alpha.0` (`1192447`).
- Auth/account visual primitives ship through AtlasFront `0.11.0-alpha.0` and
  later; header/logo/nav alignment is formally tagged in AtlasFront `0.11.1-alpha.0`.
- Auth pages use AtlasFront auth visual primitives.
- Desktop auth pages use the full helper rail.
- Mobile auth pages use the compact helper summary instead of the large helper rail.

Historical note: before the release cut, header/logo work was verified on
AtlasFront main `87aa6ef` and the logo shape fix landed on `b0c0dfb`. The
current released baseline is AtlasFront `v0.11.1-alpha.0` (`1192447`).

Important: current repos + localhost are ahead of the older Open Design auth
HTML previews. Do not treat old auth previews as current implementation. If
any Open Design artifact conflicts with localhost, localhost wins.

## Source of truth reviewed

- `http://localhost:3001/`
- `http://localhost:3001/sign-in`
- `http://localhost:3001/create-account`
- `http://localhost:3001/create-account/check-email`
- `http://localhost:3001/create-account/create-password`
- `http://localhost:3001/create-account/profile`
- `http://localhost:3001/sign-in/password`
- `http://localhost:3001/forgot-password`
- `http://localhost:3001/reset-password`
- `http://localhost:3001/reset-password?token=dummy-token`
- Attached Open Design reference screenshot: `mqmis3j5-image.png`

Guarded route note: direct visits to create-password/profile/reset-password
redirect when token or session context is missing. Preserve that behavior.

## Current shipped auth direction

Use the shipped AtlasFront auth primitives: a simple auth-only Daymark header,
a focused form card, and a warm-tint helper rail that explains saved website
work. Do not use the full homepage mega nav on auth pages.

The helper rail borrows the homepage's pale blue grid canvas and compact
website-preview card vocabulary in a smaller, non-animated auth context. Do not
copy the full hero scene into auth pages.

Account creation copy can mention:

> Save your website setup, drafts, previews, and handoff files.

Other steps should use shorter saved-work copy and avoid repeating "handoff
files" everywhere.

## Header/logo visual standard

Homepage brand treatment is the default for auth/account pages too. Auth pages
keep the simple auth-only header, but the logo mark, wordmark color, and brand
positioning match the homepage through AtlasFront `0.11.1-alpha.0`.

- Use the homepage logo mark: `34px` square, `12px` radius (rounded square),
  green-to-blue gradient and shadow resolved through the `daymarkProductMarketing` preset.
- Use homepage brand text treatment: foreground color, `18px`, semibold,
  `letter-spacing: -0.01em`, `11px` gap from mark.
- Desktop auth header target: `80px` header band, top edge at `0`, contents
  vertically centered.
- Daymark preset rhythm: `3.75rem` (`60px`) inner bar plus `0.625rem` (`10px`)
  top and bottom padding.
- Desktop wide alignment at `>=1280px`: brand starts at `100px`; right inset
  is `24px`.
- Mobile alignment: brand starts at `16px`, keeps the `80px` header band, and
  remains auth-only with no hamburger menu.
- Do not keep a separate darker green auth logo variant.

Framework boundary: Daymark-specific header/logo values belong only under
`[data-visual-preset="daymarkProductMarketing"]`, not AtlasFront universal
defaults. Do not patch this per Daymark route with one-off page CSS.

## AtlasFront primitive status

These primitives are part of the shipped AtlasFront auth visual system or
are covered by the shipped composition:

- Auth split shell with form slot, helper rail slot, route switch rhythm, and
  mobile compact helper summary.
- Auth-only header using Daymark product-marketing tokens without the full
  mega-menu.
- Auth method stack for Google, email/password, dividers, helper links, and
  route switches.
- Auth helper/status surfaces for saved work, verification, profile setup, and
  reset states.
- Password requirement copy/checklist treatment.
- Inline security/status notices for verification, reset, and auth error states.

Future Open Design work should reference these shipped AtlasFront primitives,
not the older HTML preview's pre-ship stop-list.

Header/logo primitives in AtlasFront `0.11.1-alpha.0`:

- `ProductMarketingBrandMark`
- `ProductMarketingBrandLink`
- `ProductMarketingHeader` and `AuthHeader` sharing the same brand link
  primitive
- Daymark-specific header/logo geometry scoped to
  `[data-visual-preset="daymarkProductMarketing"]`

See also: [`header-logo-visual-standard.md`](header-logo-visual-standard.md),
[`../../docs/solutions/marketing-header-nav-reference.md`](../../docs/solutions/marketing-header-nav-reference.md).

## Keep unchanged

- Google remains available on `/sign-in` and `/create-account`.
- Email account creation remains email -> verify -> password -> profile -> original destination.
- `callbackUrl` and template selection preservation stay intact.
- Current redirects for missing token/session context stay intact.
