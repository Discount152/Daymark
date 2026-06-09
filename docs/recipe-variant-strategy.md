# Recipe Variant Strategy

Future direction for **modular homepage recipes**, **optional feature slots**, and **visual aesthetic presets**.

Related: [`homepage-template-strategy.md`](homepage-template-strategy.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`client-homepage-recipes.md`](client-homepage-recipes.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md), [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md), [`visual-preset-strategy.md`](visual-preset-strategy.md), [`customization-map.md`](customization-map.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`starter-freeze-policy.md`](starter-freeze-policy.md).

Sprint 044 — manual adoption dry run confirms **content-driven optional slots** and **manual `page.tsx` recipe wiring** remain sufficient; config-selected switching still deferred. Sprint 029 — **strategy only**; switching systems **not implemented**.

**Preview routes (Sprint 030 / 035 / 036 / 038 / 039 / 040):** `/recipes/service-business`, `/recipes/studio-portfolio`, `/recipes/local-business`, `/recipes/product-brand`, `/recipes/landing-page`, and `/recipes/personal-brand` render client homepage recipes for **local inspection**. Preview routes are **not** config-selected recipe switching, **not** client sites, and **not** linked in primary navigation by default.

---

## Purpose

This document defines how AtlasFront should eventually support:

- **Different page structures** (recipes) without every client inheriting the same homepage rhythm
- **Optional sections** (feature slots) within a recipe
- **Aesthetic direction** (visual presets) without rebuilding layout from scratch

It makes clear:

- This is **strategy**, not implementation.
- AtlasFront does **not** yet have a full template engine.
- AtlasFront does **not** yet have config-selected recipes.
- AtlasFront does **not** yet have visual preset switching or a runtime theme switcher.
- The goal is to avoid every client site looking **structurally and visually identical** while keeping the foundation shared.

Sprint 029 implements **`serviceBusiness` as a manual recipe only** — see [`client-homepage-recipes.md`](client-homepage-recipes.md). Sprint 035 adds **`studioPortfolio`** as a second manual recipe. Sprint 036 adds **`localBusiness`** as a third manual recipe. Sprint 038 adds **`productBrand`** as a fourth manual recipe — product/category/brand-story; **not ecommerce**. Sprint 039 adds **`landingPage`** as a fifth manual recipe — single-offer conversion; **not marketing automation**. Sprint 040 adds **`personalBrand`** as a sixth manual recipe — individual/personality-led; **not blog/newsletter/booking**. Sprint 041 adds **[`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md)** — manual selection and adoption workflow; **precursor to Stage D**, not config-selected switching. Sprint 042 adds **[`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)** and **[`recipe-validation-strategy.md`](recipe-validation-strategy.md)** — content contract audit + manual validation gates; **Stage D prerequisite**, not runtime validation helpers.

---

## Three-Layer Model

### 1. Recipe — page structure / composition

The **ordered layout** of a homepage or page type.

| Recipe ID | Best for |
| --------- | -------- |
| `frameworkReference` | AtlasFront reference site (current `/`) |
| `serviceBusiness` | Local/service businesses — **implemented Sprint 029** |
| `studioPortfolio` | Gallery-forward creative studios — **implemented Sprint 035** |
| `localBusiness` | Location/hours/reviews emphasis — **implemented Sprint 036** |
| `productBrand` | Small product/catalog brands — **implemented Sprint 038**; inquiry-first; **not ecommerce** |
| `landingPage` | Single-offer conversion — **implemented Sprint 039**; **not marketing automation** |
| `personalBrand` | Individual practitioner brand — **implemented Sprint 040**; **not blog/newsletter/booking** |

Recipes compose Core/section primitives and content modules. They are **not** a separate UI system.

### 2. Feature slots — optional sections within a recipe

Toggleable or omittable **bands** inside a recipe composition.

| Slot ID | Typical content |
| ------- | --------------- |
| `hero` | Service or portfolio hero |
| `valueProps` | Trust/value cards |
| `servicesPreview` | Service line preview |
| `galleryPreview` | Featured work grid |
| `featuredWork` | Portfolio highlight |
| `process` | How-it-works steps |
| `testimonialsPreview` | Social proof band |
| `faqPreview` | Top questions |
| `hoursLocation` | Local trust block |
| `contactCta` | Conversion band → `/contact` |

**Today:** `serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, and `personalBrand` each include a fixed section order. Slots are **content-driven** — omit keys in content modules; not config-toggleable yet.

### 3. Visual presets — aesthetic / token direction

Named **token and surface direction** applied on top of shared layout — not a separate component library.

| Preset ID | Direction |
| --------- | --------- |
| `cleanProfessional` | Neutral, high clarity, service-business default |
| `boldDark` | Strong contrast, confident tone |
| `warmLocal` | Approachable, community/local feel |
| `editorialPremium` | Typographic, restrained luxury |
| `minimalLuxury` | Spacious, muted palette |
| `studioCreative` | Gallery-forward, expressive accents |

**Today:** Client forks customize `src/styles/globals.css` tokens manually. **Manual workflow:** [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md). **Token audit:** [`theme-token-audit.md`](theme-token-audit.md). Concept names: `src/config/visual-presets.config.ts` (metadata only).

---

## Future Config Shape — Concept Only

**Not implemented.** Illustrative future shape for client site config:

```typescript
export const clientSiteConfig = {
  homepage: {
    recipe: "serviceBusiness",
    visualPreset: "cleanProfessional",
    sections: {
      hero: true,
      valueProps: true,
      servicesPreview: true,
      process: true,
      testimonialsPreview: true,
      galleryPreview: false,
      contactCta: true,
    },
  },
} as const;
```

| Field | Meaning |
| ----- | ------- |
| `recipe` | Which homepage composition to render |
| `visualPreset` | Which token/aesthetic bundle to apply |
| `sections` | Which feature slots are enabled |

This would live in `src/config/` **only after** recipes and presets are implemented and validated — not before.

---

## Why Not Build This Yet

| Reason | Detail |
| ------ | ------ |
| **Limited recipe count** | Six manual recipes exist (`serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, `personalBrand`); config/registry abstractions remain premature |
| **Manual adoption works** | Client forks import component + content today |
| **Friction should drive design** | Repeated fork edits reveal real slot/preset needs |
| **Brittle abstraction risk** | Config switching before recipes exist creates maintenance debt |
| **Starter freeze** | Visual preset marketplace or switcher is out of scope ([`starter-freeze-policy.md`](starter-freeze-policy.md)) |

