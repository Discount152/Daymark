# Geist embed in Open Design HTML

## Problem

Open Design and the handoff HTML named `"Geist"` in `--font-display` / `--font-body` but did not load the font. On Windows 10, preview fell back to **Segoe UI**. Localhost uses **Geist via `next/font`** in `layout.tsx`. Typography diverged — ownership headline looked bolder in O.D. and wrapped differently.

## Root cause

CSS `font-family: "Geist", …` without `@font-face` is a name-only reference. Browsers use the next fallback (system-ui / Segoe UI). End-users were always on Geist; reviewers were not.

## Fix

1. Add `assets/geist-latin.woff2` beside `daymark-visual-design.html` (Geist variable, v1.7.2 from [vercel/geist-font](https://github.com/vercel/geist-font), SIL OFL).
2. Add `@font-face` after `:root` in living HTML (and handoff `styles.css` via split script):

```css
@font-face {
  font-family: "Geist";
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url("./assets/geist-latin.woff2") format("woff2");
}
```

3. Regenerate handoff: `node scripts/split-open-design-handoff.mjs <source.html> <outDir> 2026-06-19-geist` — script copies `assets/`.

## Does this affect end-users?

No. Only O.D./handoff preview changes. Production still loads Geist through `next/font`.

## Verify

- Hard-refresh `daymark-visual-design.html` in Firefox (`Ctrl+Shift+R`).
- DevTools → ownership `h2` → `font-family` resolves to **Geist** (not Segoe UI).
- Compare `localhost:3001/#hosting-handoff` at 1440px — headline weight and wrap should align.

## Refresh font asset

Download [geist-font-v1.7.2.zip](https://github.com/vercel/geist-font/releases/tag/v1.7.2), copy `Geist/webfonts/Geist[wght].woff2` → `assets/geist-latin.woff2`, regenerate packet.
