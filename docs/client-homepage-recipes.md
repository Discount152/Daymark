# Client Homepage Recipes

Reusable client-facing homepage compositions for AtlasFront client forks.

Related: [`client-style-direction-intake.md`](client-style-direction-intake.md) (plain-language goals → recipe hint), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md), [`homepage-template-strategy.md`](homepage-template-strategy.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md), [`customization-map.md`](customization-map.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`public-usage-matrix.md`](public-usage-matrix.md).

Sprint 043 — recipe preview index at `/recipes`; Sprint 042 — content contract audit + validation strategy; Sprint 041 — adoption guide; Sprint 040 — `personalBrand` recipe; Sprint 039 — `landingPage` recipe; Sprint 038 — `productBrand` recipe; Sprint 036 — `localBusiness` recipe; Sprint 035 — `studioPortfolio` recipe; Sprint 031 — optional feature slots; **not a full template engine**.

---

## Preview Routes

**Recipe preview index:** `/recipes` — browse all six homepage recipes, compare rhythms, and open individual preview routes. Framework/reference only; excluded from sitemap and primary nav.

Client homepage recipes can be previewed locally in AtlasFront main:

| Recipe | URL | Route file |
| ------ | --- | ---------- |
| **serviceBusiness** | `/recipes/service-business` | `src/app/recipes/service-business/page.tsx` |
| **studioPortfolio** | `/recipes/studio-portfolio` | `src/app/recipes/studio-portfolio/page.tsx` |
| **localBusiness** | `/recipes/local-business` | `src/app/recipes/local-business/page.tsx` |
| **productBrand** | `/recipes/product-brand` | `src/app/recipes/product-brand/page.tsx` |
| **landingPage** | `/recipes/landing-page` | `src/app/recipes/landing-page/page.tsx` |
| **personalBrand** | `/recipes/personal-brand` | `src/app/recipes/personal-brand/page.tsx` |

| Detail | Value |
| ------ | ----- |
| Index route | `/recipes` — `src/app/recipes/page.tsx` + `src/content/pages/recipes-index.content.ts` |
| Purpose | Framework/reference inspection only |
| Sitemap | **Excluded** — not in `STATIC_PATHS` in `src/app/sitemap.ts` |
| Primary nav | **Not linked** — direct URL access only |

These routes are **not** client sites or production homepages. The upstream **`/` homepage remains the framework/reference homepage**.

To view locally: `pnpm dev`, then open `http://localhost:3000/recipes` for the index, or e.g. `http://localhost:3000/recipes/service-business`, `http://localhost:3000/recipes/studio-portfolio`, `http://localhost:3000/recipes/local-business`, `http://localhost:3000/recipes/product-brand`, `http://localhost:3000/recipes/landing-page`, or `http://localhost:3000/recipes/personal-brand` (adjust port if needed).

