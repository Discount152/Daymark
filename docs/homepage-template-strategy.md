# Homepage Template Strategy

How AtlasFront should think about homepage templates and client-site homepage variation.

Related: [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`framework-vs-starter.md`](framework-vs-starter.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`customization-map.md`](customization-map.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`core-boundary.md`](core-boundary.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md).

Sprint 028 — strategy only; **no template system implemented**.

---

## Purpose

This document defines how AtlasFront should approach **homepage composition** so client sites are not forced into one visible layout rhythm.

It makes clear:

- **AtlasFront is the product** — reusable foundation, sections, modules, and workflows.
- **The starter/reference homepage is not the product** — it demonstrates capabilities.
- **The current homepage** (`src/app/page.tsx`) communicates AtlasFront structure and roadmap.
- **Future client sites should not all use the same homepage structure** unless intentionally selected.
- **This document does not implement templates** — it sets boundaries and backlog direction.

---

## Current Homepage Classification

**Type: Framework / reference homepage**

The upstream AtlasFront homepage is for **AtlasFront itself** — a reference implementation that proves Core + modules compose correctly. It is **not** the long-term universal default for every client fork.

**Implementation (inspected):**

| File | Role |
| ---- | ---- |
| `src/app/page.tsx` | Composes homepage sections; wires `featuresConfig` + `getServices()` into `PlannedModulesSection` |
| `src/content/pages/home.content.ts` | Hero, principles, planned-modules framing, next-steps copy |
| `src/components/sections/hero-section.tsx` | Homepage hero band |
| `src/components/sections/principles-section.tsx` | Three-column value/principle cards |
| `src/components/sections/planned-modules-section.tsx` | Roadmap / module overview (reference-specific) |
| `src/components/sections/next-steps-section.tsx` | Closing CTA band |

### Section classification

| Section | Current role | Client-starter suitability | Notes |
| ------- | ------------ | -------------------------- | ----- |
| **Hero** (`HeroSection`) | Framework product intro | **Client-adaptable pattern** — not default copy | Reusable section; swap content for client hero. Current eyebrow/title describe AtlasFront. |
| **Core principles** (`PrinciplesSection`) | Explains AtlasFront design principles | **Client-adaptable pattern** — not default copy | Same component works for client value props/trust cards with different content. |
| **Planned modules** (`PlannedModulesSection`) | Shows active vs reserved modules + service preview | **Framework-reference-specific** | Exposes `featuresConfig` roadmap (Blog, Booking, Commerce, Admin). **Not suitable as default client homepage.** |
| **Services module preview** (inside `PlannedModulesSection`) | Proves `getServices()` wiring | **Reference/demo wiring** | Sample slugs in dashed card — not a client marketing pattern. |
| **Next steps** (`NextStepsSection`) | Framework sprint / roadmap CTA | **Framework-reference-specific** | “Wire real routes…” is meta copy about building AtlasFront. |

---

## Problem Statement

**Shared foundation is good. Identical client-facing structure is limiting.**

If every client fork keeps `src/app/page.tsx` unchanged and only swaps `home.content.ts` copy, every site will still **look like the AtlasFront reference rhythm**:

1. Hero → 2. Three cards → 3. Module roadmap grid → 4. Next steps

Content/config swaps **prove repeatability** (copy, services, branding) but do **not** fully solve **layout differentiation**. A tattoo studio, mechanic, detailing shop, and product brand should not all inherit “Planned modules / Blog / Commerce / Admin” unless that is intentional.

**Risk:** AtlasFront becomes “one nice template with different words.”

---

## Desired Direction

AtlasFront should eventually support **multiple homepage recipes / layout variants** built from the same Core primitives and section patterns.

Conceptual variant IDs:

