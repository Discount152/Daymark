# Recipe Content Contract Audit

Records the **current content contract** for each implemented homepage recipe in AtlasFront main.

Related: [`client-homepage-recipes.md`](client-homepage-recipes.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md), [`customization-map.md`](customization-map.md), [`asset-starter-pack.md`](asset-starter-pack.md).

Sprint 042 — contract audit; **not** a runtime validator.

---

## Purpose

This audit helps developers:

- Adopt the correct recipe/content pairing in client forks
- Understand required vs optional fields and guard behavior
- Prepare for future recipe/content validation and config-selected recipe work

Make clear:

- This is an **audit**, not a runtime validator
- **Config-selected recipe switching is not authorized** by this document
- Contracts are **evolving** — types in `*-homepage.types.ts` are the source of truth today

---

## Current Recipe Family

Six client-facing homepage recipes. Each ships component + types + content module + AtlasFront preview route.

| Recipe ID | Component | Types | Content | Preview route |
| --------- | --------- | ----- | ------- | ------------- |
| **serviceBusiness** | `src/components/recipes/homepage/service-business-homepage.tsx` | `service-business-homepage.types.ts` | `src/content/pages/service-business-home.content.ts` | `/recipes/service-business` |
| **studioPortfolio** | `studio-portfolio-homepage.tsx` | `studio-portfolio-homepage.types.ts` | `studio-portfolio-home.content.ts` | `/recipes/studio-portfolio` |
| **localBusiness** | `local-business-homepage.tsx` | `local-business-homepage.types.ts` | `local-business-home.content.ts` | `/recipes/local-business` |
| **productBrand** | `product-brand-homepage.tsx` | `product-brand-homepage.types.ts` | `product-brand-home.content.ts` | `/recipes/product-brand` |
| **landingPage** | `landing-page-homepage.tsx` | `landing-page-homepage.types.ts` | `landing-page-home.content.ts` | `/recipes/landing-page` |
| **personalBrand** | `personal-brand-homepage.tsx` | `personal-brand-homepage.types.ts` | `personal-brand-home.content.ts` | `/recipes/personal-brand` |

Preview routes are **framework inspection only** — excluded from sitemap, not client production routes.

Starter content modules use **`satisfies XHomeContent`** for compile-time contract checking.

---

## Per-Recipe Contracts

### serviceBusiness

| Detail | Value |
| ------ | ----- |
| **Required** | `hero` — `title`, `subtitle`; optional `eyebrow`, `primaryCta`, `secondaryCta` |
| **Optional sections** | `valueProps`, `servicesPreview`, `process`, `testimonialsPreview`, `cta` |
| **Guard behavior** | Array: `valueProps.items`, `servicesPreview.items`, `process.steps`, `testimonialsPreview.items` — length > 0. CTA band: `title`, `body`, `ctaHref`, `ctaLabel` all truthy |
| **Type note** | When `servicesPreview` is present, `viewAllHref` and `viewAllLabel` are **required** in types (not optional) |
| **Placeholder/proof** | `testimonialsPreview` uses quote + attribution; starter uses pending review labels |
| **Primary CTAs** | Hero + CTA band → typically `/contact`; services links → `/services` |
| **Launch gaps** | Contact 501 stub; placeholder testimonials must be replaced or labeled |

### studioPortfolio

| Detail | Value |
| ------ | ----- |
| **Required** | `hero` |
| **Optional sections** | `featuredWork`, `specialties`, `studioIntro`, `process`, `testimonialsPreview`, `cta` |
| **Guard behavior** | Array: `featuredWork.items`, `specialties.items`, `process.steps`, `testimonialsPreview.items`. Object: `studioIntro` — `title` + `body`. CTA: completeness guard |
| **Image-optional** | `featuredWork.items[].image?: { src, alt }` — placeholder text when omitted |
| **Placeholder/proof** | Testimonials preview; featured work slots without images |
| **Primary CTAs** | Hero → `/contact` or `/gallery`; featured work view-all → `/gallery` |
| **Launch gaps** | Strong portfolio visuals recommended; contact 501 stub |

### localBusiness

| Detail | Value |
| ------ | ----- |
| **Required** | `hero` |
| **Optional sections** | `quickInfo`, `offerings`, `trustPoints`, `visitProcess`, `reviewsPreview`, `locationCta` |
| **Guard behavior** | Array: `quickInfo.items`, `offerings.items`, `trustPoints.items`, `visitProcess.steps`, `reviewsPreview.items`. CTA: `locationCta` completeness guard |
| **Placeholder/proof** | `reviewsPreview` — pending review labels |
| **Primary CTAs** | Hero + location CTA → `/contact`; offerings → `/services` |
| **Launch gaps** | Location/hours copy must be client-accurate; contact 501 stub |

### productBrand

