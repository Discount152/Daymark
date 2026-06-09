# Homepage Recipe Adoption Guide

Help developers **choose** and **manually adopt** the right homepage recipe in an AtlasFront client fork.

Related: [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`client-homepage-recipes.md`](client-homepage-recipes.md), [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`customization-map.md`](customization-map.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`visual-qa-checklist.md`](visual-qa-checklist.md).

Sprint 044 — adoption dry run validated workflow — [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md); Sprint 043 — recipe preview index; Sprint 042 — validation strategy cross-links; Sprint 041 — manual adoption workflow; **not** config-selected recipe switching.

**Source of truth:** Per-recipe content shapes → [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md). Validation gates → [`recipe-validation-strategy.md`](recipe-validation-strategy.md). This guide summarizes adoption steps; do not treat duplicated checklist rows as a second contract spec.

---

## Browse Before You Choose

Start at **`/recipes`** in AtlasFront main (or in a client copy that still ships preview routes) — the recipe preview index lists all six homepage recipes with short descriptions, comparison summary, and links to each preview route. Then return here for selection criteria and manual adoption steps.

**Validated:** Sprint 044 dry run — [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md) — confirmed this workflow with **serviceBusiness** in a scratch copy (single `page.tsx` change).

---

## Purpose

This guide helps developers answer:

- Which homepage recipe should a client fork use?
- How does a client fork manually adopt a recipe for `/`?
- What content, config, assets, and QA steps follow adoption?

Make clear:

- **AtlasFront main** keeps **`/`** as the framework/reference homepage — do not replace it upstream.
- **Client forks** may replace their own **`src/app/page.tsx`** with a recipe component + content.
- Recipes are **optional manual building blocks** — not a template engine, registry, or CLI.
- AtlasFront does **not** yet have config-selected recipe switching, a runtime recipe switcher, or a generator.
- This guide is the **map**, not the machine.

---

## Current Recipe Family

Six client-facing homepage recipes are implemented. Each has a component, content module, and framework preview route.

| Recipe ID | Component | Content file | Preview route (AtlasFront main only) |
| --------- | --------- | ------------ | ------------------------------------ |
| **serviceBusiness** | `ServiceBusinessHomepage` | `src/content/pages/service-business-home.content.ts` | `/recipes/service-business` |
| **studioPortfolio** | `StudioPortfolioHomepage` | `src/content/pages/studio-portfolio-home.content.ts` | `/recipes/studio-portfolio` |
| **localBusiness** | `LocalBusinessHomepage` | `src/content/pages/local-business-home.content.ts` | `/recipes/local-business` |
| **productBrand** | `ProductBrandHomepage` | `src/content/pages/product-brand-home.content.ts` | `/recipes/product-brand` |
| **landingPage** | `LandingPageHomepage` | `src/content/pages/landing-page-home.content.ts` | `/recipes/landing-page` |
| **personalBrand** | `PersonalBrandHomepage` | `src/content/pages/personal-brand-home.content.ts` | `/recipes/personal-brand` |

Preview routes are for **AtlasFront inspection only**. They are excluded from `STATIC_PATHS` in `src/app/sitemap.ts`, not linked in primary nav, and **must not** be copied as client production routes. Client forks adopt the **component + content**, not the `/recipes/*` URL.

The upstream **framework reference** homepage remains at **`/`** — `src/app/page.tsx` + `home.content.ts` (`PlannedModulesSection`, module roadmap rhythm).

---

## Recipe Selection Matrix