| ID | Intent | Status |
| -- | ------ | ------ |
| `frameworkReference` | AtlasFront reference site (current) | **Implemented** — `/` |
| `serviceBusiness` | Local service companies | **Implemented Sprint 029** |
| `studioPortfolio` | Tattoo, salon, artist, creative studio | **Implemented Sprint 035** |
| `localBusiness` | Small shop with location/hours focus | **Implemented Sprint 036** |
| `productBrand` | Small product/catalog brand | **Implemented Sprint 038** |
| `landingPage` | Single-offer conversion page | **Implemented Sprint 039** |
| `personalBrand` | Individual practitioner brand | **Implemented Sprint 040** |

Variants reuse existing sections and feature modules where possible; they differ in **section order**, **which sections appear**, and **content emphasis** — not in forking Core primitives per client.

---

## Homepage Variant Concepts

| Variant | Best for | Likely sections | Notes |
| ------- | -------- | --------------- | ----- |
| **frameworkReference** | AtlasFront itself | Product hero, principles, module roadmap, services preview, next steps | **Current upstream homepage** |
| **serviceBusiness** | Local service companies | Service-focused hero, trust/value cards, services preview, process, testimonials, contact CTA | **Implemented Sprint 029** — service-led rhythm |
| **localBusiness** | Small local shops | Location-forward hero, hours/contact, offerings, trust points, visit process, reviews, location CTA | **Implemented Sprint 036** — location/contact-forward rhythm |
| **productBrand** | Small product/catalog brands | Product hero, featured products, categories, brand story, benefits, proof, inquiry CTA | **Implemented Sprint 038** — product/category/brand-story rhythm; **not ecommerce** |
| **landingPage** | Single-offer sites | Conversion hero, problem/solution, benefits, proof, FAQ preview, strong CTA | **Implemented Sprint 039** — single-offer conversion rhythm; **not marketing automation** |
| **personalBrand** | Solo practitioner | Personal hero, credentials/story, offers, featured work, proof, contact | **Implemented Sprint 040** — individual/personality-led rhythm; **not blog/newsletter/booking** |

---

## Template Selection Principles (future)

When templates are implemented:

1. **Template choice should be explicit** — not accidental inheritance of reference homepage.
2. **Default client template must not be `frameworkReference`.**
3. **Variants reuse Core/section primitives** — no duplicate button/card systems.
4. **Variants stay content/config-driven** where possible — authored copy in `src/content/`.
5. **Variants should not require copying large route files by hand forever** — but manual composition is OK until pain is proven.
6. **Implement after strategy + real workflow need** — not before.

---

## What Should Stay Shared

Across all homepage variants:

- UI primitives (`Button`, `Card`, `Badge`, form controls)
- Layout primitives (`Container`, `Section`, header/footer shell)
- Content/config conventions (`src/content/`, `src/config/`)
- Feature modules (services, gallery, FAQ, contact, testimonials, team)
- Metadata, sitemap, robots helpers
- Contact delivery **contract** (501 stub until provider sprint)
- Client fork + local preview workflows

---

## What Should Vary By Client

- Homepage **section order** and **which sections appear**
- Hero style and emphasis (service vs portfolio vs location)
- Visual/media treatment and gallery prominence
- Service presentation (grid vs featured subset vs process)
- Team/artist prominence
- Local trust elements (reviews, area served, hours)
- CTA strategy (consultation vs contact vs book)
- Brand tokens and assets
- Copy tone

---

## Near-Term Recommendation

**Do not build a full layout engine now.**

Near-term sequence:

