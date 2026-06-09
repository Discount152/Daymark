# AtlasFront Core API

Reference for AtlasFront’s **reusable Core foundation**—what starter routes and client forks should import, extend, and keep generic.

Related: [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md), [`framework-roadmap.md`](framework-roadmap.md), [`core-boundary.md`](core-boundary.md), [`feature-module-contract.md`](feature-module-contract.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`core-api-stability-review.md`](core-api-stability-review.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`module-governance.md`](module-governance.md), [`implementation-rules.md`](implementation-rules.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`architecture.md`](architecture.md), [`design-system.md`](design-system.md).

---

## 1. Purpose

**AtlasFront Core** is the reusable website-building layer shared across the starter/reference site and future client projects.

**Stability guide:** For reuse safety tiers and a per-API matrix, see [`core-api-stability-review.md`](core-api-stability-review.md) and [`public-usage-matrix.md`](public-usage-matrix.md). Latest source sync: [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md) (Sprint 060). This document describes **what exists**; those docs classify **how safe** each area is to reuse.

Core provides:

- UI and layout primitives
- Cross-page section patterns
- Metadata and URL helpers
- Semantic theming infrastructure
- Delivery **contracts** (contact API stub, sitemap, robots)

Core does **not** own authored business copy. Routes compose Core + feature helpers + `src/content/`.

---

## 2. Current Core areas

| Path | Role |
| ---- | ---- |
| `src/components/ui/` | Generic UI primitives |
| `src/components/layout/` | Page shell and layout primitives |
| `src/components/sections/` | Reusable and starter-specific section composition |
| `src/lib/` | Shared utilities (`cn`, metadata helpers) |
| `src/styles/` | Semantic tokens, global CSS, Tailwind `@theme` |
| `src/app/sitemap.ts` | Sitemap route (uses `siteConfig.url` + service slugs) |
| `src/app/robots.ts` | Robots route (points to sitemap URL) |
| `src/app/api/contact/route.ts` | Contact POST contract (501 stub today) |
| `src/components/recipes/homepage/` | Client homepage **recipe** components (not Core primitives) |
| `src/app/recipes/` | Recipe **preview** routes (framework inspection only) |

**Import alias:** use `@/` for all internal imports (see [`development-standards.md`](development-standards.md)).

---

## 3. UI primitives

All live in `src/components/ui/`. **Framework-level**—no client-specific text or business logic.

### `Button`

- **Purpose:** Reusable action primitive for buttons and links.
- **Usage:** Pass `variant` (`primary`, `outline`, …), optional `href` for Next.js `<Link>` rendering.
- **Should not:** Contain client copy, feature-specific logic, or hardcoded routes beyond generic patterns.
- **Level:** Core / framework.

### `Card`

- **Purpose:** Surface container for grouped content blocks.
- **Usage:** Wrap lists, quotes, form sections, service summaries.
- **Should not:** Encode layout for one route only when a section component would be clearer.
- **Level:** Core / framework.

### `Badge`

- **Purpose:** Small status or category label.
- **Usage:** Tags, disclaimers, module labels.
- **Should not:** Replace semantic headings or contain long prose.
- **Level:** Core / framework.

### `Label`

- **Purpose:** Accessible form field label (`htmlFor` + `id` pairing).
- **Usage:** Contact and future forms.
- **Should not:** Hardcode field names for one client—receive text via props or content.
- **Level:** Core / framework.

### `Input`

- **Purpose:** Single-line text input styled with semantic tokens.
- **Usage:** Name, email, short fields.
- **Should not:** Own validation messages—pair with `FormMessage`.
- **Level:** Core / framework.

### `Textarea`

- **Purpose:** Multi-line text input.
- **Usage:** Message body, long-form fields.
- **Should not:** Embed submit logic.
- **Level:** Core / framework.

### `FormMessage`

- **Purpose:** Inline status/error text with `role="status"` and `aria-live="polite"`.
- **Usage:** Form validation and API response messages.
- **Should not:** Decide business rules—display messages passed in or derived in the feature layer.
- **Level:** Core / framework.

---

## 4. Layout primitives

### `Container`

- **Purpose:** Max-width page wrapper + horizontal padding.
- **Usage:** Wrap main content on marketing routes (`className="space-y-12 py-12 sm:py-16"` is the common pattern).
- **Level:** Core / framework — **stable**.

### `Section`

- **Purpose:** Full-width vertical band with spacing and tone variants (`spacing`, `tone`).
- **Usage:** Homepage sections; pairs with inner `Container`.
- **Level:** Core / framework — **stable**.

### `SiteHeader`

