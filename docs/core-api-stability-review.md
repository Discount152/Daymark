# Core API stability review

Classifies AtlasFront’s **current API surface** by reuse safety and stability—for client forks and future handoffs.

Related: [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`core-api.md`](core-api.md), [`core-boundary.md`](core-boundary.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`package-extraction-notes.md`](package-extraction-notes.md).

---

## Purpose

This document answers:

- Which APIs are **stable enough** for repeat use in client projects?
- Which are **evolving**?
- Which are **config-coupled** but reusable?
- Which are **starter/reference-specific**?
- Which are **feature-owned**?
- Which are **future-only** and must not be claimed as shipped?

**This is not package extraction.** Listing an API here does **not** make it a published npm package export. This is a **stability and usage guide** for current in-repo reuse while AtlasFront matures (late Phase 1 / early Phase 2).

For a practical per-API matrix, see [`public-usage-matrix.md`](public-usage-matrix.md).

---

## Stability labels

| Label | Meaning |
| ----- | ------- |
| **Stable Core** | Reusable primitives/helpers safe for client projects; expected to change slowly |
| **Evolving Core** | Part of Core but may still change (props, config wiring, conventions) |
| **Config-Coupled Reusable** | Reusable across sites via props or site config—not pure primitives |
| **Starter/Reference-Specific** | Demonstrates the reference site; not package-ready Core API |
| **Feature-Owned** | Owned by a feature module under `src/features/` |
| **Future-Only** | Documented intent; **not implemented** |

---

## Current stability summary

| Area | Classification | Notes |
| ---- | -------------- | ----- |
| UI primitives | **Stable Core** | `Button`, `Card`, `Badge`, `Label`, `Input`, `Textarea`, `FormMessage` |
| Layout primitives | **Stable Core** | `Container`, `Section` |
| Config-coupled layout | **Config-Coupled Reusable** | `SiteHeader`, `SiteFooter` — props from `layout.tsx` (Sprint 018) |
| Section components (generic) | **Stable Core** / **Evolving Core** | Most generic-prop sections stable; see § Sections |
| Starter sections | **Starter/Reference-Specific** | `PlannedModulesSection` |
| Metadata helpers | **Evolving Core** | `buildPageMetadata`, `getCanonicalUrl`, `buildRootMetadata` — read `site.config` / `seo.config` |
| `cn()` | **Stable Core** | Utility |
| Semantic tokens (`globals.css`) | **Stable Core** | Theme contract; client overrides via CSS variables |
| Sitemap / robots | **Evolving Core** | App conventions; tied to `NEXT_PUBLIC_SITE_URL` + services helper |
| Contact API route | **Evolving Core** (contract) | **501 stub** — not real delivery |
| Feature modules | **Feature-Owned** | Maturity levels 2–3; see § Feature modules |
| Package extraction / generator / CMS / providers | **Future-Only** | Not implemented |
| Homepage recipe components (×6) | **Recipe-owned** | Manual adoption in client forks — not Core primitives |
| `/recipes` preview index + routes | **Reference/preview-only** | Excluded from sitemap; not client production default |

---

## Detailed review

### UI primitives

All live in `src/components/ui/`. Semantic tokens only; generic props; no content/config imports.

| API | Classification | Notes |
| --- | -------------- | ----- |
| `Button` | **Stable Core** | Native button or `Link` when `href` set |
| `Card` | **Stable Core** | Surface container |
| `Badge` | **Stable Core** | Label chip |
| `Label` | **Stable Core** | Form labels |
| `Input` | **Stable Core** | Text input |
| `Textarea` | **Stable Core** | Multiline input |
| `FormMessage` | **Stable Core** | Status / validation message |

**Why stable:** Used across routes and `ContactForm`; prop contracts are simple; aligned with [`design-system.md`](design-system.md).

---

### Layout

| API | Classification | Notes |
| --- | -------------- | ----- |
| `Container` | **Stable Core** | Max-width + padding; no config |
| `Section` | **Stable Core** | Full-width band; `spacing`, `tone` |
| `SiteHeader` | **Config-Coupled Reusable** | Requires `siteName`, `navigationItems`; **does not** import `@/config/` |
| `SiteFooter` | **Config-Coupled Reusable** | Requires site name, legal name, email, footer link arrays |

**Important:** `SiteHeader` and `SiteFooter` are **not** Core-stable primitives like `Container` or `Section`. They are site-structure-aware shell components. Root `src/app/layout.tsx` owns config imports and injects props (Sprint 018).

---

### Sections

Located in `src/components/sections/`. Generic sections accept props only—no `@/content/` imports (Sprint 013).

| API | Classification | Notes |
| --- | -------------- | ----- |
| `PageHeroSection` | **Stable Core** | `eyebrow?`, `title`, `description` |
| `MarketingCtaSection` | **Stable Core** | CTA band with primary/secondary |
| `HeroSection` | **Stable Core** | Homepage hero |
| `PrinciplesSection` | **Stable Core** | Principles grid |
| `NextStepsSection` | **Stable Core** | Closing band |
| `PlannedModulesSection` | **Starter/Reference-Specific** | Roadmap demo; route wires `featuresConfig` + `getServices()` |

**Not all sections are package-ready Core API.** Treat `PlannedModulesSection` as reference-site UI unless a client explicitly needs the same pattern.

