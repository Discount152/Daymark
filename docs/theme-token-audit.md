# Theme Token Audit

Current AtlasFront **theme/token surface** for visual preset and client branding work.

Related: [`visual-preset-strategy.md`](visual-preset-strategy.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`token-change-safety-gate.md`](token-change-safety-gate.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`customization-map.md`](customization-map.md), [`core-api-stability-review.md`](core-api-stability-review.md), [`public-usage-matrix.md`](public-usage-matrix.md).

Sprint 033 — audit snapshot; **no styling changes**.

---

## Purpose

Records **what exists today** so manual visual adoption and future preset files build on facts, not assumptions.

---

## Current Token Sources

| Source | Path | Role |
| ------ | ---- | ---- |
| **Global CSS variables** | `src/styles/globals.css` | Authoritative semantic color tokens; Tailwind `@theme inline` mapping |
| **Theme config** | `src/config/theme.config.ts` | Documentation/preview hints; `defaultMode: "system"` note |
| **Visual preset metadata** | `src/config/visual-presets.config.ts` | Concept preset names/labels; **status: "concept"** |
| **Root layout / fonts** | `src/app/layout.tsx` | Imports `globals.css`; sets Geist `--font-geist-sans`, `--font-geist-mono` |
| **Site config** | `src/config/site.config.ts` | Identity/URL — not theme colors |

Imported once in `layout.tsx`:

```tsx
import "@/styles/globals.css";
```

---

## Current Token Categories

### Color — surface

Defined in `:root` in `globals.css`:

- `--background`, `--foreground`
- `--surface`, `--surface-muted`, `--surface-elevated`
- `--border`, `--border-muted`, `--border-strong`
- `--muted`, `--muted-foreground`

Mapped to Tailwind via `@theme inline` as `--color-background`, `--color-surface`, etc.

### Color — brand

- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--accent`, `--accent-foreground`
- `--ring`

### Color — feedback

- `--destructive`, `--destructive-foreground`
- `--success`, `--success-foreground`
- `--warning`, `--warning-foreground`
- `--info`, `--info-foreground`

### Dark mode

- `@media (prefers-color-scheme: dark)` block overrides `:root` variables
- **No interactive theme toggle** — `theme.config.ts` documents this

### Font

- `--font-geist-sans`, `--font-geist-mono` from `next/font` in `layout.tsx`
- Exposed in `@theme inline` as `--font-sans`, `--font-mono`

### Radius / shadow

**Not tokenized globally.** Fixed in components:

| Component / area | Classes |
| ---------------- | ------- |
| `Button` | `rounded-md`, `shadow-sm` (primary) |
| `Card` | `rounded-xl`, `border-border`, `bg-surface`, `shadow-sm` |
| `MarketingCtaSection` | `rounded-2xl` |
| Focus | `outline` uses `var(--ring)` in `@layer base` |

---

## Component Token Usage Notes

Components consume **semantic Tailwind utilities** — not raw hex.

### UI primitives (`src/components/ui/`)

| Component | Token usage |
| --------- | ------------- |
| **Button** | `bg-primary`, `text-primary-foreground`, `border-border`, `bg-surface-muted`, `ring-ring` |
| **Card** | `bg-surface`, `border-border` |
| **Badge** | Semantic foreground/background patterns |
| **Form controls** | `border-border`, `text-foreground`, `ring-ring` |

### Layout (`src/components/layout/`)

| Component | Token usage |
| --------- | ------------- |
| **Section** | `bg-background`, `bg-surface-muted/40`, `bg-surface`, `border-border` |
| **SiteHeader** | `bg-surface/80`, `border-border`, `text-foreground`, `text-muted-foreground`, hover `bg-surface-muted` |
| **SiteFooter** | Similar surface/border/muted patterns |
| **Container** | Width only — no color tokens |

### Sections (`src/components/sections/`)

| Component | Token usage |
| --------- | ------------- |
| **HeroSection** | `Section` tones (`elevated`, `default`); `text-primary` eyebrow; `text-muted-foreground` body |
| **PrinciplesSection** | `Card` grid |
| **MarketingCtaSection** | `border-border`, `bg-surface-muted/40`, `Button` variants |
| **PageHeroSection** | `Badge`, heading/body text tokens |

### Recipe (`src/components/recipes/homepage/service-business-homepage.tsx`)

Composes sections above — **no recipe-specific color tokens**; inherits global semantics.

---

## Token Gaps / Future Candidates

Supported by inspection:

| Gap | Implication |
| --- | ----------- |
| **No static preset token files** | Manual `:root` edits per fork |
| **No config-selected preset loader** | `visual-presets.config.ts` is metadata only |
| **No centralized radius/shadow tokens** | Presets today = mostly color/surface |
| **Single font stack (Geist)** | Client font swap = layout-level change |
| **No typography preset scale** | Heading/body sizes are Tailwind per component |
| **No automated contrast checks** | Manual preview checklist only |
| **System dark only** | No user-controlled light/dark toggle |

Desired changes outside these gaps → document as **token-contract extension** before implementing preset files.

---

## Current Risk Assessment

| Assessment | Detail |
| ---------- | ------ |
| **Manual customization** | **Adequate** — semantic tokens cover most client branding via `globals.css` |
| **Visual preset switching** | **Not implemented** — by design |
| **Preset metadata** | **Concept-only** — safe reference, no runtime coupling |
| **Premature static files** | **Risk** if added before 2+ forks repeat same token bundle |
| **Core leakage** | **Low** if clients edit tokens, not components |
| **Contrast risk** | **Medium** — manual edits can break muted text or buttons without review |

---

## Recommendations

1. **Keep using semantic tokens** — edit variables, not component class strings in Core.
2. **Follow** [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) for client forks.
3. **Run** [`token-change-safety-gate.md`](token-change-safety-gate.md) before/after token edits.
4. **Run** [`visual-qa-checklist.md`](visual-qa-checklist.md) for contrast and component review.
5. **Avoid hardcoding client colors** in `src/components/`.
6. **Defer static preset token files (Stage C2)** until repeated client need is documented and static preset readiness criteria pass.
7. **Run contrast checks** in local preview before any Stage C2 implementation.
8. **Update this audit** when `globals.css` token set changes materially.

---

*Theme token audit version: Sprint 034.*
