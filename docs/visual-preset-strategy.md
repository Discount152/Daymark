# Visual Preset Strategy

How AtlasFront should approach reusable **visual aesthetic directions** built on semantic design tokens.

Related: [`recipe-variant-strategy.md`](recipe-variant-strategy.md), [`client-homepage-recipes.md`](client-homepage-recipes.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`token-change-safety-gate.md`](token-change-safety-gate.md), [`theme-token-audit.md`](theme-token-audit.md), [`customization-map.md`](customization-map.md), [`core-api-stability-review.md`](core-api-stability-review.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`starter-freeze-policy.md`](starter-freeze-policy.md).

Sprint 032 — **strategy and contract only**; **no runtime visual-preset switching**.

---

## Purpose

This document defines how AtlasFront should support named visual directions so client sites can feel **distinct** without rewriting Core components or homepage recipes.

It makes clear:

- **Visual presets are future-oriented** — documented now, not switchable at runtime yet.
- **Presets build on semantic tokens** — not raw hex in components.
- **Presets are separate from recipes and content** — structure vs aesthetics.
- **Manual token editing is the current adoption path** — client forks edit `globals.css` today.

---

## Definition

**Visual preset** = a named aesthetic direction that maps brand feel to **semantic design tokens** (CSS variables consumed by Tailwind utility classes).

Preset IDs (conceptual — **not implemented** as switchable themes):

| ID | Short intent |
| -- | ------------ |
| `cleanProfessional` | Clear, polished, neutral |
| `boldDark` | High contrast, confident, premium/creative |
| `warmLocal` | Approachable, community, local trust |
| `editorialPremium` | Typographic, restrained luxury |
| `minimalLuxury` | Sparse, muted, premium service |
| `studioCreative` | Expressive accents, gallery-forward |

Metadata registry (concept only): `src/config/visual-presets.config.ts` — **no styling side effects**.

---

## Current State

Based on inspected repo (Sprint 032):

| Area | Location | Role |
| ---- | -------- | ---- |
| **Global semantic tokens** | `src/styles/globals.css` | `:root` CSS variables; `@theme inline` bridge to Tailwind v4 |
| **Theme notes** | `src/config/theme.config.ts` | Brand name, preview hex hints, notes — **no preset selection** |
| **Fonts** | `src/app/layout.tsx` | Geist Sans / Geist Mono via `--font-geist-sans`, `--font-geist-mono` |
| **Component consumption** | `src/components/ui/`, `layout/`, `sections/` | Tailwind classes: `bg-primary`, `text-foreground`, `border-border`, `bg-surface-muted`, etc. |
| **Client branding seam** | `globals.css` `:root` overrides in client fork | Expected manual path per [`customization-map.md`](customization-map.md) |

### Current token variables (`globals.css`)

**Surface:** `--background`, `--foreground`, `--surface`, `--surface-muted`, `--surface-elevated`, `--border`, `--border-muted`, `--border-strong`, `--muted`, `--muted-foreground`

**Brand:** `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--accent`, `--accent-foreground`, `--ring`

**Feedback:** `--destructive`, `--success`, `--warning`, `--info` (+ foreground pairs)

**Dark mode:** `@media (prefers-color-scheme: dark)` overrides `:root` — **system preference only**; no interactive theme toggle ([`theme.config.ts`](../../src/config/theme.config.ts) notes this).

### Current limitations

| Limitation | Detail |
| ---------- | ------ |
| **Visual preset switching** | **Not implemented** |
| **Config-selected preset** | **Not implemented** |
| **Named preset token files** | **Not implemented** |
| **Radius/shadow tokens** | Mostly component-level classes (`rounded-md`, `rounded-2xl`, `shadow-sm`) — not centralized preset variables yet |
| **Typography presets** | Single font stack (Geist); no preset-specific heading/body scale tokens |
| **Runtime theme switcher** | Out of scope |

---

## Token Contract (future presets)

Future visual presets should adjust **semantic tokens only** — components keep using the same Tailwind class names.

### Surface tokens

| Token | Used for |
| ----- | -------- |
| `--background` | Page canvas |
| `--foreground` | Primary text |
| `--surface` / `--surface-muted` / `--surface-elevated` | Cards, sections, bands |
| `--border` / `--border-muted` / `--border-strong` | Dividers, outlines |
| `--muted` / `--muted-foreground` | Secondary text, placeholders |

### Brand tokens

| Token | Used for |
| ----- | -------- |
| `--primary` / `--primary-foreground` | Primary actions, links emphasis |
| `--secondary` / `--secondary-foreground` | Secondary actions |
| `--accent` / `--accent-foreground` | Highlights, badges, creative emphasis |
| `--ring` | Focus rings |

### Feedback tokens

| Token | Used for |
| ----- | -------- |
| `--destructive` | Errors, destructive actions |
| `--success`, `--warning`, `--info` | Status messaging when used |

### Shape / depth (future extension)

Not centralized today. Future presets may introduce:

- `--radius-sm` / `--radius-md` / `--radius-lg` (if adopted repo-wide)
- Shadow intensity tokens (if adopted repo-wide)

Until then, presets work primarily through **color/surface** tokens.

### Typography direction (future extension)

Today: Geist via layout. Future presets may document:

- Font family strategy (keep Geist vs client font swap at layout level)
- Heading/body weight and tracking conventions (mostly component/Tailwind today)

---

## Preset Concepts