---

### Helpers

| API | Classification | Notes |
| --- | -------------- | ----- |
| `cn()` | **Stable Core** | `clsx` + `tailwind-merge` |
| `buildPageMetadata()` | **Evolving Core** | Uses `siteConfig`, `defaultSeoConfig`; OG image defaults may evolve |
| `buildRootMetadata()` | **Evolving Core** | Root layout metadata |
| `getCanonicalUrl()` | **Evolving Core** | Reads `siteConfig.url`; tied to deploy env |

---

### App-level conventions

| API / area | Classification | Notes |
| ---------- | -------------- | ----- |
| `src/styles/globals.css` tokens | **Stable Core** | Semantic CSS variables + Tailwind `@theme` |
| `src/app/sitemap.ts` | **Evolving Core** | Static paths + `getServices()` slugs; env-dependent URLs |
| `src/app/robots.ts` | **Evolving Core** | Allow-all; sitemap URL from site config |
| `POST /api/contact` | **Evolving Core** (contract) | Validates JSON; returns **501** `CONTACT_DELIVERY_NOT_CONFIGURED` — **no email delivery**. Contract: [`contact-provider-contract.md`](contact-provider-contract.md) |

---

### Feature modules

From [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) (Sprint 015–016).

| Module | Level | Classification | Reusable today |
| ------ | ----- | -------------- | -------------- |
| **services** | 3 | **Feature-Owned** | `Service`, `getServices()`, `getServiceBySlug()`; UI in routes |
| **gallery** | 2 | **Feature-Owned** | `GalleryImage`, `GalleryItem`, `getGalleryItems()`, `GalleryCard`, `GalleryGrid`; optional `image`; no lightbox/upload pipeline |
| **faq** | 3 | **Feature-Owned** | `Faq`, `getFaqs()`; accordion in route |
| **testimonials** | 3 | **Feature-Owned** | `Testimonial`, `getTestimonials()`; cards in route |
| **team** | 3 | **Feature-Owned** | `TeamMember`, `getTeamMembers()`; cards in route |
| **contact** | 2 | **Feature-Owned** | `ContactForm`, `getContactPageContent()`; API stub in Core |

**Gallery (Level 2):** Image pattern + components exist; starter items may omit `image`; not a full media pipeline.

**Contact (Level 2):** Form is reusable; delivery is **Future-Only** until provider sprint.

#### Feature components

| Component | Module | Classification |
| --------- | ------ | -------------- |
| `GalleryCard` | gallery | **Feature-Owned** |
| `GalleryGrid` | gallery | **Feature-Owned** |
| `ContactForm` | contact | **Feature-Owned** |

#### Feature helpers / types (by module)

| Module | Types | Helpers |
| ------ | ----- | ------- |
| services | `Service` | `getServices()`, `getServiceBySlug()` |
| gallery | `GalleryImage`, `GalleryItem` | `getGalleryItems()` |
| faq | `Faq` | `getFaqs()` |
| testimonials | `Testimonial` | `getTestimonials()` |
| team | `TeamMember` | `getTeamMembers()` |
| contact | `ContactPageModel` | `getContactPageContent()` |

---

### Homepage recipes (recipe-owned)

Six components under `src/components/recipes/homepage/` with matching `src/content/pages/*-home.content.ts` modules.

| API | Classification | Notes |
| --- | -------------- | ----- |
| `ServiceBusinessHomepage` … `PersonalBrandHomepage` | **Recipe-owned** | Evolving client recipe; optional content-driven slots |
| `/recipes` | **Reference/preview-only** | Discovery index — not sitemap-listed |
| `/recipes/*` (six previews) | **Reference/preview-only** | Inspect in main; adopt component in client fork |
| Framework `/` reference homepage | **Starter/Reference-Specific** | `PlannedModulesSection` rhythm — not a recipe |


---

## Current risks / watch items

- **Do not** treat `PlannedModulesSection` or demo homepage wiring as Stable Core.
- **Do not** add provider lock-in (Resend, SendGrid, etc.) before a contract decision sprint.
- **Do not** claim contact delivery exists — API is **501** only.
- **Do not** start package extraction before this review and [`public-usage-matrix.md`](public-usage-matrix.md) stay accurate.
- **Do not** polish the starter website when the work does not improve framework reuse ([`starter-freeze-policy.md`](starter-freeze-policy.md)).
- **Do not** force feature modules to Level 4 without multi-client need ([`module-maturity-checklist.md`](module-maturity-checklist.md)).

---

## Recommended next review trigger

Revisit this document when:

- **Before** any package extraction pilot
- **After** Core API / matrix sync (Sprint 060 — [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md))
- **After** changing feature module maturity (new Level 2+ components)
- **After** adding a contact **provider contract** (Sprint 020) or real delivery
- **Before** generator/CLI or monorepo evaluation
- **After** breaking changes to section prop contracts or metadata helpers

---

## Known limitations (accurate)

- Contact: **501** stub — no email delivery
- Legal: **placeholder** — not counsel-approved
- Assets: no default client **favicon/OG**
- Packages: **none** — single repo
- CMS / admin / auth / ecommerce / booking / generator: **Future-Only**

---

*Review version: Sprint 060. Sync: [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md).*
