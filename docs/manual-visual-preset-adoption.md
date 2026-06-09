# Manual Visual Preset Adoption

How to **manually apply a visual direction** to an AtlasFront **client fork** using existing semantic tokens.

Related: [`visual-preset-strategy.md`](visual-preset-strategy.md), [`theme-token-audit.md`](theme-token-audit.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`token-change-safety-gate.md`](token-change-safety-gate.md), [`customization-map.md`](customization-map.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`starter-freeze-policy.md`](starter-freeze-policy.md).

Sprint 033 — **Stage C1 manual workflow**; Sprint 034 adds **visual QA + token safety gate**; **not** runtime preset switching.

---

## Purpose

This document describes the **safe manual path** for giving a client site a distinct aesthetic without a theme engine.

It makes clear:

- **For client forks** — not for redesigning AtlasFront main unless framework-relevant.
- **Not runtime preset switching** — no `visualPreset` config that applies styles.
- **Not config-selected visual presets** — no loader, no registry side effects.
- **Not a theme engine** — edit tokens intentionally; record decisions.
- **Stage C1** — see [`visual-preset-strategy.md`](visual-preset-strategy.md) implementation stages.

Concept preset names live in `src/config/visual-presets.config.ts` as **metadata only** — use them as **labels** for team communication, not as switchable themes.

---

## When To Use This

Use when a client fork needs a distinct aesthetic direction, such as:

| Concept preset | Typical use |
| -------------- | ----------- |
| `cleanProfessional` | Consultants, agencies, professional services |
| `boldDark` | Premium creative, performance, studio-adjacent brands |
| `warmLocal` | Approachable local businesses, trades, community services |
| `editorialPremium` | Portfolio, luxury, design-forward |
| `minimalLuxury` | Sparse premium service sites |
| `studioCreative` | Artists, salons, studios, makers |

Also use when:

- Default AtlasFront tokens feel too “starter/reference” for the client brand.
- You need a documented visual pass before local preview or launch.

---

## Before You Start

| # | Check |
| - | ----- |
| 1 | You are in a **client fork**, not AtlasFront main (unless framework token work is explicitly scoped) |
| 2 | Working tree is **clean** or changes are intentional |
| 3 | Baseline **`pnpm lint`**, **`pnpm typecheck`**, **`pnpm build`** pass |
| 4 | Client brand direction is **known** (even if assets are deferred) |
| 5 | Logo / favicon / OG assets are **available or explicitly deferred** |
| 6 | A **concept visual direction** is selected (name from [`visual-preset-strategy.md`](visual-preset-strategy.md) or client brief) |
| 7 | You will run **[`token-change-safety-gate.md`](token-change-safety-gate.md)** before/after token edits |
| 8 | You will run **[`visual-qa-checklist.md`](visual-qa-checklist.md)** after token/visual changes |
| 9 | [`client-intake-packet.md`](client-intake-packet.md) reviewed if first fork |

---

## Current Manual Styling Targets

Based on inspected repo (Sprint 033):

| File / area | Responsibility |
| ----------- | -------------- |
| **`src/styles/globals.css`** | **Primary** — semantic CSS variables on `:root`; `@theme inline` bridge to Tailwind v4; system dark overrides via `prefers-color-scheme` |
| **`src/config/theme.config.ts`** | Theme **notes**, brand name placeholder, preview hex hints — **does not drive runtime colors** today |
| **`src/config/site.config.ts`** | Site identity, business info, public URL — **not color tokens** |
| **`src/config/visual-presets.config.ts`** | Concept preset **names/metadata only** — no styling |
| **`src/app/layout.tsx`** | Geist font variables (`--font-geist-sans`, `--font-geist-mono`) — font strategy lives here |
| **`public/`** | Logos, favicon, OG images — brand marks, not CSS tokens |

**Do not** hardcode client hex in `src/components/ui/` or shared sections — adjust **`globals.css`** variables instead.

---

## Safe Token Categories

Adjust these **`:root` variables** in `globals.css` (and dark block if needed):

### Surface / text

| Variable | Role |
| -------- | ---- |
| `--background`, `--foreground` | Page canvas and primary text |
| `--surface`, `--surface-muted`, `--surface-elevated` | Cards, header, section bands |
| `--muted`, `--muted-foreground` | Secondary text, nav idle state |
| `--border`, `--border-muted`, `--border-strong` | Dividers, outlines |

### Brand

| Variable | Role |
| -------- | ---- |
| `--primary`, `--primary-foreground` | Primary buttons, key links |
| `--secondary`, `--secondary-foreground` | Secondary buttons |
| `--accent`, `--accent-foreground` | Badges, highlights |
| `--ring` | Focus rings |

### Feedback (when used)

| Variable | Role |
| -------- | ---- |
| `--destructive`, `--success`, `--warning`, `--info` (+ foreground pairs) | Status / form feedback |

### Not centralized as tokens today

| Area | Current state |
| ---- | ------------- |
| **Radius** | Component classes: `rounded-md`, `rounded-xl`, `rounded-2xl` |
| **Shadow** | Component classes: `shadow-sm` on buttons/cards |
| **Typography scale** | Tailwind utilities on components; Geist via layout |

If a visual direction **requires** centralized radius/shadow/typography tokens, document as a **future token-contract candidate** — do not hack per-component unless client-specific and isolated.

