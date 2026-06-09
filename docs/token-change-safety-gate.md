# Token Change Safety Gate

What to verify **before and after** changing visual tokens in an AtlasFront client fork—or before future preset work.

Related: [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`theme-token-audit.md`](theme-token-audit.md), [`visual-preset-strategy.md`](visual-preset-strategy.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`implementation-rules.md`](implementation-rules.md).

Sprint 034 — **safety gate only**; not static preset files or runtime switching.

---

## Purpose

Defines the **minimum safety process** for token edits so visual changes do not silently break readability, components, or client trust.

Required before AtlasFront considers **Stage C2 static visual preset token files** ([`visual-preset-strategy.md`](visual-preset-strategy.md)).

---

## Token Change Types

| Type | Description | Where it lives |
| ---- | ----------- | -------------- |
| **Client-specific token change** | One-off brand colors for one client | Client fork `globals.css` |
| **Reusable token improvement** | Semantic token gap/fix for all forks | AtlasFront main via governed sprint |
| **Future preset candidate** | Repeated token bundle worth naming | Document in report; backlog Stage C2 |

---

## Before Changing Tokens

| # | Check |
| - | ----- |
| 1 | Working in **client fork** OR explicitly scoped **AtlasFront framework sprint** |
| 2 | Branch and working tree state known |
| 3 | **`pnpm lint`**, **`pnpm typecheck`**, **`pnpm build`** pass on baseline |
| 4 | Visual goal documented (concept preset label or client brief) |
| 5 | Affected tokens identified — see [`theme-token-audit.md`](theme-token-audit.md) |
| 6 | Routes to review listed (see Route review set below) |
| 7 | Fallback plan known (revert `globals.css` or restore from git) |
| 8 | [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) read if client branding sprint |

---

## Current Token Areas

Confirmed paths (Sprint 034):

| Path | Role |
| ---- | ---- |
| **`src/styles/globals.css`** | **Primary** — `:root` semantic CSS variables; dark overrides; `@theme inline` |
| **`src/config/theme.config.ts`** | Notes, preview hex hints — **does not apply colors at runtime** |
| **`src/config/visual-presets.config.ts`** | Concept preset metadata only |
| **`src/app/layout.tsx`** | Font variables (Geist); imports `globals.css` |
| **`public/`** | Logos, favicon, OG — separate from CSS tokens but part of visual pass |

**Do not** edit `src/components/ui/` for client brand colors.

---

## Safe Token Change Rules

1. **Prefer semantic tokens** — edit `--primary`, `--background`, etc., not component files.
2. **Avoid hardcoding client colors in Core** — no hex in shared components.
3. **Change variables before component classes** — if contrast fails, adjust tokens first.
4. **Preserve readable pairs** — `--foreground` on `--background`; `--primary-foreground` on `--primary`.
5. **Check muted text** — `--muted-foreground` on `--background` and `--surface`.
6. **Check focus states** — `--ring` visible on interactive elements.
7. **Keep assets separate** — logo/favicon changes do not replace token review.
8. **No dependencies** for simple token edits — no color tooling packages required for this gate.
9. **Document changes** — use report template below.

---

## After Changing Tokens

### Build verification

```bash
pnpm lint
pnpm typecheck
pnpm build
```

### Preview and visual QA

1. Start dev server — [`local-preview-checklist.md`](local-preview-checklist.md) port guidance.
2. Review **Route review set** (below).
3. Run **[`visual-qa-checklist.md`](visual-qa-checklist.md)**.
4. Save **Token Change Safety Report** (template below).

---

## Route Review Set

Review after token changes (adjust for client scope):

| Route | Why |
| ----- | --- |
| `/` | Homepage / first impression |
| `/about` | Body copy, cards |
| `/services` | Card grid, links |
| `/services/[known-slug]` | Detail typography |
| `/gallery` | Cards, placeholders |
| `/faq` | Details/summary text |
| `/contact` | Form, labels, buttons |
| `/testimonials` | Quotes, disclaimer |
| `/team` | Cards, text |
| `/privacy`, `/terms` | Long-form readability |
| `/recipes/service-business` | **AtlasFront main only** — recipe preview bands |

Client forks without certain routes: skip absent pages.

---

## Decision: Client Fork Or AtlasFront Backlog?

| Signal | Classification |
| ------ | -------------- |
| Colors specific to one client brand | **Client fork only** |
| Same token bundle needed on 2+ forks | **Future preset candidate** → backlog Stage C2 |
| Missing semantic token for all sites | **AtlasFront improvement** → governed sprint |
| Component needs hardcoded color to look correct | **Design-system gap** — investigate token contract, do not hack in client fork |

Port reusable improvements to AtlasFront main via [`module-governance.md`](module-governance.md) and [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

---

## Static Preset Readiness Criteria

Before creating **static visual preset token files** (Stage C2), require evidence:

| Criterion | Evidence |
| --------- | -------- |
| **Repeated manual pattern** | 2+ client forks or documented repeats |
| **Token categories documented** | [`theme-token-audit.md`](theme-token-audit.md) current |
| **Contrast checklist passed** | [`visual-qa-checklist.md`](visual-qa-checklist.md) on representative fork |
| **Components reviewed** | Button, Card, header, footer, forms, sections |
| **No major component hacks** | No client-only hex in Core |
| **Docs updated** | Preset file documented in usage matrix |
| **No dependency creep** | No new color packages for presets |

Until criteria met, **manual token editing + this gate** remains the supported path.

---

## Report Template

```markdown
# Token Change Safety Report

## Change Type

(Client-specific / Reusable improvement / Future preset candidate)

## Visual Goal

## Files Changed

## Tokens Changed

(list --primary, --background, etc.)

## Routes Reviewed

## QA Result

(Pass / Pass with notes / Fail — link Visual QA Report)

## Contrast Notes

## Client-Specific Or Reusable?

## Backlog Candidates

(static preset file, new semantic token, etc.)
```

---

*Token change safety gate version: Sprint 034.*