| Detail | Value |
| ------ | ----- |
| **Required** | `hero` |
| **Optional sections** | `featuredProducts`, `categories`, `brandStory`, `benefits`, `proofPreview`, `buyingCta` |
| **Guard behavior** | Array: `featuredProducts.items`, `categories.items`, `benefits.items`, `proofPreview.items`. Object: `brandStory` — `title` + `body`. CTA: `buyingCta` completeness guard |
| **Image-optional** | `featuredProducts.items[].image?: { src, alt }` |
| **Placeholder/proof** | Proof preview — pending customer/retail partner labels; **not ecommerce** |
| **Primary CTAs** | Hero + buying CTA → `/contact`; categories → `/services`; gallery → `/gallery` |
| **Launch gaps** | No cart/checkout; product imagery strongly recommended |

### landingPage

| Detail | Value |
| ------ | ----- |
| **Required** | `hero` |
| **Optional sections** | `problem`, `solution`, `benefits`, `proofPreview`, `faqPreview`, `cta` |
| **Guard behavior** | Object: `problem`, `solution` — `title` + `body`. Array: `benefits.items`, `proofPreview.items`, `faqPreview.items`. CTA: completeness guard |
| **Placeholder/proof** | Proof + FAQ placeholders; no fabricated outcomes |
| **Primary CTAs** | Hero + CTA → `/contact`; FAQ view-all → `/faq` |
| **Launch gaps** | **Not marketing automation**; contact 501 stub; single-offer focus |

### personalBrand

| Detail | Value |
| ------ | ----- |
| **Required** | `hero` |
| **Optional sections** | `credibility`, `offers`, `story`, `featured`, `proofPreview`, `cta` |
| **Guard behavior** | Array: `credibility.items`, `offers.items`, `featured.items`, `proofPreview.items`. Object: `story` — `title` + `body`. CTA: completeness guard |
| **Image-optional** | `featured.items[].image?: { src, alt }` |
| **Placeholder/proof** | Credibility slots; proof — pending review labels; **no fake credentials** |
| **Primary CTAs** | Hero + CTA → `/contact`; offers → `/services`; story → `/about`; featured → `/gallery` |
| **Launch gaps** | **Not blog/newsletter/booking**; headshot optional but helpful |

---

## Cross-Recipe Contract Matrix

| Recipe | Required field(s) | Optional sections | Preview route | Placeholder risk | Asset sensitivity |
| ------ | ----------------- | ----------------- | ------------- | ---------------- | ----------------- |
| **serviceBusiness** | `hero` | `valueProps`, `servicesPreview`, `process`, `testimonialsPreview`, `cta` | `/recipes/service-business` | Testimonials preview | Low–medium |
| **studioPortfolio** | `hero` | `featuredWork`, `specialties`, `studioIntro`, `process`, `testimonialsPreview`, `cta` | `/recipes/studio-portfolio` | Featured work + testimonials | **High** |
| **localBusiness** | `hero` | `quickInfo`, `offerings`, `trustPoints`, `visitProcess`, `reviewsPreview`, `locationCta` | `/recipes/local-business` | Reviews preview | Medium (location optional) |
| **productBrand** | `hero` | `featuredProducts`, `categories`, `brandStory`, `benefits`, `proofPreview`, `buyingCta` | `/recipes/product-brand` | Product + proof slots | **High** |
| **landingPage** | `hero` | `problem`, `solution`, `benefits`, `proofPreview`, `faqPreview`, `cta` | `/recipes/landing-page` | Proof + FAQ placeholders | **High** (hero/offer) |
| **personalBrand** | `hero` | `credibility`, `offers`, `story`, `featured`, `proofPreview`, `cta` | `/recipes/personal-brand` | Credibility + proof | **High** (portrait/featured) |

---

## Required Field Pattern

All six recipes share:

| Pattern | Detail |
| ------- | ------ |
| **Hero required** | `hero.title` and `hero.subtitle` required in types; component always renders `HeroSection` |
| **Non-hero optional** | All other top-level keys optional on `*HomeContent` |
| **Content-driven omission** | Omit key or pass empty array/steps → section not rendered |
| **No empty shells** | Guard functions prevent rendering empty section wrappers |

**Hero CTAs:** Optional on all recipes — `primaryCta` / `secondaryCta` with `{ label, href }`. Rendered in elevated band below hero when present.

**No recipe differs** on the hero-required pattern.

---

## Optional Slot Pattern

### Array-based guards (`items.length > 0` or `steps.length > 0`)

| Recipe | Array sections |
| ------ | -------------- |
| serviceBusiness | `valueProps.items`, `servicesPreview.items`, `process.steps`, `testimonialsPreview.items` |
| studioPortfolio | `featuredWork.items`, `specialties.items`, `process.steps`, `testimonialsPreview.items` |
| localBusiness | `quickInfo.items`, `offerings.items`, `trustPoints.items`, `visitProcess.steps`, `reviewsPreview.items` |
| productBrand | `featuredProducts.items`, `categories.items`, `benefits.items`, `proofPreview.items` |
| landingPage | `benefits.items`, `proofPreview.items`, `faqPreview.items` |
| personalBrand | `credibility.items`, `offers.items`, `featured.items`, `proofPreview.items` |

