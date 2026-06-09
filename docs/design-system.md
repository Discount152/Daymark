# Design system

## Direction

Premium, calm, and modern: generous spacing, clear hierarchy, restrained color, and system-native typography (Geist via `next/font`).

## Semantic tokens

Reusable UI references **semantic Tailwind classes** backed by CSS variables, for example:

- `bg-background` / `text-foreground`
- `bg-surface`, `bg-surface-muted`, `bg-surface-elevated` + `border-border`
- `text-muted-foreground` for secondary copy
- `text-primary` on accents, `bg-primary` + `text-primary-foreground` for solid actions
- `bg-secondary` / `text-secondary-foreground`, `bg-accent` / `text-accent-foreground` when needed
- Status tokens: `bg-success`, `bg-destructive`, `bg-warning`, `bg-info` (use sparingly)

Avoid hardcoded marketing palette classes inside shared primitives (for example, `bg-zinc-950`, `text-white`, or `bg-blue-600`) so themes and client brands stay swappable.

**Sprint 005 audit:** reusable components under `src/components/` use semantic tokens only. Intentional exceptions are limited to **demo/placeholder** styling on legal disclaimer cards (`border-dashed bg-surface-muted/30`)—still token-based, not raw hex or Tailwind palette names.

Raw layout utilities (`grid`, `gap-6`, responsive columns) are encouraged.

## Layout primitives (Sprint 005)

| Primitive | Path | Purpose |
| --------- | ---- | ------- |
| **`Container`** | `src/components/layout/container.tsx` | Centered max width + horizontal padding (`size="default"` → `max-w-5xl`, `size="narrow"` → `max-w-3xl`) |
| **`Section`** | `src/components/layout/section.tsx` | Full-width vertical bands with `spacing` (`md` / `lg`) and `tone` (`default` / `muted` / `elevated`) |

**Typical marketing page:**

```tsx
<Container className="space-y-12 py-12 sm:py-16">
  <PageHeroSection ... />
  {/* page body */}
  <MarketingCtaSection ... />
</Container>
```

**Homepage bands** compose `Section` + inner `Container` (see `HeroSection`, `PrinciplesSection`, etc.).

## Section patterns

| Component | Use when |
| --------- | -------- |
| **`PageHeroSection`** | Standard inner-page header (eyebrow badge + title + intro) |
| **`MarketingCtaSection`** | Reusable CTA block at page bottom (`layout="row"` default; `stack` for narrow flows) |
| **`HeroSection`** | Homepage hero only (full-width band, not for inner routes) |
| **`PrinciplesSection`**, **`PlannedModulesSection`**, **`NextStepsSection`** | Homepage-specific composition |

Do not introduce a generic “everything section” abstraction—keep sections purposeful.

## UI primitives

| Primitive | Notes |
| --------- | ----- |
| **`Button`** | Variants: `primary`, `secondary`, `outline`, `ghost`. Renders `<Link>` when `href` is set. Focus ring via `ring-ring`. |
| **`Card`** | Default surface card (`bg-surface`, `border-border`, `p-6`). Override padding via `className` when needed (e.g. gallery media cards). |
| **`Badge`** | Variants: `default`, `dashed` (demo/legal placeholders). |
| **`Label`** | Form field labels (`text-sm font-medium text-foreground`). Pair with `htmlFor` + control `id`. |
| **`Input`** | Text-like inputs; shared focus/disabled styling via semantic tokens. |
| **`Textarea`** | Multiline control; same base styles as `Input`. |
| **`FormMessage`** | Inline feedback with `role="status"` + `aria-live="polite"`; `tone="error"` for failures. |

Variants use plain string maps—**no `class-variance-authority`** until logic outgrows readable `cn()` calls.

## Form primitives (Sprint 006)

Small, reusable controls under `src/components/ui/`—not a form library.

- **`ContactForm`** (`src/features/contact/components/`) composes `Label`, `Input`, `Textarea`, `Button`, and `FormMessage`.
- Still **POSTs to `/api/contact`** (501 stub)—no provider, no fake success.
- Native `required` validation is acceptable; no React Hook Form or Zod in Core yet.
- Pending submits disable the `<fieldset>` and set `aria-busy` on the form.

## Typography conventions (Sprint 006)

Use Geist (via `next/font` in root layout). Prefer utility classes over typography components.

| Role | Typical classes | Used for |
| ---- | ---------------- | -------- |
| **Eyebrow** | `text-sm font-medium uppercase tracking-wide text-primary` | Homepage hero eyebrow; inner pages use **`Badge`** instead |
| **Page title** | `text-4xl font-semibold tracking-tight text-foreground sm:text-5xl` | `<h1>` on marketing/legal routes (`PageHeroSection`) |
| **Section heading** | `text-2xl font-semibold tracking-tight text-foreground sm:text-3xl` | `<h2>` section titles, CTA blocks (`MarketingCtaSection` row layout) |
| **Subsection / card title** | `text-lg font-semibold text-foreground` or `text-xl font-semibold` | Card headings, service titles, FAQ questions |
| **Body** | `text-base leading-7 text-foreground` | Default paragraph copy |
| **Lead / intro** | `text-lg leading-7 text-muted-foreground` | Page intros under titles |
| **Muted / supporting** | `text-sm leading-relaxed text-muted-foreground` | Secondary copy, card body, form notes |
| **Caption / meta** | `text-xs text-muted-foreground` | Demo disclaimers, legal “last updated” labels |
| **Legal body** | `text-sm leading-relaxed text-muted-foreground` | Privacy/terms section paragraphs |

Homepage-only bands may use `text-3xl` section headings where appropriate—keep hierarchy obvious (one `<h1>` per page).

Do not introduce a typography component system unless repeated drift becomes painful.

## Responsive expectations (Sprint 006)

- Marketing CTAs and paired action buttons use **`w-full sm:w-auto`** so taps are easy on narrow viewports.
- Grids collapse to a single column by default; add columns at `sm:` / `md:` / `lg:` as needed.
- Header nav wraps with `flex-wrap`; avoid horizontal scroll on core routes.
- Contact layout stacks until `lg:` (`grid gap-10 lg:grid-cols-2`).
- Run the checklist in **`docs/qa-checklist.md`** at mobile (~375px), tablet (~768px), and desktop widths before handoff.


This project uses **Tailwind CSS v4.3.x** with the **PostCSS** pipeline (`@tailwindcss/postcss`).

- Entry: `@import "tailwindcss";` in `src/styles/globals.css`.
- Semantic colors are defined as **CSS custom properties** on `:root`, overridden under `@media (prefers-color-scheme: dark)`.
- Tailwind utilities are mapped with **`@theme inline`**, binding each `--color-*` key to the corresponding variable (for example `--color-background: var(--background)`).

**Do not** mix Tailwind class-based dark mode (`dark:` with `class` strategy), `[data-theme]`, and the media-query variable approach. One strategy only: **CSS variables + system preference**.

## Theme toggle

Interactive light/dark/system toggles and `next-themes` are **out of scope**. When a toggle is approved, document the migration path in this file and switch strategies deliberately.

## Scope

Foundation tokens, layout primitives, and a small UI set—**not** a full component library. Add icon packs, motion libraries, and shadcn when a sprint explicitly approves them.