Client forks use a recipe by importing the component and content into their own `src/app/page.tsx` — see [How to use in a client fork](#how-to-use-in-a-client-fork) below. For **which recipe to choose** and the **manual adoption workflow**, use [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md).

---

## Purpose

This doc tracks **optional homepage recipes** — composable page layouts built from Core/section primitives and content modules.

It makes clear:

- Recipes are **not** a full template engine, registry, or CLI output.
- Recipes are **optional building blocks** for client forks.
- The upstream **`/` homepage remains the framework/reference homepage** — not replaced by client recipes.
- Client forks may **swap** `src/app/page.tsx` to use a recipe when appropriate.
- Future **feature-slot** and **visual preset** direction is documented in [`recipe-variant-strategy.md`](recipe-variant-strategy.md) — **not implemented yet**.
- Recipe **content contracts** and **validation gates** are documented in [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) and [`recipe-validation-strategy.md`](recipe-validation-strategy.md) — manual TypeScript, preview, and local QA today; no runtime validation helpers yet.

---

## Recipe variation model (Sprint 103)

Recipes are **starting points**, not client-ready sites. **Logo swap alone is insufficient.**

| Fact | Detail |
| ---- | ------ |
| Variation metadata | `src/components/recipes/homepage/recipe-variation.ts` — section order, levers, minimum variation, no-clone anti-patterns |
| Discovery UI | `/recipes` index — compares rhythms and guardrails |
| Shared Core | `HeroSection`, sometimes `PrinciplesSection` or `MarketingCtaSection` — identity comes from preset + copy + slot omission + assets |
| Client-ready identity | Requires visual preset, rewritten copy, section choices, real assets, and differentiated supporting pages |

**No-clone rule:** Same framework quality system. Different client visual identity.

**Not implemented:** config-selected recipe switching, runtime registry, CMS recipe editing, visual builder, ecommerce checkout, booking.

---

## Current Recipes

| Recipe | Status | Best for | Route / usage | Notes |
| ------ | ------ | -------- | ------------- | ----- |
| **frameworkReference** | Existing | AtlasFront reference site | `/` — `src/app/page.tsx` + `home.content.ts` | Module roadmap; not default client homepage |
| **serviceBusiness** | Implemented (Sprint 029) | Local/service businesses — service-led rhythm | `/recipes/service-business` preview + component import for client forks | Preview route Sprint 030; optional slots Sprint 031 |
| **studioPortfolio** | Implemented (Sprint 035) | Visual/portfolio-led studios — gallery-forward rhythm | `/recipes/studio-portfolio` preview + component import for client forks | Preview route Sprint 035; optional slots via content omission |
| **localBusiness** | Implemented (Sprint 036) | Location/contact-forward local shops — hours, visit, trust | `/recipes/local-business` preview + component import for client forks | Preview route Sprint 036; optional slots via content omission |
| **productBrand** | Implemented (Sprint 038) | Product/catalog-forward brands — featured products, categories, brand story | `/recipes/product-brand` preview + component import for client forks | Preview route Sprint 038; optional slots via content omission; **not ecommerce** — no cart/checkout |
| **landingPage** | Implemented (Sprint 039) | Single-offer conversion — campaigns, launches, lead-generation | `/recipes/landing-page` preview + component import for client forks | Preview route Sprint 039; optional slots via content omission; **not marketing automation** — no analytics, A/B testing, or funnel tooling |
| **personalBrand** | Implemented (Sprint 040) | Individual/personality-led — consultants, coaches, creators, freelancers | `/recipes/personal-brand` preview + component import for client forks | Preview route Sprint 040; optional slots via content omission; **not blog/newsletter/course/membership/booking** — no provider delivery or social automation |

---

## serviceBusiness Recipe

### Purpose

A client-facing homepage rhythm for local/service businesses: detailers, trades, salons, consultants, studios, fitness/coaching, small agencies, and similar providers.

Generic starter copy — **not** tied to one client brand.

### Intended clients

- Auto detailers, repair shops, salons, consultants, trades, studios, coaching/fitness, small agencies, local professional services

### Sections (in order)

1. Service-focused hero (optional primary/secondary CTAs)
2. Trust/value cards (`PrinciplesSection`)
3. Services preview (content-driven cards)
4. Process / how-it-works
5. Testimonials preview (placeholder slots)
6. Contact CTA (`MarketingCtaSection` → `/contact`)

### Optional feature slots

The `serviceBusiness` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Value props | `valueProps` | Omit key or use empty `items` — section not rendered |
| Services preview | `servicesPreview` | Omit key or use empty `items` — section not rendered |
| Process | `process` | Omit key or use empty `steps` — section not rendered |
| Testimonials preview | `testimonialsPreview` | Omit key or use empty `items` — section not rendered |
| Contact CTA | `cta` | Omit key — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `service-business-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + services + CTA only:

```typescript
export const serviceBusinessHomeContent = {
  hero: { /* ... */ },
  servicesPreview: { /* ... */ },
  cta: { /* ... */ },
} satisfies ServiceBusinessHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/service-business`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/service-business-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/service-business-homepage.types.ts` | Content/props types |
| `src/content/pages/service-business-home.content.ts` | Generic starter copy |
| `src/app/recipes/service-business/page.tsx` | Framework/reference preview route (Sprint 030) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/service-business-home.content.ts` with client copy, services, and real testimonials.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { ServiceBusinessHomepage } from "@/components/recipes/homepage/service-business-homepage";
import { serviceBusinessHomeContent } from "@/content/pages/service-business-home.content";

export default function HomePage() {
  return <ServiceBusinessHomepage content={serviceBusinessHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only** (Sprint 031)
- No visual preset switching yet — client styling via `globals.css` only
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## studioPortfolio Recipe

### Purpose


Generic starter copy — **not** tied to one client brand. Leads with work and studio identity rather than a service-catalog rhythm.

### Intended clients

- Tattoo artists, photographers, salons, design studios, illustrators, visual creatives, portfolio-forward service businesses

### Sections (in order)

1. Visual/portfolio hero (optional primary/secondary CTAs in band below hero)
2. Featured work grid (portfolio slots; optional images per item)
3. Specialties / service lines (content-driven cards)
4. Studio intro (story/team context band)
5. Process / how inquiries work
6. Testimonials preview (placeholder slots)
7. Contact CTA (`MarketingCtaSection` → `/contact`)

### Optional feature slots

The `studioPortfolio` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Featured work | `featuredWork` | Omit key or use empty `items` — section not rendered |
| Specialties | `specialties` | Omit key or use empty `items` — section not rendered |
| Studio intro | `studioIntro` | Omit key or omit `title`/`body` — section not rendered |
| Process | `process` | Omit key or use empty `steps` — section not rendered |
| Testimonials preview | `testimonialsPreview` | Omit key or use empty `items` — section not rendered |
| Contact CTA | `cta` | Omit key or omit required CTA fields — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `studio-portfolio-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + featured work + CTA only:

```typescript
export const studioPortfolioHomeContent = {
  hero: { /* ... */ },
  featuredWork: { /* ... */ },
  cta: { /* ... */ },
} satisfies StudioPortfolioHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/studio-portfolio`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/studio-portfolio-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/studio-portfolio-homepage.types.ts` | Content/props types |
| `src/content/pages/studio-portfolio-home.content.ts` | Generic starter copy |
| `src/app/recipes/studio-portfolio/page.tsx` | Framework/reference preview route (Sprint 035) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/studio-portfolio-home.content.ts` with client copy, featured work, specialties, and real testimonials.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { StudioPortfolioHomepage } from "@/components/recipes/homepage/studio-portfolio-homepage";
import { studioPortfolioHomeContent } from "@/content/pages/studio-portfolio-home.content";

export default function HomePage() {
  return <StudioPortfolioHomepage content={studioPortfolioHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only**
- No visual preset switching yet — client styling via `globals.css` only (C2 preset files deferred)
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Featured work images are **optional** — placeholder slots render when `image` is omitted
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## localBusiness Recipe

### Purpose

A client-facing homepage rhythm for **location/contact-forward local businesses**: retail shops, cafés, salons with a storefront, repair shops, and similar businesses where visit logistics and trust matter as much as services.

Generic starter copy — **not** tied to one client brand. Leads with location, hours, and visit context rather than a service catalog or portfolio grid.

### Intended clients

- Retail shops, cafés, bakeries, salons with walk-in traffic, repair shops, local studios with a physical location, neighborhood service businesses

### Sections (in order)

1. Location-forward hero (optional primary/secondary CTAs)
2. Quick info band (hours, address, contact shortcuts)
3. Offerings / services preview (content-driven cards)
4. Trust points (local proof, credentials, community signals)
5. Visit process (how to book, walk in, or inquire)
6. Reviews preview (placeholder slots)
7. Location CTA (`MarketingCtaSection` → `/contact` or map/directions emphasis)

### Optional feature slots

The `localBusiness` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Quick info | `quickInfo` | Omit key or omit required fields — section not rendered |
| Offerings | `offerings` | Omit key or use empty `items` — section not rendered |
| Trust points | `trustPoints` | Omit key or use empty `items` — section not rendered |
| Visit process | `visitProcess` | Omit key or use empty `steps` — section not rendered |
| Reviews preview | `reviewsPreview` | Omit key or use empty `items` — section not rendered |
| Location CTA | `locationCta` | Omit key or omit required CTA fields — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `local-business-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + quick info + location CTA only:

```typescript
export const localBusinessHomeContent = {
  hero: { /* ... */ },
  quickInfo: { /* ... */ },
  locationCta: { /* ... */ },
} satisfies LocalBusinessHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/local-business`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/local-business-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/local-business-homepage.types.ts` | Content/props types |
| `src/content/pages/local-business-home.content.ts` | Generic starter copy |
| `src/app/recipes/local-business/page.tsx` | Framework/reference preview route (Sprint 036) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/local-business-home.content.ts` with client copy, hours, offerings, and real reviews.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { LocalBusinessHomepage } from "@/components/recipes/homepage/local-business-homepage";
import { localBusinessHomeContent } from "@/content/pages/local-business-home.content";

export default function HomePage() {
  return <LocalBusinessHomepage content={localBusinessHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only**
- No visual preset switching yet — client styling via `globals.css` only
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## productBrand Recipe

### Purpose

A client-facing homepage rhythm for **product/catalog-forward brands**: makers, specialty goods businesses, catalog brands, and similar businesses that need to introduce what they make, why it matters, and how customers can inquire — **without** cart, checkout, or inventory in Core.

Generic starter copy — **not** tied to one client brand. Leads with products, categories, and brand story rather than a service catalog, portfolio grid, or location band.

### Intended clients

- Makers, specialty goods brands, catalog businesses, wholesale/retail product lines, artisan product brands, DTC brands that need inquiry-first marketing (not in-app checkout)

### Sections (in order)

1. Product-focused hero (optional primary/secondary CTAs in band below hero)
2. Featured products grid (optional images per item; placeholder slots when `image` omitted)
3. Product categories (content-driven cards with links)
4. Brand story (narrative band with optional CTA)
5. Benefits (`PrinciplesSection` — why customers choose the brand)
6. Proof preview (quote/review placeholder slots)
7. Buying/inquiry CTA (`MarketingCtaSection` → `/contact` or inquiry paths — **not** checkout)

### Optional feature slots

The `productBrand` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Featured products | `featuredProducts` | Omit key or use empty `items` — section not rendered |
| Categories | `categories` | Omit key or use empty `items` — section not rendered |
| Brand story | `brandStory` | Omit key or omit `title`/`body` — section not rendered |
| Benefits | `benefits` | Omit key or use empty `items` — section not rendered |
| Proof preview | `proofPreview` | Omit key or use empty `items` — section not rendered |
| Buying/inquiry CTA | `buyingCta` | Omit key or omit required CTA fields — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `product-brand-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

**This is not ecommerce.** No cart, checkout, inventory, or payment flows in Core. CTAs should honestly route to contact, stockist info, or external shop links the client configures.

Example — hero + featured products + buying CTA only:

```typescript
export const productBrandHomeContent = {
  hero: { /* ... */ },
  featuredProducts: { /* ... */ },
  buyingCta: { /* ... */ },
} satisfies ProductBrandHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/product-brand`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/product-brand-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/product-brand-homepage.types.ts` | Content/props types |
| `src/content/pages/product-brand-home.content.ts` | Generic starter copy |
| `src/app/recipes/product-brand/page.tsx` | Framework/reference preview route (Sprint 038) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/product-brand-home.content.ts` with client copy, product slots, categories, and real proof quotes.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { ProductBrandHomepage } from "@/components/recipes/homepage/product-brand-homepage";
import { productBrandHomeContent } from "@/content/pages/product-brand-home.content";

export default function HomePage() {
  return <ProductBrandHomepage content={productBrandHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- **Not ecommerce** — no cart, checkout, inventory, or payment in Core
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only**
- No visual preset switching yet — client styling via `globals.css` only
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Featured product images are **optional** — placeholder slots render when `image` is omitted
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## landingPage Recipe

### Purpose

A client-facing homepage rhythm for **single-offer conversion pages**: campaigns, launches, lead-generation, and focused marketing homepages where one clear offer and one primary next step matter most.

Generic starter copy — **not** tied to one client brand. Leads with conversion hero, problem/solution framing, and proof/FAQ support rather than a service catalog, portfolio grid, location band, or product grid.

**This is not marketing automation.** No analytics, A/B testing, funnel tooling, or provider delivery in Core. CTAs route to `/contact` honestly — form delivery must be configured before public launch.

**This is not ecommerce or booking.** No cart, checkout, inventory, scheduling, or provider integration in Core.

### Intended clients

- Campaign landing pages, product launches, lead-generation offers, single-service promotions, event registrations, inquiry-first offers, focused marketing homepages

### Sections (in order)

1. Conversion-focused hero (optional primary/secondary CTAs in band below hero)
2. Problem / need band (plain-language framing)
3. Solution / offer band (value proposition with optional inline CTA)
4. Benefits (`PrinciplesSection` — why the offer helps)
5. Proof preview (quote/review placeholder slots)
6. FAQ preview (top questions with optional link to `/faq`)
7. Closing CTA (`MarketingCtaSection` → `/contact` or inquiry paths — **not** checkout or booking)

### Optional feature slots

The `landingPage` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Problem | `problem` | Omit key or omit `title`/`body` — section not rendered |
| Solution / offer | `solution` | Omit key or omit `title`/`body` — section not rendered |
| Benefits | `benefits` | Omit key or use empty `items` — section not rendered |
| Proof preview | `proofPreview` | Omit key or use empty `items` — section not rendered |
| FAQ preview | `faqPreview` | Omit key or use empty `items` — section not rendered |
| Closing CTA | `cta` | Omit key or omit required CTA fields — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `landing-page-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + solution + CTA only:

```typescript
export const landingPageHomeContent = {
  hero: { /* ... */ },
  solution: { /* ... */ },
  cta: { /* ... */ },
} satisfies LandingPageHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/landing-page`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/landing-page-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/landing-page-homepage.types.ts` | Content/props types |
| `src/content/pages/landing-page-home.content.ts` | Generic starter copy |
| `src/app/recipes/landing-page/page.tsx` | Framework/reference preview route (Sprint 039) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/landing-page-home.content.ts` with client copy, offer details, real proof quotes, and FAQ answers.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { LandingPageHomepage } from "@/components/recipes/homepage/landing-page-homepage";
import { landingPageHomeContent } from "@/content/pages/landing-page-home.content";

export default function HomePage() {
  return <LandingPageHomepage content={landingPageHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- **Not marketing automation** — no analytics, A/B testing, funnel tooling, or provider delivery in Core
- **Not ecommerce or booking** — no cart, checkout, inventory, scheduling, or provider integration in Core
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only**
- No visual preset switching yet — client styling via `globals.css` only
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Proof and FAQ slots use **placeholder copy** — replace with client-approved content before launch
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## personalBrand Recipe

### Purpose

A client-facing homepage rhythm for **individual/personality-led professionals**: consultants, coaches, creators, freelancers, speakers, and similar independent practitioners who need to introduce who they are, what they help people do, and why visitors should start a conversation.

Generic starter copy — **not** tied to one client brand. Leads with personal identity, credibility, and offers rather than a service catalog, portfolio grid, location band, product grid, or single-offer conversion funnel.

**This is not blog, newsletter, course, membership, booking, or social automation.** No content publishing, list signup, LMS, membership portal, scheduling, or follower/social metrics in Core. CTAs route to `/contact` honestly — form delivery must be configured before public launch.

**Do not use fake credentials, testimonials, follower counts, or guaranteed outcomes.** Replace placeholder slots with client-approved proof only.

### Intended clients

- Consultants, coaches, creators, freelancers, speakers, independent professionals, solo practitioners, personality-led service providers

### Sections (in order)

1. Personal/personality hero (optional primary/secondary CTAs in band below hero)
2. Credibility / trust markers (content-driven cards — generic "Credibility slot" placeholders)
3. Offers / what I do (content-driven cards — generic "Offer slot" placeholders)
4. Story / about band (personal or founder narrative)
5. Featured work and appearances (optional images per item; placeholder slots when `image` omitted)
6. Proof preview (quote/review placeholder slots — e.g. "Client review — pending")
7. Closing CTA (`MarketingCtaSection` → `/contact` or inquiry paths — **not** booking or newsletter signup)

### Optional feature slots

The `personalBrand` recipe supports **content-driven optional sections**. Only **`hero` is required**.

| Slot | Content key | Omission behavior |
| ---- | ----------- | ----------------- |
| Credibility | `credibility` | Omit key or use empty `items` — section not rendered |
| Offers | `offers` | Omit key or use empty `items` — section not rendered |
| Story | `story` | Omit key or omit `title`/`body` — section not rendered |
| Featured work | `featured` | Omit key or use empty `items` — section not rendered |
| Proof preview | `proofPreview` | Omit key or use empty `items` — section not rendered |
| Closing CTA | `cta` | Omit key or omit required CTA fields — band not rendered |

**This is not a runtime feature switcher.** Client forks omit sections by editing `personal-brand-home.content.ts` (or passing a slimmer content object) — no config flags or global registry.

Example — hero + offers + CTA only:

```typescript
export const personalBrandHomeContent = {
  hero: { /* ... */ },
  offers: { /* ... */ },
  cta: { /* ... */ },
} satisfies PersonalBrandHomeContent;
```

The upstream preview route keeps **full** generic content so all sections remain visible at `/recipes/personal-brand`.

### Files

| File | Role |
| ---- | ---- |
| `src/components/recipes/homepage/personal-brand-homepage.tsx` | Recipe component |
| `src/components/recipes/homepage/personal-brand-homepage.types.ts` | Content/props types |
| `src/content/pages/personal-brand-home.content.ts` | Generic starter copy |
| `src/app/recipes/personal-brand/page.tsx` | Framework/reference preview route (Sprint 040) |

### How to use in a client fork

1. Copy or keep the recipe files in the client repo (they ship in AtlasFront main).
2. Customize `src/content/pages/personal-brand-home.content.ts` with client copy, real credibility markers, offers, story, featured work, and approved proof quotes.
3. Replace `src/app/page.tsx` in the **client copy** (not AtlasFront main) to render the recipe:

```tsx
import { PersonalBrandHomepage } from "@/components/recipes/homepage/personal-brand-homepage";
import { personalBrandHomeContent } from "@/content/pages/personal-brand-home.content";

export default function HomePage() {
  return <PersonalBrandHomepage content={personalBrandHomeContent} />;
}
```

4. Run [`local-preview-checklist.md`](local-preview-checklist.md) — confirm the site no longer reads like the framework reference homepage unless intentional.
5. Document whether further layout changes are one-off or candidates for a new recipe ([`homepage-template-strategy.md`](homepage-template-strategy.md)).

**Upstream AtlasFront main:** keep `/` as the framework reference homepage. Do not replace it in main unless product direction explicitly changes.

### Limitations

- Preview route is for **inspection only** — not a substitute for client fork homepage adoption
- **Not blog/newsletter/course/membership/booking** — no content publishing, list signup, LMS, membership portal, or scheduling in Core
- **Not social automation** — no follower counts, social metrics, or guaranteed outcomes in starter copy
- No recipe registry or `homepageTemplate` config key yet
- No config-selected template switching
- No feature-slot toggles via config yet — **content-driven omission only**
- No visual preset switching yet — client styling via `globals.css` only
- No generator/CLI scaffold
- No CMS integration
- No automatic route swapping in upstream main
- Featured work images are **optional** — placeholder slots render when `image` is omitted
- Proof slots use **placeholder copy** — replace with client-approved reviews before launch; do not invent credentials or testimonials
- Contact delivery still **501 stub** — CTA links to `/contact` honestly
- Recipe API is **evolving** — not a stable published package export

---

## Recipe comparison (serviceBusiness vs studioPortfolio vs localBusiness vs productBrand vs landingPage vs personalBrand)

| Aspect | **serviceBusiness** | **studioPortfolio** | **localBusiness** | **productBrand** | **landingPage** | **personalBrand** |
| ------ | ------------------- | ------------------- | ----------------- | ---------------- | --------------- | ------------------- |
| **Lead emphasis** | Service-led — trust, services, process | Portfolio-led — featured work, studio identity | Location/contact-forward — hours, visit, local trust | Product/category/brand-story — featured products, categories, narrative | Single-offer conversion — one clear offer, one primary next step | Individual/personality-led — who you are, credibility, offers, story |
| **Best for** | Trades, consultants, local professional services | Artists, salons, photographers, design studios | Retail shops, cafés, walk-in salons, neighborhood businesses | Makers, catalog brands, specialty goods, inquiry-first product brands | Campaigns, launches, lead-generation, single-offer promotions | Consultants, coaches, creators, freelancers, solo practitioners |
| **Distinct sections** | `valueProps`, `servicesPreview` | `featuredWork`, `specialties`, `studioIntro` | `quickInfo`, `offerings`, `trustPoints`, `visitProcess`, `locationCta` | `featuredProducts`, `categories`, `brandStory`, `benefits`, `proofPreview`, `buyingCta` | `problem`, `solution`, `benefits`, `proofPreview`, `faqPreview`, `cta` | `credibility`, `offers`, `story`, `featured`, `proofPreview`, `cta` |
| **Shared sections** | `hero`, `process`, `testimonialsPreview`, `cta` | `hero`, `process`, `testimonialsPreview`, `cta` | `hero`, `reviewsPreview` | `hero` | `hero` | `hero` |
| **Preview route** | `/recipes/service-business` | `/recipes/studio-portfolio` | `/recipes/local-business` | `/recipes/product-brand` | `/recipes/landing-page` | `/recipes/personal-brand` |
| **Content file** | `service-business-home.content.ts` | `studio-portfolio-home.content.ts` | `local-business-home.content.ts` | `product-brand-home.content.ts` | `landing-page-home.content.ts` | `personal-brand-home.content.ts` |
| **Component** | `ServiceBusinessHomepage` | `StudioPortfolioHomepage` | `LocalBusinessHomepage` | `ProductBrandHomepage` | `LandingPageHomepage` | `PersonalBrandHomepage` |
| **Ecommerce** | No | No | No | **No** — inquiry/contact only; no cart/checkout | **No** — inquiry/contact only; no cart/checkout | **No** — inquiry/contact only; no cart/checkout |
| **Marketing automation** | No | No | No | No | **No** — no analytics, A/B testing, or funnel tooling | **No** — no blog/newsletter/course/membership/booking/social automation |

Choose **serviceBusiness** when the client homepage should lead with services and trust/value props. Choose **studioPortfolio** when the client homepage should lead with portfolio work and studio personality. Choose **localBusiness** when the client homepage should lead with location, hours, and visit/contact logistics. Choose **productBrand** when the client homepage should lead with products, categories, and brand story — without online checkout in Core. Choose **landingPage** when the client homepage should lead with a single offer and conversion path — without marketing automation in Core. Choose **personalBrand** when the client homepage should lead with an individual's identity, credibility, and personality — without blog, newsletter, course, membership, booking, or social automation in Core.

---

## Future Candidates (not automatic)

| Recipe | Notes |
| ------ | ----- |
| **Visual presets** | Token/aesthetic bundles — see [`recipe-variant-strategy.md`](recipe-variant-strategy.md); C2 preset files deferred |
| **Feature-slot controls** | Optional section toggles within recipes |
| **Config-selected recipe switch** | `homepage.recipe` in config — Stage D |
| **Motion / interactive sections** | Optional animation or interactive bands — not automatic |

Select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) when a real client need appears.

---

## Review Triggers

Revisit when:

- A client fork needs a seventh recipe pattern
- Repeated manual `page.tsx` edits suggest config-selected recipes (Stage 4)
- Public usage matrix or Core boundaries change
- Generator/CLI or package extraction is planned

---

*Client homepage recipes version: Sprint 042.*
