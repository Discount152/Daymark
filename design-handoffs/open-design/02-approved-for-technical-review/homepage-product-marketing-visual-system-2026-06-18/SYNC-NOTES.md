# Sync Notes — June 18, 2026

## Supersedes

`homepage-product-marketing-visual-system-2026-06-17` → `05-archive/`

## Template belt (2026-06-18)

- Six template cards (added Product showcase → wizard `product-brand`).
- Three `.template-track-set` copies; `--template-belt-copies: 3`.
- Spacing via `padding-inline-end` on each set (no `gap` on `.template-track`).
- Keyframe: `translateX(calc(-100% / var(--template-belt-copies)))`.

## Hero scene (2026-06-18)

- **1900px+:** hero scene inset + side-a / main / side-b reposition.
- **2400px+:** side-c and side-d cards visible; side-d at `right: 8vw; top: 360px; rotate: 12deg` (between main and side-b, clears export chip).
- **≤767px:** scene hidden (copy + CTAs only).
- Side-a/b inner markup: kicker/title/lines (not mini-nav on side-a).
- Ported to `BuilderHeroShowcaseSection` + `.af-hero-*` CSS + `af-card-slide-c/d` keyframes.

Packet regenerated from `daymark-visual-design.html` (`styles.css?v=2026-06-19-hero`).

## Hero side-d reposition (2026-06-19)

- **2400px+:** side-d moved from bottom-right corner to `right: 8vw; top: 360px; rotate: 12deg` to avoid export-chip overlap.

## Ownership handoff + preview note (2026-06-19)

- **Ownership:** 70px headline, copy-column top padding, border, h2 line-height/margin, 980px stack, 640px radius/file-card layout.
- **Preview note:** centered container rule; `<aside>` semantics on localhost.

Packet regenerated from `daymark-visual-design.html` (`styles.css?v=2026-06-19-handoff-note`).

## Geist font embed (2026-06-19)

- **Problem:** Living HTML named `"Geist"` but did not load it — Windows preview fell back to Segoe UI, so typography (especially ownership headline weight/wrap) diverged from localhost (`next/font` Geist).
- **Fix:** `@font-face` in living HTML + handoff `styles.css`; `assets/geist-latin.woff2` (Geist variable `Geist[wght].woff2`, v1.7.2 from [vercel/geist-font](https://github.com/vercel/geist-font), SIL OFL).
- **Ownership h2:** explicit `font-weight: 700` in CSS (matches localhost scoped rule).
- **Script:** `split-open-design-handoff.mjs` copies `assets/` when regenerating the packet.

Packet regenerated from `daymark-visual-design.html` (`styles.css?v=2026-06-19-geist`).

## Ownership headline line break (2026-06-19)

- **Break:** “Your website” / “files stay yours.” — block `.ownership-title-line` spans in living HTML; `titleLines` + `.af-marketing-ownership-title-line` on localhost (`white-space: nowrap` on desktop; normal wrap @ ≤640px).
- **CSS:** `.ownership h2` and `.af-marketing-ownership-title` use `text-wrap: wrap` (not `balance`) so the break stays stable.

Packet regenerated from `daymark-visual-design.html` (`styles.css?v=2026-06-19-ownership-lines`).

## Marketing nav mega-menu v1 (2026-06-20)

- **Desktop:** Flat Templates / How it works / Handoff replaced with **Products · Solutions · Resources** mega-menu triggers; full-bleed light panel below header; 120ms hover open, 250ms close delay; click toggle; Escape + click-outside close; chevron rotate on open.
- **Products:** Starting points, Guided creation, Preview before handoff, Export-ready files (live) + Editor (Coming soon).
- **Solutions:** Six audience rows in 2-column grid + “View all starting points →” footer.
- **Resources:** How Daymark works, Ownership & hosting (live) + Help center, Blog (Coming soon).
- **Mobile (≤980px):** Hamburger accordion groups; Sign in last after separator; desktop mega panels hidden.
- **Unchanged:** Brand, Sign in, Create your site; footer Templates link; `id="preview-note"`; homepage sections below header.

Decision record: `04-decisions/marketing-nav-mega-menu-2026-06-20.md`

Packet regenerated from `daymark-visual-design.html` (`styles.css?v=2026-06-20-nav`).

## Ported to localhost

| Layer | Status |
| ----- | ------ |
| `BuilderHeroShowcaseSection` | side-c/d, side-a/b markup, proof aria-label |
| `HostingHandoffSection` | file-pack aria-label; ownership grid via CSS; `titleLines` for headline break |
| `product-marketing-visual-system.css` | ownership + preview-note styling; hero breakpoints; **nav mega-menu** (`.af-marketing-nav-mega-*`) |
| `globals.css` | `af-card-slide-c`, `af-card-slide-d` |
| `TemplateShowcaseSection` | six cards, three belt copies |
| `page.tsx` | preview note as `<aside>` |
| `product-home.content.ts` | six templates; hero secondary CTA arrow icon |
| `ProductMarketingHeader` + `product-marketing-nav-mega-menu.tsx` | mega-menu desktop + mobile accordion |
| `product-marketing-shell.config.ts` | `productMarketingNavGroups` (Products / Solutions / Resources) |

## Reference files (aligned)

| File | Role |
| ---- | ---- |
| `Open_Design/.../daymark-visual-design.html` | Living design + Firefox mirror |
| `Open_Design/.../daymark-site-element-map.html` | Diagram — hero + ownership handoff notes |
| This packet (`index.html`, `styles.css`, `script.js`, `assets/geist-latin.woff2`) | Staged intake |

## Milestones

| Milestone | Date |
| --------- | ---- |
| Template belt: six cards + seamless three-set carousel | 2026-06-18 |
| Hero ultrawide scene (1900/2400 breakpoints, side-c/d) | 2026-06-18 |
| Hero side-d ultrawide reposition (8vw / 360px / 12deg) | 2026-06-19 |
| Ownership handoff + preview note styling | 2026-06-19 |
| Geist `@font-face` + handoff font asset (O.D. ↔ localhost parity) | 2026-06-19 |
| Ownership headline two-line break (`Your website` / `files stay yours.`) | 2026-06-19 |
| Marketing nav mega-menu v1 (Products / Solutions / Resources) | 2026-06-20 |

## Verification

- [x] `daymark-visual-design.html` — hero + belt match design intent
- [x] Packet split from living HTML
- [x] `daymark-site-element-map.html` — header nav diagram updated (mega-menu v1)
- [x] `localhost:3001` — hero, belt, ownership handoff, preview note, **nav mega-menu** ported
- [x] Handoff + living HTML load Geist via `assets/geist-latin.woff2` (hard-refresh after sync)