### Object completeness guards (`title` + `body`)

| Recipe | Object sections |
| ------ | --------------- |
| studioPortfolio | `studioIntro` |
| productBrand | `brandStory` |
| landingPage | `problem`, `solution` |
| personalBrand | `story` |

### CTA band guards (all recipes with closing CTA)

Requires: `title`, `body`, `ctaHref`, `ctaLabel`. Optional: `secondaryCtaHref`, `secondaryCtaLabel`.

| Recipe | CTA key name |
| ------ | ------------ |
| serviceBusiness | `cta` |
| studioPortfolio | `cta` |
| localBusiness | `locationCta` |
| productBrand | `buyingCta` |
| landingPage | `cta` |
| personalBrand | `cta` |

### Proof / review sections

Shared shape: `{ quote, attribution }[]` under `testimonialsPreview`, `reviewsPreview`, or `proofPreview`.

### Image-optional item fields

| Recipe | Field |
| ------ | ----- |
| studioPortfolio | `featuredWork.items[].image` |
| productBrand | `featuredProducts.items[].image` |
| personalBrand | `featured.items[].image` |

When `image` omitted, component renders placeholder slot text — no build failure.

---

## CTA Pattern

| Convention | Detail |
| ---------- | ------ |
| **Primary target** | `/contact` for hero and closing CTA bands |
| **Secondary targets** | `/services`, `/gallery`, `/about`, `/faq` — recipe-dependent |
| **Contact delivery** | **Not configured** — valid POST returns 501 `CONTACT_DELIVERY_NOT_CONFIGURED` |
| **No provider implied** | CTAs must not imply booking, newsletter, ecommerce, or form delivery is live |
| **Href must exist** | Client forks should only link to routes that exist in the fork |

Inline section CTAs (`ctaHref`/`ctaLabel` on story/intro/solution) are optional and use the same honesty rules.

---

## Placeholder / Proof Pattern

| Rule | Detail |
| ---- | ------ |
| **No fake testimonials** | Starter uses "pending", "proof slot", "review — pending" labels |
| **No fake credentials** | personalBrand credibility slots are generic — no invented certifications or metrics |
| **No fake metrics** | No follower counts, revenue, years-of-experience unless client-approved |
| **Visibly provisional** | Placeholders must be replaced or explicitly documented before launch |
| **Attribution honesty** | `attribution` field must not impersonate real people |

---

## Asset Sensitivity Pattern

| Recipe | Asset urgency |
| ------ | ------------- |
| **studioPortfolio** | Strong portfolio/featured-work visuals strongly recommended |
| **productBrand** | Product/category photography strongly recommended |
| **personalBrand** | Headshot/portrait + featured-work visuals when personality-forward |
| **landingPage** | One strong hero/offer visual strongly recommended |
| **localBusiness** | Location/storefront imagery helpful; can launch with copy-first quick info |
| **serviceBusiness** | Can often launch with fewer visuals; trust/services copy carries weight |

See [`asset-starter-pack.md`](asset-starter-pack.md).

---

## Current Risks

Likely manual adoption mistakes:

| Risk | Example |
| ---- | ------- |
| **Wrong recipe/content pairing** | `LandingPageHomepage` with `service-business-home.content.ts` — TypeScript may catch via `satisfies` mismatch if wrong object passed |
| **Missing required hero** | Omitting `hero` breaks types; partial hero missing `title`/`subtitle` fails guards/display |
| **Generic placeholder left in draft** | "Client review — pending" visible at launch |
| **CTA implies unavailable feature** | "Book now" when no booking provider exists |
| **Proof looks real** | Placeholder quotes styled like finished testimonials |
| **Image path without file** | `image.src` pointing to missing `public/` asset |
| **Editing component not content** | Client copy in recipe `.tsx` instead of `src/content/` |
| **Route confusion** | Using `/recipes/*` URLs in client production nav |
| **Sparse section with required subfields** | `servicesPreview` with items but missing `viewAllHref`/`viewAllLabel` — TypeScript error |
| **Empty array vs omit** | Both hide section; inconsistent fork documentation |

---

## Recommendations

1. **Keep manual adoption** — use [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) + this audit
2. **Match component to content file** — one recipe ID → one `*-home.content.ts` → one `*Homepage` component
3. **Use `satisfies`** — keep `satisfies XHomeContent` on content exports in client forks
4. **Run manual validation** — [`recipe-validation-strategy.md`](recipe-validation-strategy.md) checklist + local preview + visual QA
5. **Defer programmatic validation** — until repeated fork friction or pre-switching evidence
6. **Defer config-selected switching** — until contracts stabilize and validation strategy is implemented

---

*Recipe content contract audit version: Sprint 042.*