- **Purpose:** Primary site header with logo/name link and primary navigation.
- **Usage:** Root layout passes `siteName` and `navigationItems` props.
- **Prop contract:** `siteName: string`, `navigationItems: readonly NavItem[]`, optional `className`.
- **Notes:** **Config-coupled reusable layout**—does **not** import `@/config/` (Sprint 018). `src/app/layout.tsx` reads `site.config.ts` and `navigation.config.ts` and injects values. Site-structure-aware; not a Core-stable primitive like `Container`.
- **Level:** Config-coupled layout — **future extraction candidate** (not package-ready today).

### `SiteFooter`

- **Purpose:** Footer with explore + legal links and business contact line.
- **Usage:** Root layout passes site name, legal name, email, and link arrays.
- **Prop contract:** `siteName`, `legalName`, `email`, `footerExploreLinks`, `footerLegalLinks` (see `SiteFooterProps`), optional `className`.
- **Notes:** Same boundary as header—props from root layout; no direct config imports.
- **Level:** Config-coupled layout — **future extraction candidate**.

---

## 5. Section components

Located in `src/components/sections/`. **Not every file here is package-extractable**—see stability tiers below (Sprint 013).

### Section stability tiers

| Tier | Meaning | Examples |
| ---- | ------- | -------- |
| **Core-stable** | Generic props; no content/config/feature imports | `PageHeroSection`, `MarketingCtaSection`, `HeroSection`, `PrinciplesSection`, `NextStepsSection` |
| **Starter-coupled** | Reusable layout but reference-site purpose or default copy | `PlannedModulesSection` (roadmap demo; route prepares module lists) |
| **Core-stable layout** | Generic structure; no config/content imports | `Container`, `Section` |
| **Config-coupled layout** | Site shell; receives config via props from root layout | `SiteHeader`, `SiteFooter` (Sprint 018 prop injection) |
| **Feature-coupled** | Lives under `src/features/*/components/` | `ContactForm` |
| **Route-owned** | One-off composition in `page.tsx` | Inline route markup not extracted to sections |

### Core-stable sections (generic props)

| Component | Prop contract | Notes |
| --------- | ------------- | ----- |
| `PageHeroSection` | `eyebrow?`, `title`, `description` | Inner-page hero |
| `MarketingCtaSection` | `title`, `body`, `ctaHref`, `ctaLabel`, optional secondary | Bottom CTA band |
| `HeroSection` | `eyebrow?`, `title`, `description` | Homepage full-width hero (Sprint 013 decoupled) |
| `PrinciplesSection` | `title`, `items: { title, body }[]` | Three-column principles grid |
| `NextStepsSection` | `title`, `body` | Closing homepage band |

Routes pass content from `src/content/` into these props—the section does **not** import content types.

### Starter-coupled section

| Component | Purpose | Notes |
| --------- | ------- | ----- |
| `PlannedModulesSection` | Roadmap active/reserved modules + service preview list | **Decoupled Sprint 013** — accepts `activeModules`, `reservedModules`, `sampleServices` props; route reads `featuresConfig` and `getServices()`. Default heading strings are overridable via props. Reference-site section, not generic marketing Core. |

**Rule:** Section components define their own exported prop types. Pages compose content + config + feature data and pass plain values—sections must not `import` from `@/content/`.

---

## 6. Utility helpers

### `cn()` — `src/lib/cn.ts`

- **Purpose:** Tailwind class merging (`clsx` + `tailwind-merge`).
- **Usage:** All components for conditional classes.
- **Level:** Core utility — **stable**.

### `buildPageMetadata()` — `src/lib/metadata.ts`

- **Purpose:** Compose Next.js `Metadata` with consistent `metadataBase`, canonical URL, Open Graph, and Twitter fields.
- **Usage:** Export `metadata` from route `page.tsx` files; call with `title`, `description`, optional `pathname`.
- **Depends on:** `siteConfig.url` / `NEXT_PUBLIC_SITE_URL` for absolute URLs.
- **Level:** Core utility — **stable**.

### `getCanonicalUrl()` — `src/lib/metadata.ts`

- **Purpose:** Build absolute public URL for a path (e.g. `/about`).
- **Usage:** Metadata helpers; sitemap/robots use `siteConfig.url` directly.
- **Level:** Core utility — **stable**.

### `buildRootMetadata()`

- **Purpose:** Default root layout metadata wrapper.
- **Level:** Core utility — **stable**.

---

## 7. Contact API contract

**Path:** `src/app/api/contact/route.ts`

Acts as a Core/starter **delivery contract stub**—not production email delivery.

| Behavior | Detail |
| -------- | ------ |
| Method | `POST` only |
| Body | JSON object with `name`, `email`, `message` (all non-empty strings) |
| Validation errors | `400` with `INVALID_JSON`, `INVALID_BODY`, or `VALIDATION_ERROR` |
| Delivery | **Always `501`** with `CONTACT_DELIVERY_NOT_CONFIGURED` today |
| Storage | None |
| Email | None |

