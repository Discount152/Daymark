# Core API / Public Usage Sync Report

Records **Sprint 060** source-to-documentation sync for AtlasFront Core API, stability review, and public usage matrix.

Related: [`core-api.md`](core-api.md), [`core-api-stability-review.md`](core-api-stability-review.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`package-extraction-notes.md`](package-extraction-notes.md).

Sprint 060 — **not** Road Repave; **not** package extraction; **not** source refactoring.

---

## Purpose


**Inspection baseline:** commit `6b7bb92` (`git show HEAD` for source; `pnpm build` on workspace may differ if local tree is dirty).

---

## Preflight Note (Workspace)


| Rule | Action |
| ---- | ------ |
| Doc updates | Reflect **committed** `6b7bb92` surface (27 app routes in prior clean build) |

Resolve local example routes separately (revert, stash, or move to client fork) — outside Sprint 060 scope.

---

## Source Areas Inspected

| Path | Inspected |
| ---- | --------- |
| `src/components/ui/` | Yes — 7 primitives |
| `src/components/layout/` | Yes — 4 files at HEAD (`container`, `section`, `site-header`, `site-footer`) |
| `src/components/sections/` | Yes — 6 sections |
| `src/components/recipes/homepage/` | Yes — 6 recipe components + 6 `.types.ts` |
| `src/features/` | Yes — 6 modules |
| `src/lib/` | Yes — `cn.ts`, `metadata.ts` |
| `src/config/` | Yes — 7 config files incl. `theme.config.ts`, `visual-presets.config.ts` |
| `src/content/pages/*home*.content.ts` | Yes — 6 recipe content + `home.content.ts` |
| `src/app/` | Yes — routes at HEAD (no `/examples` on commit) |
| `src/app/api/contact/route.ts` | Yes — 501 stub |
| `src/app/sitemap.ts`, `src/app/robots.ts` | Yes |
| `src/styles/globals.css` | Yes (token surface) |

---

## Confirmed API Surface

### UI Primitives (`src/components/ui/`)

| Export | Classification |
| ------ | -------------- |
| `Button` | Stable Core |
| `Card` | Stable Core |
| `Badge` | Stable Core |
| `Label` | Stable Core |
| `Input` | Stable Core |
| `Textarea` | Stable Core |
| `FormMessage` | Stable Core |

No additional UI primitives beyond these seven.

### Layout Primitives (`src/components/layout/`)

| Export | Classification |
| ------ | -------------- |
| `Container` | Stable Core |
| `Section` | Stable Core |
| `SiteHeader` | Config-coupled reusable |
| `SiteFooter` | Config-coupled reusable |

### Sections (`src/components/sections/`)

| Export | Classification |
| ------ | -------------- |
| `PageHeroSection` | Stable Core |
| `MarketingCtaSection` | Stable Core |
| `HeroSection` | Stable Core |
| `PrinciplesSection` | Stable Core |
| `NextStepsSection` | Stable Core |
| `PlannedModulesSection` | Starter/reference-specific |

### Homepage Recipes (`src/components/recipes/homepage/`)

| Recipe ID | Component | Content module | Preview route (HEAD) |
| --------- | --------- | -------------- | -------------------- |
| `serviceBusiness` | `ServiceBusinessHomepage` | `service-business-home.content.ts` | `/recipes/service-business` |
| `studioPortfolio` | `StudioPortfolioHomepage` | `studio-portfolio-home.content.ts` | `/recipes/studio-portfolio` |
| `localBusiness` | `LocalBusinessHomepage` | `local-business-home.content.ts` | `/recipes/local-business` |
| `productBrand` | `ProductBrandHomepage` | `product-brand-home.content.ts` | `/recipes/product-brand` |
| `landingPage` | `LandingPageHomepage` | `landing-page-home.content.ts` | `/recipes/landing-page` |
| `personalBrand` | `PersonalBrandHomepage` | `personal-brand-home.content.ts` | `/recipes/personal-brand` |

| Item | Classification |
| ---- | -------------- |
| Recipe components | **Recipe-owned** / evolving client recipe |
| `/recipes` index | **Reference/preview-only** |
| `/recipes/*` previews | **Reference/preview-only** (excluded from `sitemap.ts` at HEAD) |
| Framework `/` homepage | **Starter/reference-specific** (`home.content.ts` + `PlannedModulesSection`) |

**Not in Core:** config-selected recipe switching, runtime validation helpers (Stage D — gated).

### Feature Modules (`src/features/`)

| Module | Level | Classification |
| ------ | ----- | -------------- |
| services | 3 | Feature-owned |
| gallery | 2 | Feature-owned |
| faq | 3 | Feature-owned |
| testimonials | 3 | Feature-owned |
| team | 3 | Feature-owned |
| contact | 2 | Feature-owned |

