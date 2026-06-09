# Layout Composition Roadmap

Tracks how AtlasFront evolves from **one reference homepage composition** toward **multiple reusable layout recipes**.

Related: [`homepage-template-strategy.md`](homepage-template-strategy.md), [`framework-roadmap.md`](framework-roadmap.md), [`core-api.md`](core-api.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`feature-module-contract.md`](feature-module-contract.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md), [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md).

Sprint 028 — roadmap only; **no recipes implemented**.

---

## Purpose

AtlasFront today ships **one primary homepage composition** in `src/app/page.tsx`. That composition is correct for the **framework reference site** but should not be the implicit default for every client.

This roadmap defines **composition layers**, **roadmap stages**, and **implementation rules** for future homepage recipes without building a template engine yet.

---

## Current State

| Fact | Detail |
| ---- | ------ |
| Primary homepage | Single composition in `src/app/page.tsx` |
| Classification | **Framework / reference homepage** — see [`homepage-template-strategy.md`](homepage-template-strategy.md) |
| Client customization today | Content/config/assets swap easily; **deeper layout change** may require client-copy route composition |
| Reference-specific section | `PlannedModulesSection` — roadmap demo; not for default client homepages |
| Inner pages | Mostly `PageHeroSection` + feature content — more uniform and client-adaptable |

---

## Composition Layers

Bottom → top:

### 1. Core primitives

Examples: `Button`, `Card`, `Badge`, `Label`, `Input`, `Textarea`, `FormMessage`, `cn`

**Role:** Stable UI building blocks — see [`core-api-stability-review.md`](core-api-stability-review.md).

### 2. Layout shell

Examples: `Container`, `Section`, `SiteHeader`, `SiteFooter`, `src/app/layout.tsx`

**Role:** Page width, vertical rhythm, global chrome. Header/footer receive props from layout (Sprint 018).

### 3. Section components

Examples:

| Component | Typical use |
| --------- | ----------- |
| `HeroSection` | Homepage hero band |
| `PageHeroSection` | Inner marketing pages |
| `PrinciplesSection` | Three-up value/cards |
| `MarketingCtaSection` | Conversion band |
| `PlannedModulesSection` | **Reference homepage only** |
| `NextStepsSection` | Closing band (reference or client CTA) |

**Role:** Composable marketing blocks — props-driven, content supplied by route or content modules.

### 4. Feature components

Examples: `GalleryGrid`, `GalleryCard`, `ContactForm`, service list helpers via `getServices()`

**Role:** Feature-owned UI + data getters — see [`feature-module-contract.md`](feature-module-contract.md).

### 5. Page recipes

Homepage compositions — ordered section + content bindings:

- `frameworkReferenceHomepage` — **`/` in upstream main** (`src/app/page.tsx`)
- `serviceBusinessHomepage` — **implemented Sprint 029** — `ServiceBusinessHomepage` component; see [`client-homepage-recipes.md`](client-homepage-recipes.md)
- `studioPortfolioHomepage` — **implemented Sprint 035** — `StudioPortfolioHomepage` component; see [`client-homepage-recipes.md`](client-homepage-recipes.md)
- `localBusinessHomepage` — **implemented Sprint 036** — `LocalBusinessHomepage` component; see [`client-homepage-recipes.md`](client-homepage-recipes.md)
- `productBrandHomepage` — **implemented Sprint 038** — `ProductBrandHomepage` component; see [`client-homepage-recipes.md`](client-homepage-recipes.md)
- `landingPageHomepage` — **implemented Sprint 039** — `LandingPageHomepage` component; see [`client-homepage-recipes.md`](client-homepage-recipes.md)
- `personalBrandHomepage` — **implemented Sprint 040** — `PersonalBrandHomepage` component; see [`client-homepage-recipes.md`](client-homepage-recipes.md)
- (future seventh recipe) — deferred until repeated need

Recipes are **not** a template engine — client forks import component + content explicitly. **`serviceBusiness`**, **`studioPortfolio`**, **`localBusiness`**, **`productBrand`**, **`landingPage`**, and **`personalBrand`** support optional slots by omitting content keys (Sprint 031 / Sprint 035 / Sprint 036 / Sprint 038 / Sprint 039 / Sprint 040).

---

## Current Section Suitability Matrix

Based on `src/app/page.tsx` and [`public-usage-matrix.md`](public-usage-matrix.md):

| Component / section | Layer | Current classification | Reusable for client sites? | Notes |
| ------------------- | ----- | ---------------------- | -------------------------- | ----- |
| `HeroSection` | Section | Stable Core pattern | **Yes** — with client content | Homepage-only hero; not `PageHeroSection` |
| `PrinciplesSection` | Section | Stable Core pattern | **Yes** — repurpose as value/trust cards | Three-item grid |
| `PlannedModulesSection` | Section | **Starter/reference-specific** | **No** (default client homepage) | Shows `featuresConfig` reserved modules |
| `NextStepsSection` | Section | Stable Core pattern | **Partial** — component yes, current copy no | Works as generic closing band with client copy |
| Services preview (in planned modules) | Route wiring | Reference demo | **No** as wired today | Use dedicated services preview section in future recipes |
| `PageHeroSection` | Section | Stable Core | **Yes** | Inner pages — already client-adaptable |
| `MarketingCtaSection` | Section | Stable Core | **Yes** | Used on about, team, FAQ, etc. |
| `GalleryGrid` / `GalleryCard` | Feature | Stable feature UI | **Yes** | Natural fit for `studioPortfolio` recipe |
| `ContactForm` | Feature | Stable feature UI | **Yes** | CTA destinations on any recipe |