| Recipe | Best for | Homepage emphasis | Avoid using when |
| ------ | -------- | ----------------- | ---------------- |
| **serviceBusiness** | Local/professional service providers; consultants; trades; agencies; general service companies | Services, trust/value cards, process, testimonials preview, contact CTA | Portfolio work needs to lead; location/hours are the main story; the site is a single-offer landing page |
| **studioPortfolio** | Artists; studios; salons; photographers; tattoo/beauty/creative businesses; portfolio-led services | Featured work, specialties, studio intro, visual proof, inquiry process | No strong visuals/portfolio assets yet; the site is mainly location/hours-driven |
| **localBusiness** | Shops; cafés; clinics; garages; repair businesses; fitness studios; local offices; walk-in or appointment local businesses | Location, hours, service area, contact, trust, visit/appointment process | Product/catalog story should lead; personal positioning is the main brand |
| **productBrand** | Product brands; makers; specialty goods; catalog businesses; lightweight product showcase sites | Product/category preview, brand story, benefits/use cases, proof, inquiry/buying path | Ecommerce/cart/checkout is required immediately; no product/category assets yet |
| **landingPage** | One offer; campaign; launch; waitlist; lead-generation page; single service offer; downloadable/resource offer | One clear action, problem/solution, benefits, proof, FAQ/objections, CTA | The site needs broad navigation/business overview; many services/products need equal attention |
| **personalBrand** | Consultants; coaches; creators; freelancers; speakers; independent professionals; founder-led services | Personal positioning, credibility, offers, story, featured work/resources, inquiry CTA | The business brand is not person-led; location/hours or catalog browsing matter more |

See [`client-homepage-recipes.md`](client-homepage-recipes.md) for per-recipe section lists, optional slots, and limitations (not ecommerce, not marketing automation, not blog/newsletter/booking).

---

## Quick Decision Tree

Use this order — first match wins:

1. **Does the homepage need one main offer?** → **`landingPage`**
2. **Is the business person-led?** → **`personalBrand`**
3. **Does portfolio/visual work need to lead?** → **`studioPortfolio`**
4. **Is the site mostly about location, hours, and contact?** → **`localBusiness`**
5. **Is the site product/category/brand-story focused?** → **`productBrand`**
6. **Otherwise** → **`serviceBusiness`**

When two recipes seem close, preview both in AtlasFront main and compare section rhythm before committing in the client fork.

---

## No-Clone Minimum Variation (Sprint 103)

**Rule:** Same framework quality system. Different client visual identity.

A recipe is a **rhythm**, not a finished homepage. Logo swap + default starter copy is **not** client-ready.

**Source metadata:** [`src/components/recipes/homepage/recipe-variation.ts`](../src/components/recipes/homepage/recipe-variation.ts) — per-recipe section order, differentiation levers, minimum variation, and anti-patterns. The `/recipes` index surfaces this for comparison.

### Before launch, change at least

| Area | Expectation |
| ---- | ----------- |
| Visual preset | Apply manual token/preset workflow — do not ship default reference colors/fonts as the client brand |
| Hero | Rewrite eyebrow, title, subtitle, and CTAs for the client offer |
| Optional slots | Omit sections that do not fit (empty arrays or omit keys per contract audit) |
| Copy rhythm | Match the chosen recipe — do not paste another recipe's section order via copy-only |
| Assets | Gallery/team/product slots need real assets or documented Yellow limitations |
| Supporting routes | `/services`, `/gallery`, `/team`, etc. must reflect the client — not starter placeholders sitewide |

### Anti-patterns (reject at QA)

- Default starter hero with only business name/logo changed
- All optional sections left filled with generic placeholder items
- studioPortfolio or productBrand chosen but serviceBusiness-style process copy retained
- Claiming portfolio or product proof while image slots remain text-only without Yellow acceptance
- Implying ecommerce, booking, CMS editing, or config-selected recipe switching (all gated / not implemented)

### Combine recipe + preset + content