1. **Document** reference vs client-starter boundary — **Sprint 028**
2. **Define** homepage variant candidates — **Sprint 028**
3. **Implement** first client homepage recipe (`serviceBusiness`) — **Sprint 029** — see [`client-homepage-recipes.md`](client-homepage-recipes.md)
4. **Implement** second client homepage recipe (`studioPortfolio`) — **Sprint 035** — see [`client-homepage-recipes.md`](client-homepage-recipes.md)
5. **Implement** third client homepage recipe (`localBusiness`) — **Sprint 036** — see [`client-homepage-recipes.md`](client-homepage-recipes.md)
6. **Implement** fourth client homepage recipe (`productBrand`) — **Sprint 038** — see [`client-homepage-recipes.md`](client-homepage-recipes.md)
7. **Implement** fifth client homepage recipe (`landingPage`) — **Sprint 039** — see [`client-homepage-recipes.md`](client-homepage-recipes.md)
8. **Implement** sixth client homepage recipe (`personalBrand`) — **Sprint 040** — see [`client-homepage-recipes.md`](client-homepage-recipes.md) — completes current homepage recipe family
9. **Later** add more recipes or config registry only after repeated need

Client forks that need a different homepage **today** may use the **`serviceBusiness`**, **`studioPortfolio`**, **`localBusiness`**, **`productBrand`**, **`landingPage`**, or **`personalBrand`** recipe in the client copy's `src/app/page.tsx` — see [`client-homepage-recipes.md`](client-homepage-recipes.md). Document whether further changes are one-off or reusable recipe candidates ([`client-fork-procedure.md`](client-fork-procedure.md)).

---

## Future Implementation Options (not chosen yet)

| Option | Description | Tradeoff |
| ------ | ----------- | -------- |
| **A — Manual route composition per client fork** | Client copy edits `src/app/page.tsx` to compose sections | Simple, flexible, repetitive |
| **B — Config-selected homepage recipe** | e.g. `homepageTemplate: "serviceBusiness"` in config | Good repeatability; needs template registry |
| **C — Section array composition** | e.g. `sections: ["hero", "servicesPreview", "testimonials", "contactCta"]` | Flexible; more engineering |
| **D — Full generator/CLI** | Scaffold recipe at fork time | **Deferred** — see [`package-extraction-notes.md`](package-extraction-notes.md) |

---

## Current Decision

| Decision | Status |
| -------- | ------ |
| Implement template system | **No** — full engine still deferred |
| Redesign reference homepage for polish | **No** — [`starter-freeze-policy.md`](starter-freeze-policy.md) |
| Keep `PlannedModulesSection` reference-specific | **Yes** |
| First client recipe (`serviceBusiness`) | **Implemented Sprint 029** — manual recipe; optional for client forks; `/` unchanged in main |
| Second client recipe (`studioPortfolio`) | **Implemented Sprint 035** — manual recipe; portfolio-led; preview at `/recipes/studio-portfolio` |
| Third client recipe (`localBusiness`) | **Implemented Sprint 036** — manual recipe; location/contact-forward; preview at `/recipes/local-business` |
| Fourth client recipe (`productBrand`) | **Implemented Sprint 038** — manual recipe; product/category/brand-story; preview at `/recipes/product-brand`; **not ecommerce** |
| Fifth client recipe (`landingPage`) | **Implemented Sprint 039** — manual recipe; single-offer conversion; preview at `/recipes/landing-page`; **not marketing automation** |
| Sixth client recipe (`personalBrand`) | **Implemented Sprint 040** — manual recipe; individual/personality-led; preview at `/recipes/personal-brand`; **not blog/newsletter/booking** |
| Feature-slot switching | **No** — future; see [`recipe-variant-strategy.md`](recipe-variant-strategy.md) Stage B |
| Visual preset switching | **No** — future; see [`recipe-variant-strategy.md`](recipe-variant-strategy.md) Stage C; C2 preset files deferred |
| Next implementation candidate | **Config-selected recipe strategy** or **recipe/content validation** (not automatic) — manual adoption: [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |

---

## Review Triggers

Revisit this doc:

- Before implementing homepage variants
- After first real client project with homepage friction
- Before generator/CLI or package extraction
- When client forks repeatedly replace `PlannedModulesSection` / `NextStepsSection`
- When [`public-usage-matrix.md`](public-usage-matrix.md) section classifications change

---

*Homepage template strategy version: Sprint 041.*