**Important:** `PlannedModulesSection` remains **reference-specific by design**. Do not promote it to default client homepage without explicit product decision.

---

## Roadmap Stages

| Stage | Name | Status |
| ----- | ---- | ------ |
| **0** | One reference homepage composition | **Current** |
| **1** | Document strategy | **Done** — Sprint 028 |
| **2** | Client starter homepage candidate | **Done** — Sprint 029 — `serviceBusiness` recipe |
| **2b** | Recipe preview route | **Done** — Sprint 030 — `/recipes/service-business` |
| **2c** | Content-driven optional slots | **Done** — Sprint 031 — `serviceBusiness` optional sections via content |
| **C0** | Visual preset strategy | **Done** — Sprint 032 |
| **C1** | Manual preset adoption | **Done** — Sprint 033 — [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) |
| **3** | Two or three homepage recipes | **Done** — Sprint 036 — `serviceBusiness`, `studioPortfolio`, `localBusiness` (three manual recipes) |
| **3b** | Fourth homepage recipe | **Done** — Sprint 038 — `productBrand` (product/category/brand-story; not ecommerce) |
| **3c** | Fifth homepage recipe | **Done** — Sprint 039 — `landingPage` (single-offer conversion; not marketing automation) |
| **3d** | Sixth homepage recipe | **Done** — Sprint 040 — `personalBrand` (individual/personality-led; not blog/newsletter/booking) — completes current recipe family |
| **3e** | Recipe adoption guide | **Done** — Sprint 041 — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) — manual selection and fork adoption |
| **3f** | Recipe content contract audit | **Done** — Sprint 042 — [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) — per-recipe content shape audit |
| **3g** | Recipe/content validation strategy | **Done** — Sprint 042 — [`recipe-validation-strategy.md`](recipe-validation-strategy.md) — manual TypeScript/preview/local QA gates; no runtime helpers yet |
| **4** | Config-selectable recipes | **Future** — only after repeated manual recipe pain |
| **5** | Generator / CLI integration | **Deferred** |

**Variant strategy (recipes + feature slots + visual presets):** documented in [`recipe-variant-strategy.md`](recipe-variant-strategy.md) and [`visual-preset-strategy.md`](visual-preset-strategy.md) — Stage C0 complete; switching not implemented.

---

## Candidate Layout Recipes

| Recipe | Priority | Why | Implementation risk |
| ------ | -------- | --- | ------------------- |
| **frameworkReference** | N/A (exists) | AtlasFront reference site | — |
| **serviceBusiness** | **Implemented** | Common first client type — service-led | Low–medium — compose existing sections |
| **studioPortfolio** | **Implemented** | Artists, tattoo, salon, photo — portfolio-led | Medium — featured work grid + optional images |
| **localBusiness** | **Implemented** | Location/hours/reviews emphasis | Medium — quick info + visit process bands |
| **productBrand** | **Implemented** | Makers, catalog brands, specialty goods — product-led | Medium — featured product grid + categories; **not ecommerce** |
| **landingPage** | **Implemented** | Single-offer campaigns, launches, lead-generation | Medium — conversion rhythm; **not marketing automation** |
| **personalBrand** | **Implemented** | Consultants, coaches, creators, freelancers — personality-led | Medium — credibility/offers/story rhythm; **not blog/newsletter/booking** |

---

## Rules For Future Implementation

When implementing Stage 2+:

1. **Start with one new client homepage recipe** — likely `serviceBusiness`.
2. **Do not build a giant abstraction first** — explicit section list in route or thin composer.
3. **Keep sections props-driven** — no hardcoded client copy in components.
4. **Keep authored content in `src/content/`** — extend `home.content.ts` or add recipe-specific content modules.
5. **Keep site-wide config in `src/config/`** — template selection belongs here in Stage 4, not before.
6. **Avoid broad barrels** — explicit imports per existing convention.
7. **Avoid new dependencies** unless justified via sprint checklist.
8. **Update** [`public-usage-matrix.md`](public-usage-matrix.md), [`customization-map.md`](customization-map.md), [`client-fork-procedure.md`](client-fork-procedure.md) when recipes ship.
9. **Do not redesign reference homepage** for visual polish when adding client recipes.

---

## What Not To Do Yet

- Full template engine / registry
- Generator / CLI
- CMS / admin / drag-and-drop builder
- Package extraction for layout recipes
- Visual redesign of starter because it “looks plain”
- Fake upstream client demo pages
- Config `homepageTemplate` key without at least one implemented recipe

---

## Recommended Next Implementation Candidate

**Manual adoption dry run (Sprint 044):** Validated — [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md). **serviceBusiness** adopted in scratch copy via single `src/app/page.tsx` swap; lint/typecheck/build and route smoke passed.

**Next (not automatic):** **config-selected homepage recipe strategy**, **runtime recipe/content validation helpers**, or **contact provider selection criteria** — manual adoption remains sufficient per dry run; browse previews at `/recipes`; see [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md).

**Why next:** Six recipes, preview index, adoption guide, contract audit, validation strategy, and a successful adoption dry run exist. Config-selected switching is still deferred until **2+ real forks** show repeated composition friction.

Select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) when a real client or fork documents homepage friction beyond the current six-recipe family.

---

## Review Triggers

Revisit this roadmap:

- Client fork friction on homepage composition
- After first homepage recipe implementation
- Public usage matrix or Core API stability changes
- Package extraction or generator/CLI planning
- Repeated client-copy edits to `src/app/page.tsx` with similar patterns

---

*Layout composition roadmap version: Sprint 044.*