Components: `GalleryCard`, `GalleryGrid`, `ContactForm`. No additional feature modules at HEAD.

### Lib / Helpers (`src/lib/`)

| API | Classification |
| --- | -------------- |
| `cn()` | Stable Core |
| `buildPageMetadata()` | Evolving Core |
| `buildRootMetadata()` | Evolving Core |
| `getCanonicalUrl()` | Evolving Core |

### App Routes / Conventions (`src/app/` at HEAD)

**Build route count (committed baseline):** 27 routes (per Sprint 056–059 clean builds).

| Route group | Paths | Classification |
| ----------- | ----- | -------------- |
| Starter marketing | `/`, `/about`, `/services`, `/services/[slug]`, `/gallery`, `/faq`, `/contact`, `/testimonials`, `/team`, `/privacy`, `/terms` | Starter/reference routes |
| Recipe previews | `/recipes`, `/recipes/service-business`, … (six) | Reference/preview-only |
| Metadata | `/sitemap.xml`, `/robots.txt` | Evolving Core conventions |
| Contact API | `POST /api/contact` | Evolving Core contract (501 stub) |
| Not found | `/_not-found` | App convention |

**Sitemap static paths (HEAD):** `/`, `/about`, `/services`, `/gallery`, `/faq`, `/contact`, `/testimonials`, `/team`, `/privacy`, `/terms` — plus `/services/{slug}` from `getServices()`. Recipe previews **not** listed (correct).

### Styles / Tokens

| Item | Classification |
| ---- | -------------- |
| `src/styles/globals.css` semantic tokens | Stable Core foundation |
| `src/config/theme.config.ts` | Config / supporting |
| `src/config/visual-presets.config.ts` | Concept metadata only — **no runtime switching** |

---

## Classification Changes

| Change | Detail |
| ------ | ------ |
| Homepage recipes | Added to [`core-api.md`](core-api.md) and [`core-api-stability-review.md`](core-api-stability-review.md) — were missing despite matrix rows |
| Starter route bundle | Added summary row to [`public-usage-matrix.md`](public-usage-matrix.md) |
| Matrix “future-only” bullet | Corrected — manual recipes **exist**; config-selected switching remains future-only |

No change to UI/layout/section Stable Core labels — source matches existing classifications.

---

## Public Usage Matrix Updates

- Added starter marketing routes summary row
- Fixed contradictory “recipes future-only” bullet under “Things not yet public API”
- Added sync report cross-link and Sprint 060 version footer
- Confirmed recipe + preview rows match six recipes at HEAD

---

## Core API Doc Updates

- Source-of-truth pointer to this sync report
- New § Client homepage recipes (recipe-owned components, content paths, preview routes)
- New § Starter vs client homepage boundary
- Route/sitemap note aligned with HEAD `sitemap.ts`
- Version footer Sprint 060

---

## Stability Review Updates

- New § Homepage recipes (recipe-owned)
- New § Recipe preview routes (reference/preview-only)
- Version footer Sprint 060

---

## Source / Docs Mismatches Found

| Mismatch | Resolution |
| -------- | ---------- |
| `core-api.md` omitted all recipe components and `/recipes` routes | Added § Client homepage recipes |
| `core-api-stability-review.md` omitted recipes/previews | Added sections |
| `public-usage-matrix.md` line claimed homepage recipes “future-only” while matrix lists six recipes | Corrected bullet text |

No critical mismatch in UI primitive list, feature module set, or contact 501 contract.

---

## Deferred / Gated Items Confirmed

| Item | Status |
| ---- | ------ |
| Config-selected recipe switching | Future-only / Stage D — repave gate |
| Runtime validation helpers | Future-only |
| Static visual preset token files | Future-only |
| Contact provider implementation | Future-only in main (501 stub) |
| Package extraction | Deferred — [`package-extraction-notes.md`](package-extraction-notes.md) |
| Generator / CLI | Future-only |
| CMS / admin / auth / ecommerce | Future-only |
| Road Repave Audit execution | Gated — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |

---

## Recommended Next Step

### AtlasFront Sprint 061 — Feature Module Maturity Sync

**Type:** Docs-only — cross-check [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) and module docs against HEAD feature tree after Core API sync.

**Why:** Feature levels (2–3) still match source; a focused maturity pass confirms route-level UI claims and contact/gallery limitations.

**Alternatives:** Second real client intake (business-gated); Core API docs polish (lower urgency after Sprint 060).


---

**Follow-up:** Sprint 062 — [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md) (feature levels confirmed at HEAD).

*Sprint 060 — Core API / public usage sync complete. Inspection baseline: commit `72d2435`.*