**UI contract:** `ContactForm` (`features/contact/components/`) posts here and shows honest not-configured messaging—never fake success.

**Future:** Provider-backed delivery replaces route internals behind env gating; route shape and validation should remain stable.

---

## 8. Metadata routes

### `src/app/sitemap.ts`

- Generates static + service slug URLs from `siteConfig.url` and `getServices()`.
- **Note:** Imports feature data helper—acceptable Core plumbing (see import audit in [`feature-module-contract.md`](feature-module-contract.md)).

### `src/app/robots.ts`

- Allows all crawlers; points to `{siteConfig.url}/sitemap.xml`.

Both rebuild when `NEXT_PUBLIC_SITE_URL` changes.

**Sitemap scope (HEAD):** Static paths are starter marketing routes only (`/`, `/about`, `/services`, `/gallery`, `/faq`, `/contact`, `/testimonials`, `/team`, `/privacy`, `/terms`) plus `/services/{slug}`. **`/recipes` and recipe previews are excluded** — correct for preview-only routes.

---

## 9. Client homepage recipes (recipe-owned)

Located in `src/components/recipes/homepage/`. Paired content in `src/content/pages/*-home.content.ts`.

| Recipe ID | Component | Preview route (AtlasFront main) |
| --------- | --------- | ------------------------------- |
| `serviceBusiness` | `ServiceBusinessHomepage` | `/recipes/service-business` |
| `studioPortfolio` | `StudioPortfolioHomepage` | `/recipes/studio-portfolio` |
| `localBusiness` | `LocalBusinessHomepage` | `/recipes/local-business` |
| `productBrand` | `ProductBrandHomepage` | `/recipes/product-brand` |
| `landingPage` | `LandingPageHomepage` | `/recipes/landing-page` |
| `personalBrand` | `PersonalBrandHomepage` | `/recipes/personal-brand` |

- **Classification:** Recipe-owned / evolving client recipe — see [`public-usage-matrix.md`](public-usage-matrix.md).
- **Framework `/`:** Uses reference homepage (`home.content.ts`, `PlannedModulesSection`) — **not** a default client recipe.
- **Client forks:** Wire chosen recipe in `src/app/page.tsx`; do **not** copy `/recipes/*` URLs to production unless intentional.
- **Browse:** `/recipes` index lists all six previews.
- **Not implemented:** Config-selected switching, runtime validation helpers — Stage D, gated ([`road-repave-decision-gate.md`](road-repave-decision-gate.md)).

See [`client-homepage-recipes.md`](client-homepage-recipes.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md).


---

## 10. Theming

- **Tokens:** `src/styles/globals.css` (CSS variables + `@theme` bridge).
- **Notes:** `src/config/theme.config.ts` (non-visual defaults).
- **Level:** Core — no `features/theme/` folder.

Client branding changes tokens in `globals.css`; Core components consume semantic token class names only.

---

## 11. What is not Core

Not implemented in Core today—future optional modules:

| Area | Status |
| ---- | ------ |
| Real contact provider (Resend, SMTP, CRM) | Stub only |
| CMS / content adapters | Deferred |
| Admin / backoffice | Deferred |
| Auth / client portal | Deferred |
| Ecommerce / booking | Deferred |
| Analytics | Deferred |
| Dashboard | Deferred |
| AI automation / maintenance automation | Phase 3–4 |
| Package extraction / monorepo | Documented only — see [`package-extraction-notes.md`](package-extraction-notes.md) |

---

## 12. Stability summary

| Tier | Examples | Expectation |
| ---- | -------- | ----------- |
| **Stable Core** | `Button`, `Container`, `Section`, `PageHeroSection`, `HeroSection`, `PrinciplesSection`, `cn`, `buildPageMetadata` | Safe to reuse; generic props |
| **Config-coupled layout** | `SiteHeader`, `SiteFooter` | Prop-injected from `layout.tsx`; not Core-stable primitives |
| **Starter-coupled sections** | `PlannedModulesSection` | Generic list props; reference-site purpose; route prepares data |
| **Contracts** | `/api/contact`, sitemap, robots | Shape stable; implementation may grow |

---

## Known limitations (accurate)

- Contact returns **501** — no email delivery
- Gallery: **placeholder when `image` omitted** — `<Image>` when `image` set; no lightbox/filters
- Legal content is **placeholder** — not counsel-approved
- No default client **favicon/OG** assets
- Homepage sections no longer import `home.content.ts` types (Sprint 013)
- `PlannedModulesSection` remains reference-site-specific; route owns config/feature wiring

---

*Core API doc version: Sprint 060. Sync: [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md).*
