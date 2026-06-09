# Framework vs starter

AtlasFront is **two things in one repo**:

1. **Framework/library** — reusable building blocks for business websites
2. **Starter/demo site** — a working example that ships with placeholder content

This split keeps client projects fast to launch without polluting reusable Core code with one-off business copy.

Related: [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`homepage-template-strategy.md`](homepage-template-strategy.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`core-boundary.md`](core-boundary.md), [`core-api.md`](core-api.md), [`feature-module-contract.md`](feature-module-contract.md), [`client-site-setup.md`](client-site-setup.md), [`customization-map.md`](customization-map.md), [`content-architecture.md`](content-architecture.md), [`template-readiness-audit.md`](template-readiness-audit.md), [`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md), [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md).

## Framework / library pieces

Reusable systems meant to survive across many client projects:

| Area | Examples | Role |
| ---- | -------- | ---- |
| `src/components/ui/` | `Button`, `Card`, `Badge`, `Label`, `Input`, `Textarea`, `FormMessage` | Generic UI primitives |
| `src/components/layout/` | **`Container`**, **`Section`** (Core-stable); **`SiteHeader`**, **`SiteFooter`** (config-coupled; props from layout) | Page shell and width bands |
| `src/components/sections/` | `PageHeroSection`, `MarketingCtaSection`, homepage sections | Composable marketing blocks |
| `src/features/*/components/` | `ContactForm` | Feature-specific UI |
| `src/features/*/data/` | `getServices()`, `getFaqs()`, … | Thin readers over content (CMS adapter seam) |
| `src/features/*/types/` | Service, FAQ, Testimonial types | Shared contracts |
| `src/lib/` | `cn`, `buildPageMetadata`, `getCanonicalUrl` | Cross-cutting helpers |
| `src/styles/globals.css` | Semantic CSS variables, `@theme` bridge | Theming infrastructure |
| `src/app/api/contact/` | POST handler | Delivery **contract** (501 stub today) |
| `src/app/sitemap.ts`, `src/app/robots.ts` | Metadata routes | SEO plumbing |

**When to change framework code:** the improvement should help **every** future site—new primitive, clearer API, bug fix, accessibility fix, shared section pattern.

## Starter / demo website pieces

Proof-of-concept content and configuration for the sample business:

| Area | Examples | Role |
| ---- | -------- | ---- |
| `src/content/` | All `*.content.ts` files | Placeholder copy, services, team, legal text |
| `src/config/` | `site.config.ts`, `navigation.config.ts`, … | Demo business identity and nav |
| `public/` | Favicon, static images | Demo assets |
| `src/app/*/page.tsx` | Route files | Compose framework + **starter** content (minimal logic; no hardcoded client copy) |

The upstream **`/` homepage** is a **framework/reference composition** — it demonstrates AtlasFront modules and roadmap (`PlannedModulesSection`). It is **not** the default long-term client homepage. **Client starter homepages** are layout recipes (`serviceBusiness`, `studioPortfolio`) — documented in [`homepage-template-strategy.md`](homepage-template-strategy.md) and [`client-homepage-recipes.md`](client-homepage-recipes.md). Not every homepage section belongs on every client site.

Sprint 011 moved visible starter strings (about eyebrow, service detail body, testimonials disclaimer) into `src/content/`. See [`core-boundary.md`](core-boundary.md) and [`customization-map.md`](customization-map.md).

**When to change starter pieces:** anything **specific to one client**—name, services, testimonials, legal disclaimers, phone number, brand assets.

## The rule

> If a change is specific to **one client**, it probably belongs in **content, config, or public assets**.
>
> If a change improves **every future site**, it may belong in **components, features, lib, or styles**.

### Examples

| Change | Where it belongs |
| ------ | ---------------- |
| Replace “Your Studio Name” with client legal name | `src/config/site.config.ts` |
| Add a fifth service line item | `src/content/services/services.content.ts` |
| Rewrite homepage hero headline | `src/content/pages/home.content.ts` |
| Add a reusable `Select` form primitive | `src/components/ui/` |
| Fix contact form duplicate-submit behavior | `src/features/contact/components/` |
| Client-only testimonial quote | `src/content/testimonials/` — **not** hardcoded in a section component |

## What this repo is not (yet)

- **Not a monorepo** — one Next.js app per client repo today
- **Not a generator** — no `pnpm create-atlasfront` or CLI scaffold
- **Not a npm package** — manual clone/fork/customize
- **Not a CMS** — content lives in TypeScript modules until a CMS module ships

Phase 2 ([`project-direction.md`](project-direction.md)) may add homepage layout recipes and generator tooling **later**. Sprint 014 [`starter-freeze-policy.md`](starter-freeze-policy.md) limits demo-site work to framework-validating changes only.

## Contact, sitemap, robots (reality check)

| Feature | Current state |
| ------- | ------------- |
| Form primitives | Shipped (`Label`, `Input`, `Textarea`, `FormMessage`) |
| `/api/contact` | Shipped — validates JSON, returns **501 not configured** |
| Email delivery | **Not shipped** |
| `/sitemap.xml` | Shipped |
| `/robots.txt` | Shipped |

Do not document or assume “UI-only form with no endpoint”—the endpoint exists as an honest stub.

## Keeping boundaries clean

- Pass copy into components via **props** and **content modules**—do not embed client strings in `components/ui/`.
- Use **feature data getters** instead of duplicating arrays in page files.
- When a client needs a one-off page layout, prefer `src/app/<route>/` composition before forking a shared section.
- Merge framework fixes **upstream** to AtlasFront Core when possible; keep client repos focused on content/config/assets.