| Preset | Intended feel | Best for | Notes |
| ------ | ------------- | -------- | ----- |
| **cleanProfessional** | Clear, neutral, trustworthy | Consultants, agencies, professional services | Default-adjacent; moderate primary saturation |
| **boldDark** | Strong contrast, confident | Premium creative, performance, tattoo/studio-adjacent brands | May lean on dark surfaces + vivid accent |
| **warmLocal** | Approachable, community | Local shops, trades, family services | Warmer neutrals, softer primary |
| **editorialPremium** | Typographic, restrained | Portfolio, luxury, design-forward | Muted palette, accent sparingly |
| **minimalLuxury** | Sparse, premium | High-end service with few sections | Light surfaces, tight color count |
| **studioCreative** | Expressive, gallery-forward | Artists, salons, studios, makers | Accent-forward; pairs with `studioPortfolio` recipe |

**Not implemented** — concept table only.

---

## Manual Adoption Model (current)

Client forks adopt a desired aesthetic **today** by:

1. Edit **`src/styles/globals.css`** — adjust `:root` semantic variables (and dark overrides if needed).
2. Optionally note direction in client repo docs — map edits to a preset **name** for team clarity.
3. Run [`token-change-safety-gate.md`](token-change-safety-gate.md) before/after edits.
4. Run [`visual-qa-checklist.md`](visual-qa-checklist.md) for contrast/readability and component review.
5. **Do not** hardcode client hex in Core components — tokens only.

**Manual adoption today:** [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md). **Safety gates:** [`token-change-safety-gate.md`](token-change-safety-gate.md), [`visual-qa-checklist.md`](visual-qa-checklist.md). **Token reference:** [`theme-token-audit.md`](theme-token-audit.md).

If a client needs a distinct aesthetic, classify work as:

- **Simple token customization** — edit `globals.css` in client copy, or
- **Future visual preset candidate** — repeated forks want the same token bundle → backlog static preset file (Stage C2).

---

## Future Config Shape (concept only)

**Not implemented.**

```typescript
export const clientVisualConfig = {
  visualPreset: "cleanProfessional",
} as const;
```

Or nested under site config:

```typescript
export const clientSiteConfig = {
  visual: {
    preset: "warmLocal",
  },
} as const;
```

Would live in `src/config/` **only after** static preset token files exist and are validated (Stage C3).

---

## Relationship To Recipes And Feature Slots

Three independent layers ([`recipe-variant-strategy.md`](recipe-variant-strategy.md)):

| Layer | Controls | Example |
| ----- | -------- | ------- |
| **Recipe** | Page structure / section order | `serviceBusiness`, `studioPortfolio` |
| **Feature slots** | Optional sections within recipe | Omit `testimonialsPreview` via content |
| **Visual preset** | Aesthetic / token direction | `serviceBusiness` + `warmLocal` |

Combinations (conceptual):

- `serviceBusiness` + `cleanProfessional`
- `serviceBusiness` + `warmLocal`
- `studioPortfolio` + `boldDark`
- `studioPortfolio` + `editorialPremium`

Recipes and presets compose — neither replaces the other.

---

## Implementation Stages

| Stage | Name | Status |
| ----- | ---- | ------ |
| **C0** | Strategy + token contract | **Sprint 032** — this doc |
| **C1** | Manual preset adoption + visual QA / token safety gate | **Sprint 033–034** — [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`theme-token-audit.md`](theme-token-audit.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`token-change-safety-gate.md`](token-change-safety-gate.md) |
| **C2** | Static preset token files | **Future** — requires static preset readiness criteria in [`token-change-safety-gate.md`](token-change-safety-gate.md) |
| **C3** | Config-selected preset | **Future** — `visual.preset` applies one bundle at build/layout |
| **C4** | Generator / CLI integration | **Deferred** |

**No runtime switcher** in C0–C3 initial implementations.

---

## Rules For Future Implementation

When implementing C1–C3:

1. **Semantic tokens only** — presets change CSS variables, not component source.
2. **No client colors in Core** — [`implementation-rules.md`](implementation-rules.md).
3. **Keep presets separate from recipes** — no preset logic inside recipe components.
4. **Keep presets separate from content** — copy stays in `src/content/`.
5. **Avoid new dependencies** unless sprint checklist justifies (no CSS-in-JS theme libraries by default).
6. **Update** [`public-usage-matrix.md`](public-usage-matrix.md) and [`local-preview-checklist.md`](local-preview-checklist.md).
7. **Test contrast/readability** — buttons, cards, body text, focus rings.
8. **Do not redesign upstream starter** for preset demo unless scoped and starter-freeze allows.

---

## What Not To Do Yet

- Runtime visual-preset switcher
- Theme marketplace or CMS theme editor
- Config-selected preset application
- Generated CSS pipeline / new dependencies
- Package extraction for themes
- Starter visual redesign to showcase presets
- Dark/light UI toggle (separate product decision)

---

## Recommended Next Candidate (not automatic)

**Static visual preset token files** (Stage C2) — after manual adoption patterns repeat across client forks.

**Alternate:** Contrast/accessibility tooling pass before C2 ships.

Select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

**Completed C1:** [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) + [`theme-token-audit.md`](theme-token-audit.md) (Sprint 033) + [`visual-qa-checklist.md`](visual-qa-checklist.md) + [`token-change-safety-gate.md`](token-change-safety-gate.md) (Sprint 034).

---

## Review Triggers

Revisit before:

- Adding static preset token files
- Implementing config-selected visual presets
- Adding another homepage recipe with strong aesthetic needs
- Package extraction or generator/CLI planning
- Introducing interactive theme toggle

---

*Visual preset strategy version: Sprint 034.*
