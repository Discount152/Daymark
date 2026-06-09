# Architecture

AtlasFront is a **modular, feature-shaped** Next.js starter in a **single repo**. Sprints **001–004** establish foundation, core marketing routes, proof/people/legal placeholders, delivery-readiness stubs (contact API, sitemap, robots), and light shared sections—still no monorepo, CMS, or plugin runtime.

**Framework API docs (Sprint 012–014):** [`core-api.md`](core-api.md), [`feature-module-contract.md`](feature-module-contract.md), [`package-extraction-notes.md`](package-extraction-notes.md), [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md). Boundaries: [`core-boundary.md`](core-boundary.md).

## Layered architecture

AtlasFront is organized as a **layered system** (see [`project-direction.md`](project-direction.md) for full strategy):

| Layer | Name | Status |
| ----- | ---- | ------ |
| **1** | Website-building layer | **Current priority** — components, layouts, themes, routes, content, metadata/SEO helpers, forms, sections |
| **2** | Repeatability layer | Later — templates, setup workflows, conventions, scaffold/generator possibilities |
| **3** | Maintenance layer | Later — dependency/security workflows, testing, versioning, migrations, audits |
| **4** | AI/automation layer | Long-term — human-reviewed assistance only; no autonomous production rewrites |

**Layers 2–4 are documented, not implemented.** Sprint 007 adds **manual repeatability documentation** (setup guide, customization map)—still no generator, monorepo, or CLI.

Repeatability docs: [`client-site-setup.md`](client-site-setup.md), [`customization-map.md`](customization-map.md), [`framework-vs-starter.md`](framework-vs-starter.md).

### Layer 1 layout conventions (Sprint 005; header/footer boundary Sprint 018)

- **`Container`** — page width + horizontal padding; **Core-stable** layout primitive.
- **`Section`** — full-width homepage bands (`spacing`, `tone`); **Core-stable**; pairs with inner `Container`.
- **`SiteHeader` / `SiteFooter`** — site shell; **config-coupled reusable layout**—receive props from `src/app/layout.tsx` (no direct `@/config/` imports in components). Not Core-stable primitives.
- **`PageHeroSection`** — inner-page headers; **`MarketingCtaSection`** — bottom CTAs.
- Reusable UI uses **semantic tokens** only (see `docs/design-system.md`).

## Folder purposes

| Area                                | Role                                                                                 |
| ----------------------------------- | ------------------------------------------------------------------------------------ |
| `src/app`                           | App Router routes: marketing, legal (`/privacy`, `/terms`), `not-found`              |
| `src/components/ui`                 | Primitives: `Button`, `Card`, `Badge`, `Label`, `Input`, `Textarea`, `FormMessage` |
| `src/components/layout`             | **`Container`**, **`Section`** (Core-stable); **`SiteHeader`**, **`SiteFooter`** (config-coupled; props from layout) |
| `src/components/sections`           | Homepage sections, `PageHeroSection`, `MarketingCtaSection` (thin reuse only)        |
| `src/features/<feature>/components` | Feature-specific UI (e.g. `ContactForm` under `features/contact`)                    |
| `src/features/<feature>/data`       | Thin getters reading `src/content`                                                   |
| `src/features/<feature>/types`      | Feature-specific contracts                                                           |
| `src/config`                        | Site, navigation, **footer** link groups, theme notes, SEO defaults, feature toggles |
| `src/content`                       | Authoritative authored content (see content-architecture for pages vs feature files) |
| `src/lib`                           | `cn`, metadata helpers, `getCanonicalUrl`                                            |
| `src/styles`                        | Global CSS variables + Tailwind `@theme` bridge                                      |
| `src/types`                         | Truly shared types only                                                              |

## Single-repo strategy

Everything lives in one package today. Folder boundaries are **monorepo-friendly** (clear feature edges, no cyclic imports) so packages or workspaces can be extracted later without renaming concepts.

## Module / plugin-friendly future

Features communicate through **config + content + data helpers**, not through a dynamic plugin loader. Optional modules (booking, commerce, admin) should remain opt-in layers that do not bloat Core.

## Section vs feature components

- `components/ui/` — tiny generic primitives (reused across routes).
- `components/layout/` — layout primitives shared across routes.
- `components/sections/` — cross-route marketing composition (keep small—no “section engine”).
- `features/<feature>/components/` — UI tied to one business feature (e.g. contact form).
- `app/<route>/_components/` — one-off page compositions (future).

Examples: `ContactForm` → `features/contact/components/`; `HeroSection` (home) → `components/sections/`.

## Content source of truth

All authored demo/site content lives in **`src/content/`**. Feature `data/` helpers **only read** from `src/content/**`. Never duplicate authored **records** under `src/features/*/data/`.

**Services split (audited):** `src/content/pages/services.content.ts` holds **page-level** copy only; `src/content/services/services.content.ts` holds the **service line items** used by `getServices()` / `getServiceBySlug()`.

## Theme ownership

Theme infrastructure is **Core**, not a business feature:

- Tokens live in `src/styles/globals.css` (CSS variables + `@media (prefers-color-scheme: dark)`).
- `src/config/theme.config.ts` holds non-visual defaults/notes (e.g., toggle not implemented).
- There is **no** `src/features/theme/` folder.

## SEO / metadata

`src/config/seo.config.ts` and **`src/lib/metadata.ts`** supply defaults. **`buildPageMetadata`** accepts optional `pathname` for per-route canonical + Open Graph URLs. A `features/seo` folder stays deferred until SEO grows real shared components.

## Barrel exports

**No broad barrel files.** Prefer explicit imports to prevent cycles and unclear dependency direction.

## Sprint routing notes

- **Services:** `generateStaticParams` + `generateMetadata` on `/services/[slug]`; unknown slug calls `notFound()`.
- **Gallery:** static grid; placeholder image regions; no lightbox/uploads in Core.
- **FAQ:** native `<details>` / `<summary>`.
- **Contact:** `ContactForm` POSTs to **`/api/contact`** (501 stub until delivery is configured); lives under **`src/features/contact/components/`**—no email provider.
- **Testimonials / team:** list/detail cards read helpers; page intros live in `src/content/pages/*.content.ts` only.
- **Privacy / terms:** long-form placeholder sections in **`src/content/legal/*.content.ts`**—plain TS, **no MDX** in Sprint 003.