1. Choose recipe (matrix + decision tree + `/recipes` comparison).
2. Apply visual preset ([`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md)).
3. Replace content per [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md).
4. Run visual QA ([`visual-qa-checklist.md`](visual-qa-checklist.md)).

**Not in scope:** runtime recipe registry, config-selected switching, visual builder, drag-and-drop editor.

---

## Manual Adoption Steps

**Stop:** Do not adopt in AtlasFront main `/` (framework reference). Do not assume **config-selected recipe switching** exists (Stage D — gated).

**Continue** in the **client fork** after fork procedure and kickoff allow work.

### 1. Preview in AtlasFront main

Run `pnpm dev` in AtlasFront main. Open the matching preview route (see table above). Confirm section order, optional slots, and limitations fit the client.

### 2. Choose the recipe

Use the [selection matrix](#recipe-selection-matrix) and [decision tree](#quick-decision-tree). Record the choice in the client fork report (template below).

### 3. Create or update the client fork

Follow [`client-fork-procedure.md`](client-fork-procedure.md). Keep recipe component and content files from the fork baseline (they ship in AtlasFront main).

### 4. Wire the client homepage route

Replace the client fork's **`src/app/page.tsx`** with the chosen recipe component and content import. Do **not** copy `/recipes/*` preview routes into the client site.

Example — **serviceBusiness**:

```tsx
import { ServiceBusinessHomepage } from "@/components/recipes/homepage/service-business-homepage";
import { serviceBusinessHomeContent } from "@/content/pages/service-business-home.content";

export default function Home() {
  return <ServiceBusinessHomepage content={serviceBusinessHomeContent} />;
}
```

Swap component and content imports for other recipes — see [Current Recipe Family](#current-recipe-family).

### 5. Customize content

Edit the matching `src/content/pages/*-home.content.ts` file. Omit optional section keys or use empty arrays to hide bands — see [`client-homepage-recipes.md`](client-homepage-recipes.md). Keep authored copy in `src/content/`; do not hardcode client copy in recipe components.

### 6. Customize config

Update `src/config/site.config.ts`, navigation, footer, SEO, and feature flags as needed — see [`customization-map.md`](customization-map.md).

### 7. Add assets

Place logos, favicon, OG images, gallery/product/headshot visuals under `public/` — see [`asset-starter-pack.md`](asset-starter-pack.md) and [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

### 8. Keep contact delivery honest

Recipe CTAs may link to `/contact`. Contact form delivery is still a **501 stub** until a provider sprint — see [`contact-provider-contract.md`](contact-provider-contract.md). Do not imply booking, newsletter, or provider delivery exists.

### 9. Run lint, typecheck, build

```bash
pnpm lint
pnpm typecheck
pnpm build
```

### 10. Validate recipe content

Run manual validation per [`recipe-validation-strategy.md`](recipe-validation-strategy.md). Confirm content shapes against [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md). No runtime validation helpers exist yet (Stage D — gated).

### 11. Run local preview

Complete [`local-preview-checklist.md`](local-preview-checklist.md). Confirm the client homepage is intentionally recipe-based, not accidentally still reference/demo copy.

### 12. Run visual QA

After token or visual changes, run [`visual-qa-checklist.md`](visual-qa-checklist.md) and [`token-change-safety-gate.md`](token-change-safety-gate.md).

### 13. Record adoption

Fill in the [Homepage Recipe Adoption Report](#homepage-recipe-adoption-report-template) in client fork notes or handoff doc.

---

## Recipe Adoption Checklist

Copy into client fork notes:

| Item | Done | Notes |
| ---- | ---- | ----- |
| Recipe chosen (ID + rationale) | | |
| Preview route checked in AtlasFront main | | |
| Client `src/app/page.tsx` intentionally uses recipe (not reference homepage) | | |
| Matching `*-home.content.ts` customized | | |
| Recipe content contract validated ([`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)) | | |
| Manual validation gates passed — TypeScript, preview, local QA ([`recipe-validation-strategy.md`](recipe-validation-strategy.md)) | | |
| Generic placeholders removed or explicitly documented as pending | | |
| Optional slots intentionally omitted or filled | | |
| Assets reviewed ([`asset-starter-pack.md`](asset-starter-pack.md)) | | |
| Visual direction reviewed ([`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md)) | | |
| Contact delivery status reviewed (501 stub unless configured) | | |
| Local preview complete ([`local-preview-checklist.md`](local-preview-checklist.md)) | | |
| Visual QA complete ([`visual-qa-checklist.md`](visual-qa-checklist.md)) | | |
| Launch gaps documented | | |

---

## Placeholder Rules

- Generic recipe content is **starter copy only** — replace before public launch unless explicitly deferred.
- Placeholder reviews and proof must **not** look like real client testimonials.
- Labels such as **"Client review — pending"**, **"Credibility slot"**, and **"Offer placeholder"** must be replaced or clearly labeled until approved content exists.
- **Do not invent** credentials, certifications, awards, follower counts, revenue figures, or guaranteed outcomes.
- Contact and provider status must stay **honest** — no implied booking, newsletter, ecommerce, or form delivery until configured.

---

## When Manual Adoption Is Not Enough

Manual adoption is the correct default today. Consider **backlog candidates** (future-only — not automatic) when these pain points repeat across client forks:

| Pain point | Possible future response |
| ---------- | ------------------------ |
| Repeated manual route swaps across many forks | Config-selected recipe switching (Stage D) |
| Repeated recipe/content mismatch errors | Runtime validation helpers (strategy documented Sprint 042 — [`recipe-validation-strategy.md`](recipe-validation-strategy.md)) |
| Repeated confusion about which recipe to use | Recipe preview index or generator hints |
| Repeated need to toggle sections through config | Optional feature-slot config (Stage B+) |
| Repeated need to combine recipes | New composed recipe or documented hybrid pattern |
| Repeated need to select recipe + visual preset together | Config-selected recipe + preset (Stage D) |

These may justify future **config-selected recipe switching**, a **recipe registry**, **runtime validation helpers**, or **generator/CLI** work — see [`recipe-variant-strategy.md`](recipe-variant-strategy.md) and [`framework-backlog.md`](framework-backlog.md). **Recipe/content validation strategy is documented Sprint 042** — manual gates only; runtime helpers not implemented.

---

## Relationship To Visual Presets

Three layers (see [`recipe-variant-strategy.md`](recipe-variant-strategy.md)):

| Layer | What it controls |
| ----- | ---------------- |
| **Recipe** | Page structure / section order |
| **Feature slots** | Optional sections via content omission |
| **Visual preset** | Aesthetic / token direction (`globals.css`) |

Example pairings (manual today — adopt preset workflow in [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md)):

| Recipe | Example preset direction |
| ------ | ------------------------ |
| serviceBusiness | cleanProfessional |
| studioPortfolio | boldDark |
| localBusiness | warmLocal |
| productBrand | editorialPremium |
| landingPage | minimalLuxury |
| personalBrand | studioCreative |

**Visual-preset switching is not implemented.** Preset names in `visual-presets.config.ts` are metadata only.

---

## Relationship To Assets

Some recipes need assets more urgently than others. See [`asset-starter-pack.md`](asset-starter-pack.md).

| Recipe | Asset urgency |
| ------ | ------------- |
| **studioPortfolio** | Strong portfolio/featured-work visuals strongly recommended |
| **productBrand** | Product/category imagery strongly recommended |
| **personalBrand** | Headshot/portrait and featured-work visuals when personality-forward |
| **landingPage** | One strong hero/offer visual strongly recommended |
| **localBusiness** | Location/storefront imagery helpful when visit logistics lead |
| **serviceBusiness** | Can often launch with fewer visuals; trust copy carries more weight |

All recipes benefit from logo/favicon/OG decisions documented in [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

---

## Homepage Recipe Adoption Report Template

Copy into client fork handoff notes:

```markdown
# Homepage Recipe Adoption Report

## Client / Site

## Selected Recipe

## Why This Recipe

## Preview Route Checked

## Files Changed

## Content Customized

## Optional Slots Used / Omitted

## Assets Needed

## Visual Direction

## Contact Delivery Status

## Local Preview Result

## Visual QA Result

## Launch Gaps

## Framework Backlog Candidates
```

---

## What This Guide Does Not Do

- Add a seventh homepage recipe
- Replace **`/`** in AtlasFront main
- Implement config-selected recipe switching or a runtime switcher
- Add a recipe registry, generator, CLI, or package exports
- Implement visual-preset switching, contact delivery, CMS, or provider SDKs

For recipe API details and per-recipe sections, continue to use [`client-homepage-recipes.md`](client-homepage-recipes.md).

---

*Homepage recipe adoption guide version: Sprint 042.*
