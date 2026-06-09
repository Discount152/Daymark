# Development standards

## Tooling

- **Package manager:** pnpm only in this repo.
- **TypeScript:** strict mode; prefer explicit types on exported APIs.
- **ESLint:** `eslint-config-next` (core-web-vitals + TypeScript rules).
- **Prettier:** enabled with `eslint-config-prettier` so formatting rules do not fight lint. Run `pnpm format` before large handoffs when practical.

If Prettier and ESLint ever conflict on a rule, **document the resolution here** and favor the documented approach—never leave half-configured formatting.

## Code style

- Prefer **named exports**. Default exports are reserved for Next.js entry files (`page.tsx`, `layout.tsx`, `not-found.tsx`, etc.).
- Use the `@/` path alias for all internal imports.
- Prefer **Server Components**; add `"use client"` only when browser-only APIs or local interactivity require it (e.g. `ContactForm`).
- **`ContactForm`** remains a Client Component; it composes **`Label`**, **`Input`**, **`Textarea`**, **`FormMessage`**, and **`Button`**. Still posts to the **`/api/contact` stub**—no real delivery.
- **Metadata routes** (`src/app/sitemap.ts`, `src/app/robots.ts`) stay server-only; keep absolute URLs rooted in `siteConfig.url` / `NEXT_PUBLIC_SITE_URL` (see `src/lib/metadata.ts`).
- **`POST /api/contact`** is a **stub**: validate JSON safely, return **501** with `CONTACT_DELIVERY_NOT_CONFIGURED` until real delivery exists—never fake success in the UI.
- **No broad barrel exports**—import explicit modules.
- Keep files small; avoid mega-components and premature abstraction.

## Shared UI (Sprint 002+)

- **`Button`**, **`Card`**, **`Badge`**, **`Label`**, **`Input`**, **`Textarea`**, **`FormMessage`** live in `src/components/ui/` and use semantic tokens + `cn()`.
- **`Container`** and **`Section`** live in `src/components/layout/`—Server Components for consistent page width, padding, and homepage bands (Sprint 005).
- **`PageHeroSection`** / **`MarketingCtaSection`** are the standard inner-page header + CTA patterns.
- Homepage sections (`HeroSection`, `PrinciplesSection`, `NextStepsSection`, `PlannedModulesSection`) accept **generic props**—routes pass content; sections must not import `@/content/` (Sprint 013).
- `Button` supports either a native `<button>` or a Next `<Link>` when `href` is provided.
- **Do not** introduce icon packs, motion libraries, or shadcn until a sprint explicitly approves them.

## Accessibility checklist (baseline)

- Interactive controls use native elements (`button`, `a`) unless a custom widget is unavoidable.
- Links navigate; buttons trigger actions.
- Form controls have visible **`Label`** + matching `id`/`htmlFor`; status text uses **`FormMessage`** (`role="status"`, `aria-live="polite"`).
- Disable in-flight forms with `<fieldset disabled>` + `aria-busy` on the form when appropriate.
- Meaningful imagery includes descriptive `alt` text.
- Focus states remain visible (semantic `ring` / outline in globals).
- Palette choices target reasonable contrast in both light and dark system themes.

## Responsive expectations

Layouts should be mobile-first, with breakpoints used for enhancement (`sm:`, `md:`, `lg:`). Avoid horizontal scroll on small screens for core navigation.

## Client project workflow (Sprint 007)

New client sites are created by **manual clone/fork/customize**—not a generator.

- Setup checklist: [`client-site-setup.md`](client-site-setup.md)
- File-level edit map: [`customization-map.md`](customization-map.md)
- Framework vs demo boundary: [`framework-vs-starter.md`](framework-vs-starter.md)

Do not embed client-specific copy in shared components; keep changes in `src/content/`, `src/config/`, and `public/` unless improving reusable Core.

**Framework API reference:** [`core-api.md`](core-api.md). **Feature modules:** [`feature-module-contract.md`](feature-module-contract.md). **Boundaries:** [`core-boundary.md`](core-boundary.md). **Governance:** [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md). **Roadmap / freeze:** [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md).
