# Customization map

Quick reference: **what to edit** when standing up a new client site from AtlasFront.

For the full manual workflow, see [`client-fork-procedure.md`](client-fork-procedure.md) and [`client-site-setup.md`](client-site-setup.md). For local draft review, see [`local-preview-checklist.md`](local-preview-checklist.md). For homepage/layout strategy, see [`homepage-template-strategy.md`](homepage-template-strategy.md). For **recipe selection and adoption**, see [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md). For **recipe content contracts**, see [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md). For Core vs starter boundaries, see [`core-boundary.md`](core-boundary.md) and [`framework-vs-starter.md`](framework-vs-starter.md). For framework change rules, see [`module-governance.md`](module-governance.md) and [`implementation-rules.md`](implementation-rules.md). For readiness assessment, see [`template-readiness-audit.md`](template-readiness-audit.md) and [`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md). For deploy, see [`deployment-runbook.md`](deployment-runbook.md).

## Edit this for a new client

| Need | Edit |
| ---- | ---- |
| Business name, contact info, social | `src/config/site.config.ts` |
| Public site URL (metadata, sitemap, robots) | `.env.local` → `NEXT_PUBLIC_SITE_URL` |
| Primary navigation | `src/config/navigation.config.ts` |
| Footer explore + legal links | `src/config/footer.config.ts` |
| Theme notes / defaults | `src/config/theme.config.ts` |
| Brand color tokens | `src/styles/globals.css` (CSS variables on `:root`) — see [`visual-preset-strategy.md`](visual-preset-strategy.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`token-change-safety-gate.md`](token-change-safety-gate.md) |
| Visual QA after token changes | [`visual-qa-checklist.md`](visual-qa-checklist.md) |
| Visual preset names (concept metadata) | `src/config/visual-presets.config.ts` — **no runtime styling** |
| Theme/token reference audit | [`theme-token-audit.md`](theme-token-audit.md) |
| SEO defaults | `src/config/seo.config.ts` |
| Feature flags (roadmap copy toggles) | `src/config/features.config.ts` |
| Homepage copy (framework reference) | `src/content/pages/home.content.ts` |
| **serviceBusiness recipe copy** | `src/content/pages/service-business-home.content.ts` — must match recipe content contract — see [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md); omit optional keys to hide sections — see [`client-homepage-recipes.md`](client-homepage-recipes.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |
| **studioPortfolio recipe copy** | `src/content/pages/studio-portfolio-home.content.ts` — must match recipe content contract — see [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md); omit optional keys to hide sections — see [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| **localBusiness recipe copy** | `src/content/pages/local-business-home.content.ts` — must match recipe content contract — see [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md); omit optional keys to hide sections — see [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| **productBrand recipe copy** | `src/content/pages/product-brand-home.content.ts` — must match recipe content contract — see [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md); omit optional keys to hide sections — see [`client-homepage-recipes.md`](client-homepage-recipes.md); **not ecommerce** |
| **landingPage recipe copy** | `src/content/pages/landing-page-home.content.ts` — must match recipe content contract — see [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md); omit optional keys to hide sections — see [`client-homepage-recipes.md`](client-homepage-recipes.md); **not marketing automation** |
| **personalBrand recipe copy** | `src/content/pages/personal-brand-home.content.ts` — must match recipe content contract — see [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md); omit optional keys to hide sections — see [`client-homepage-recipes.md`](client-homepage-recipes.md); **not blog/newsletter/booking** |
| **serviceBusiness recipe preview** (AtlasFront main only) | `/recipes/service-business` — inspection route; **not** for client production homepage |
| **studioPortfolio recipe preview** (AtlasFront main only) | `/recipes/studio-portfolio` — inspection route; **not** for client production homepage |
| **localBusiness recipe preview** (AtlasFront main only) | `/recipes/local-business` — inspection route; **not** for client production homepage |
| **productBrand recipe preview** (AtlasFront main only) | `/recipes/product-brand` — inspection route; **not** for client production homepage; **not ecommerce** |
| **landingPage recipe preview** (AtlasFront main only) | `/recipes/landing-page` — inspection route; **not** for client production homepage; **not marketing automation** |
| **personalBrand recipe preview** (AtlasFront main only) | `/recipes/personal-brand` — inspection route; **not** for client production homepage; **not blog/newsletter/booking** |
| **Recipe preview index** (AtlasFront main only) | `/recipes` — browse/compare all six recipe previews; **not** the client-fork homepage |
| Homepage section composition (order, which sections appear) | `src/app/page.tsx` — **reference homepage today**; client forks may swap to a homepage recipe component — see [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| About page copy + hero eyebrow | `src/content/pages/about.content.ts` — `eyebrow`, `title`, `intro`, … |
| Services page framing + hero eyebrow + detail labels | `src/content/pages/services.content.ts` — `eyebrow`, `detailSectionTitle`, `detailPrimaryCtaLabel`, `detailSecondaryCtaLabel` |
| Service line items + detail body | `src/content/services/services.content.ts` — `detailBody` per service |
| Gallery page hero, CTAs + items | `src/content/gallery/gallery.content.ts` — `eyebrow`, `ctaPrimary`, `ctaSecondary`; optional `image: { src, alt }` per item |
| FAQ page + items | `src/content/faqs/faqs.content.ts` — `eyebrow` on page content |
| Testimonials page intro + disclaimer | `src/content/pages/testimonials.content.ts` — `eyebrow`, `disclaimerBadge`, `disclaimerText` |
| Testimonial records | `src/content/testimonials/testimonials.content.ts` |
| Team page intro | `src/content/pages/team.content.ts` — `eyebrow` |
| Team member records | `src/content/team/team.content.ts` |
| Contact page copy | `src/content/pages/contact.content.ts` — `eyebrow`, form labels, notes; launch decision: [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md); provider choice: [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) |
| Privacy placeholder | `src/content/legal/privacy.content.ts` — `eyebrow` |
| Terms placeholder | `src/content/legal/terms.content.ts` — `eyebrow` |
| Favicon, logos, OG images, static files | `public/` — see [`assets-and-media.md`](assets-and-media.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |

## Route copy (Sprint 011 / 025 — content-driven)

Sprint 010 fork leaks are **fixed in Core**. Sprint 025 moved remaining page hero eyebrows and gallery CTAs into content modules. Client forks should edit content modules, not route files, for:

| Need | Edit |
| ---- | ---- |
| About hero eyebrow | `about.content.ts` → `eyebrow` |
| Services hero eyebrow | `services.content.ts` (pages) → `eyebrow` |
| Gallery hero eyebrow + page CTAs | `gallery.content.ts` → `eyebrow`, `ctaPrimary`, `ctaSecondary` |
| FAQ hero eyebrow | `faqs.content.ts` → `eyebrow` |
| Contact hero eyebrow | `contact.content.ts` → `eyebrow` |
| Testimonials hero eyebrow | `testimonials.content.ts` (pages) → `eyebrow` |
| Team hero eyebrow | `team.content.ts` (pages) → `eyebrow` |
| Legal hero eyebrow | `privacy.content.ts` / `terms.content.ts` → `eyebrow` |
| Service detail body | `services.content.ts` → `detailBody` per service |
| Service detail section title + CTAs | `services.content.ts` (pages) → `detailSectionTitle`, `detailPrimaryCtaLabel`, `detailSecondaryCtaLabel` |
| Testimonials demo disclaimer | `testimonials.content.ts` (pages) → `disclaimerBadge`, `disclaimerText` |

Service detail pages (`/services/[slug]`) have no hero eyebrow today.

**Homepage composition note:** The upstream homepage in `src/app/page.tsx` is a **framework/reference composition**. Client forks may replace it with a homepage recipe — see [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) for selection and manual adoption steps, and [`client-homepage-recipes.md`](client-homepage-recipes.md) for per-recipe sections. Do **not** replace `/` in AtlasFront main. `PlannedModulesSection` remains reference-specific — see [`core-boundary.md`](core-boundary.md).

## Safe customization areas

These are **expected** to change per client (see [`client-fork-procedure.md`](client-fork-procedure.md)):

- `src/content/` — all authored copy and structured records
- `src/config/` — site identity, navigation, SEO, feature toggles
- `public/` — static assets (`public/logos/`, `public/images/gallery/`, `public/images/og/`, favicon — see [`asset-starter-pack.md`](asset-starter-pack.md))
- `.env.local` — public URL and future secrets (never commit real secrets)

## Careful customization areas

Change here only when improving **reusable behavior** or when the client truly needs a new pattern that belongs in the framework:

- `src/components/` — UI, layout, sections
- `src/features/` — feature components and data getters
- `src/lib/` — metadata and shared helpers
- `src/styles/` — semantic tokens and global CSS
- `src/app/` — routes (add/remove pages, wire new content)

If you add a route, update navigation, footer, and sitemap (`src/app/sitemap.ts`) together.

## Usually do not touch (client-only reasons)

Unless there is a technical requirement:

| File | Why leave alone |
| ---- | ---------------- |
| `package.json` | Dependency versions shared across projects |
| `tsconfig.json` | TypeScript baseline |
| `eslint.config.mjs` | Lint rules |
| `next.config.ts` | Next.js baseline |
| `postcss.config.mjs` | Tailwind/PostCSS pipeline |

Client branding and copy should **not** require edits to these files.

## Contact & SEO (current state)

| Capability | Status |
| ---------- | ------ |
| Contact form UI | Shipped — uses `Label`, `Input`, `Textarea`, `FormMessage` |
| `POST /api/contact` | Shipped — **501 stub**, no email delivery — contract: [`contact-provider-contract.md`](contact-provider-contract.md); launch gate: [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| `/sitemap.xml` | Shipped — `src/app/sitemap.ts` |
| `/robots.txt` | Shipped — `src/app/robots.ts` |
| Real email / CRM | **Not shipped** — future sprint |

## Verification after edits

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Then run [`qa-checklist.md`](qa-checklist.md).
