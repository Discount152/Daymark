# Ownership handoff + preview note port

## Problem

Open Design edits refined the `#hosting-handoff` ownership block and `#preview-note` band. Localhost diverged after porting because shared React abstractions fought the HTML mirror.

## Root cause (ownership)

`HostingHandoffSection` reused `ProductMarketingSectionHead`, which applies **light-surface Tailwind utilities** — fixed by ownership-native markup.

**Typography gap (2026-06):** Tailwind preflight sets `h1`–`h6 { font-weight: inherit }`, so bare `h2` on localhost rendered at **400**. The HTML mirror has no preflight — display `h2` uses browser bold (**700**) and `--font-display`. Ports must set `font-family` and `font-weight` explicitly on on-dark scoped classes; color-only overrides are not enough.

**Font delivery gap (2026-06-19):** Living HTML named `"Geist"` without `@font-face` — O.D. preview used Segoe UI on Windows while localhost used `next/font` Geist. Fixed by embedding `assets/geist-latin.woff2` in living HTML + handoff packet. See [`geist-embed-open-design.md`](./geist-embed-open-design.md).

| Element | HTML mirror | Broken localhost |
| ------- | ----------- | ---------------- |
| Headline | `#ffffff`, `--font-display`, **700** | `font-weight: 400` (Tailwind preflight inherit) |
| Description | `rgba(255,255,255,0.72)` @ 17px | `text-muted-foreground` @ 18px (dark gray on dark card) |
| Spacing | flat column; 12px under h2 | `space-y-4` added 16px gap between title block and copy |
| Mobile | both columns centered @ ≤980px | only copy column centered |

CSS-only overrides were not enough — the port needed **HTML-shaped markup** for this on-dark block.

## Fix

- `HostingHandoffSection`: ownership-native markup (`.af-marketing-ownership-copy`, `-title`, `-description`) instead of `ProductMarketingSectionHead`.
- `product-marketing-visual-system.css`: mirror `.ownership` / `.section-copy` / `.code-file` values literally; explicit `--font-display` + `font-weight: 700` on title; `text-wrap: wrap`; center both columns @ ≤980px.
- `HostingHandoffSection`: `titleLines={["Your website", "files stay yours."]}` + `.af-marketing-ownership-title-line` block spans mirror HTML.
- `globals.css`: `--font-display` / `--font-body` tokens on `daymarkProductMarketing` preset.
- `page.tsx`: preview note as `<aside>`.

## Verify

- Handoff `index.html` shows `h2` at 70px with `<br />` break and `?v=2026-06-19-ownership-lines`; `assets/geist-latin.woff2` loads in packet preview.
- `localhost:3001/#hosting-handoff` — headline on two lines: “Your website” / “files stay yours.”
- `localhost:3001/#hosting-handoff` — headline `#ffffff`, description `rgba(255,255,255,0.72)` @ 17px, code cards 72px min-height / 20px radius.
- Preview note band centered between audience examples and closing CTA.

## Pattern for future ports

When Open Design uses a **dark or special-surface block**, do not route through shared section-head components built for light backgrounds. Port structure + scoped CSS together. Full rule: [`../../design-handoffs/open-design/SURFACE-PORT-RULES.md`](../../design-handoffs/open-design/SURFACE-PORT-RULES.md).