---

## Staged Path

| Stage | Name | Status |
| ----- | ---- | ------ |
| **A** | Manual recipes | **Current** — components + content; client fork swaps `page.tsx`; see [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |
| **B** | Optional section props / content-driven slot omission | **Started** — Sprint 031 — `serviceBusiness`; Sprint 035 — `studioPortfolio`; Sprint 036 — `localBusiness`; Sprint 038 — `productBrand`; Sprint 039 — `landingPage`; Sprint 040 — `personalBrand` |
| **C** | Visual token presets | **C0 started** — Sprint 032 — [`visual-preset-strategy.md`](visual-preset-strategy.md); switching **not implemented** |
| **D** | Config-selected recipe + preset | **Future** — `homepage.recipe` + `visualPreset` in config; manual adoption guide + content contract audit + validation strategy are Stage D prerequisites |
| **E** | Generator / CLI | **Deferred** — scaffold after manual path is boring |

Stages **B–D** require evidence from client forks. Stage **E** remains deferred per [`package-extraction-notes.md`](package-extraction-notes.md).

---

## Rules For Future Implementation

When implementing Stages B–D:

1. **One small capability at a time** — e.g. optional testimonials before full slot registry
2. **Never force one layout** — default client recipe must not be `frameworkReference`
3. **Keep content in `src/content/`** — slots read authored copy, not hardcoded strings
4. **Keep config in `src/config/`** — selection keys belong here when implemented
5. **Keep visual tokens centralized** — presets adjust CSS variables, not duplicate components
6. **Avoid provider/dependency lock-in** — no theme marketplace SDKs
7. **Update** [`public-usage-matrix.md`](public-usage-matrix.md) and [`client-fork-procedure.md`](client-fork-procedure.md) when behavior ships
8. **Keep recipe components props-driven** — no direct client content imports in recipe files

---

## Current Decision

| Decision | Status |
| -------- | ------ |
| Implement `serviceBusiness` manual recipe | **Yes** — Sprint 029 |
| Implement `studioPortfolio` manual recipe | **Yes** — Sprint 035 |
| Implement `localBusiness` manual recipe | **Yes** — Sprint 036 |
| Implement `productBrand` manual recipe | **Yes** — Sprint 038 |
| Implement `landingPage` manual recipe | **Yes** — Sprint 039 |
| Implement `personalBrand` manual recipe | **Yes** — Sprint 040 |
| Recipe preview route (`/recipes/service-business`) | **Yes** — Sprint 030 |
| Recipe preview route (`/recipes/studio-portfolio`) | **Yes** — Sprint 035 |
| Recipe preview route (`/recipes/local-business`) | **Yes** — Sprint 036 |
| Recipe preview route (`/recipes/product-brand`) | **Yes** — Sprint 038 |
| Recipe preview route (`/recipes/landing-page`) | **Yes** — Sprint 039 |
| Recipe preview route (`/recipes/personal-brand`) | **Yes** — Sprint 040 |
| Content-driven optional feature slots (`serviceBusiness`) | **Yes** — Sprint 031 — no global switcher |
| Content-driven optional feature slots (`studioPortfolio`) | **Yes** — Sprint 035 — no global switcher |
| Content-driven optional feature slots (`localBusiness`) | **Yes** — Sprint 036 — no global switcher |
| Content-driven optional feature slots (`productBrand`) | **Yes** — Sprint 038 — no global switcher |
| Content-driven optional feature slots (`landingPage`) | **Yes** — Sprint 039 — no global switcher |
| Content-driven optional feature slots (`personalBrand`) | **Yes** — Sprint 040 — no global switcher |
| Homepage recipe adoption guide | **Yes** — Sprint 041 — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) — manual Stage D precursor |
| Recipe content contract audit | **Yes** — Sprint 042 — [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) — Stage D prerequisite |
| Recipe/content validation strategy | **Yes** — Sprint 042 — [`recipe-validation-strategy.md`](recipe-validation-strategy.md) — manual gates; Stage D prerequisite; no runtime helpers |
| Feature-slot config switching | **No** — Stage B partial only |
| Visual preset switching | **No** — future Stage C; strategy Sprint 032 |
| Config-selected recipe | **No** — future Stage D |
| Generator / CLI | **Deferred** — Stage E |
| Runtime visual preset switcher | **No** |
| Template registry | **No** |
| CMS / drag-and-drop builder | **No** |

---

## Review Triggers

Revisit this doc before:

- Adding a seventh homepage recipe
- Implementing visual token presets
- Adding config-selected recipe or section toggles
- Building generator/CLI
- Package extraction planning
- When client forks repeatedly edit the same slot order across projects

---

*Recipe variant strategy version: Sprint 042.*