---

## Manual Adoption Steps

1. **Pick visual direction** — e.g. `warmLocal`; record in client repo notes.
2. **Record client brand notes** — primary/secondary colors, mood, contrast requirements, asset status.
3. **Inspect current tokens** — read [`theme-token-audit.md`](theme-token-audit.md) and `globals.css`.
4. **Adjust semantic tokens** — edit `:root` (and dark overrides if needed) in **`src/styles/globals.css`**.
5. **Adjust theme config only if appropriate** — update `theme.config.ts` **notes/preview hints**; do not expect it to apply colors automatically.
6. **Add/replace assets** in **`public/`** — logo, favicon, OG (see [`assets-and-media.md`](assets-and-media.md)).
7. **Run** `pnpm lint`, `pnpm typecheck`, `pnpm build` — see [`token-change-safety-gate.md`](token-change-safety-gate.md).
8. **Run local preview** — [`local-preview-checklist.md`](local-preview-checklist.md).
9. **Run visual QA** — [`visual-qa-checklist.md`](visual-qa-checklist.md) (routes, contrast, components, assets, contact).
10. **Check key routes** — route review set in [`token-change-safety-gate.md`](token-change-safety-gate.md).
11. **Check contrast/readability** — section below + visual QA checklist; fix before handoff.
12. **Record changed files** — use report templates in this doc and token safety gate.
13. **Classify framework candidates** — repeated token bundles → backlog **static preset files** (Stage C2); one-off → client fork only.

---

## Visual Direction Notes

Guidance only — **not implemented presets**.

| Preset concept | Manual direction | Watch out for |
| -------------- | ---------------- | ------------- |
| **cleanProfessional** | Moderate primary saturation; neutral surfaces; clear `--foreground` on `--background` | Muted text too light on cards |
| **boldDark** | Darker `--background`/`--surface`; vivid `--primary` or `--accent`; strong borders | Button text contrast; nav hover states |
| **warmLocal** | Slightly warm neutrals on `--background`/`--surface-muted`; approachable primary (not neon) | Footer/nav `--muted-foreground` readability |
| **editorialPremium** | Restrained palette; low accent usage; strong `--foreground` hierarchy | Over-using `--accent` on badges |
| **minimalLuxury** | High `--background` lightness; fewer border contrasts; subtle `--primary` | Cards blending into page (`--surface` vs `--background`) |
| **studioCreative** | Expressive `--accent`; can pair with bolder section tones | Accessibility on accent buttons; gallery placeholders |

Map chosen direction to **token edits**, not component forks.

---

## Contrast / Readability Checks

Manual checks after token changes — **not formal WCAG certification** unless you run dedicated tooling.

| Check | What to verify |
| ----- | -------------- |
| Body text | `--foreground` on `--background` readable at default size |
| Muted text | `--muted-foreground` on `--background` and on `--surface` |
| Buttons | `--primary-foreground` on `--primary`; outline buttons on surfaces |
| Cards | Text on `bg-surface` / `Card` component |
| Focus | Focus ring visible (`--ring`) on links and buttons |
| Mobile | Narrow viewport; nav wrap; tap targets |
| Links | Visible in body copy and nav hover states |
| Footer / nav | `SiteHeader` / `SiteFooter` legibility |

Use [`visual-qa-checklist.md`](visual-qa-checklist.md) for the full contrast/component pass and [`local-preview-checklist.md`](local-preview-checklist.md) for local draft readiness. If contrast fails, adjust tokens — do not patch with one-off inline colors in routes.

---

## Boundary Rules

| Rule | Detail |
| ---- | ------ |
| Client colors belong in **client fork** | `globals.css`, assets, content |
| Reusable token improvements | May become AtlasFront backlog — port via governed sprint |
| **No client hex in Core** | `src/components/ui/`, shared layout/sections |
| **No dependencies** for simple token edits | No CSS-in-JS theme libraries |
| **Do not hide framework work** | Token contract gaps → document in client report + backlog |
| **AtlasFront main** | Do not apply client branding upstream; strategy docs OK |

---

## Report Template

Save in **client copy** when useful:

```markdown
# Manual Visual Preset Adoption Report

## Client / Site

## Selected Visual Direction

(e.g. warmLocal — concept label only)

## Files Changed

- src/styles/globals.css
- public/…

## Token Changes

(Summary of --primary, --background, etc.)

## Assets Changed

## Routes Previewed

## Contrast / Readability Notes

## Framework Candidate Findings

(Any token that should become a shared preset bundle?)

## Outcome

Ready for local review / Ready with limitations / Needs revision
```

---

## Relationship To Future Presets

Repeated manual patterns may justify ( **not automatic** ):

| Stage | Capability |
| ----- | ---------- |
| **C2** | Static visual preset token files |
| **C3** | Config-selected visual preset |
| **C4** | Generator / CLI integration |

Until then, **manual token editing + [`token-change-safety-gate.md`](token-change-safety-gate.md) + [`visual-qa-checklist.md`](visual-qa-checklist.md)** is the supported path. See [`visual-preset-strategy.md`](visual-preset-strategy.md).

---

*Manual visual preset adoption version: Sprint 034 (C1 workflow; safety gate cross-links).*
