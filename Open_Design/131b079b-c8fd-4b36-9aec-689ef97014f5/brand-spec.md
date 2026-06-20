# Daymark Auth Account Brand Spec

Source: shipped localhost Daymark homepage/auth routes and attached homepage reference `mqmis3j5-image.png` on 2026-06-20. Baseline sync 2026-06-21.

Current baseline for future auth/account work:

- Daymark `0.13.1-alpha.0` (`daymark-v0.13.1-alpha.0` → `8f306cf`).
- AtlasFront `0.11.1-alpha.0` (`atlasfront-v0.11.1-alpha.0` → `1192447`) for
  header/logo/nav baseline; auth visual primitives from `0.11.0-alpha.0` onward.
- Desktop auth pages use the full helper rail; mobile auth pages use the compact helper summary.
- Older Open Design auth HTML previews are historical references only. Repo + localhost win on conflicts.
- Header/logo standard: homepage brand treatment is the default across Daymark pages.

Historical note: before the release cut, header/logo alignment was verified on
AtlasFront main `87aa6ef` and the logo shape fix landed on `b0c0dfb`. The
current released baseline is AtlasFront `v0.11.1-alpha.0` (`1192447`).

## Tokens

```css
:root {
  --bg: oklch(98.0% 0.006 239.8);
  --surface: oklch(100.0% 0.000 89.9);
  --fg: oklch(18.0% 0.024 238.6);
  --muted: oklch(48.0% 0.018 242.1);
  --border: oklch(88.1% 0.009 232.4);
  --accent: oklch(42.7% 0.090 164.7);
}
```

Support colors observed in the current product-marketing preset:

```css
:root {
  --surface-tint: oklch(92.9% 0.040 154.5);
  --marketing-sky: oklch(58.0% 0.125 236.2);
  --marketing-sun: oklch(72.0% 0.140 78.1);
  --success: oklch(54.0% 0.131 149.9);
  --danger: oklch(57.7% 0.215 27.3);
}
```

## Type

- Display: "Geist", "Geist Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif.
- Body: "Geist", "Geist Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif.
- Mono: "Geist Mono", "Geist Mono Fallback", ui-monospace, SFMono-Regular, Menlo, monospace.

## Layout Posture

- Use AtlasFront's shipped auth visual primitives plus Button, Card, Input, Label, FormMessage, Container, and product marketing tokens.
- Keep the auth page focused, not full marketing: one compact form surface paired with the shipped helper rail on desktop and compact helper summary on mobile.
- Carry over the homepage's pale blue grid canvas and compact website-preview card language; do not carry over the full marketing hero scene.
- Use Daymark green for primary actions and at most one other visible accent moment per state.
- Use warm tint for contextual helper panels and account reassurance, not Frost glass or generic white-only cards.
- Keep rounded corners in the AtlasFront range: 6px controls, 12px cards, 18-24px composed panels.
- Preserve auth behavior, callbackUrl/template routing, and current fields; the design pass only changes presentation and documentation.

## Header/Logo Standard

- Homepage brand treatment is canonical unless a future brief explicitly overrides it.
- Logo mark: `34px` square, `12px` radius (rounded square), homepage green-to-blue gradient and
  shadow resolved through the `daymarkProductMarketing` visual preset.
- Brand text: homepage foreground color, `18px`, semibold, `letter-spacing: -0.01em`, `11px` gap from mark.
- Desktop header target: `80px` total band, top edge at `0`, contents vertically centered.
- Daymark preset header rhythm: `3.75rem` (`60px`) inner bar plus `0.625rem` (`10px`) top and bottom padding.
- Desktop wide alignment at `>=1280px`: `100px` brand left and `24px` right inset.
- Mobile alignment: `16px` side inset, same `80px` band, same `34px` mark.
- Auth/account pages stay auth-only, but their brand mark and brand alignment should match the homepage. Do not keep a separate darker auth logo variant.
- These Daymark-specific values belong under `[data-visual-preset="daymarkProductMarketing"]`, not AtlasFront universal defaults.
