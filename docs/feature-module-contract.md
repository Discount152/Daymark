# Feature module contract

Defines how **feature modules** are shaped, what they own, and how routes and Core should consume them.

Related: [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md), [`framework-roadmap.md`](framework-roadmap.md), [`core-api.md`](core-api.md), [`core-boundary.md`](core-boundary.md), [`content-architecture.md`](content-architecture.md), [`architecture.md`](architecture.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md), [`module-governance.md`](module-governance.md), [`implementation-rules.md`](implementation-rules.md).


---

## 1. Purpose

Feature modules represent **reusable business capabilities**—services, gallery, FAQ, testimonials, team, contact—not one client’s copy.

They provide:

- **Types** — contracts for records (`Service`, `Faq`, …)
- **Data helpers** — thin readers over `src/content/` (future CMS adapter seam)
- **Components** — feature-specific UI when generic primitives are not enough

Feature modules should remain **content-agnostic**: they read authored data; they do not embed starter marketing strings.

---

## 2. Current module shape

Intended layout:

```
src/features/<feature>/
  components/   # optional — feature UI (e.g. ContactForm)
  data/         # getters reading src/content
  types/        # feature-specific types
```

**Not every module needs all folders yet.** Do not create empty folders to match the ideal—add `components/` when reusable feature UI exists.

Current repo:

| Module | `types/` | `data/` | `components/` |
| ------ | -------- | ------- | ------------- |
| services | yes | yes | — |
| gallery | yes | yes | yes |
| faq | yes | yes | — |
| testimonials | yes | yes | — |
| team | yes | yes | — |
| contact | yes | yes | yes |

---

## 3. Content ownership rule

| Layer | Owns |
| ----- | ---- |
| `src/content/` | **Authored** starter/client copy and records |
| `src/features/*/types/` | Feature **contracts** (field shapes) — **defined explicitly**, not `typeof` content |
| `src/features/*/data/` | **Helpers** that import from content and return typed data |
| `src/features/*/components/` | **Reusable feature UI** receiving props/content via helpers or route composition |
| `src/app/*/page.tsx` | **Composition** — wire content, helpers, Core, features |

**Type direction:** Feature types own the reusable shape; authored content **conforms** via `satisfies ContactPageModel` (or equivalent). Do not derive feature types from content objects.

**Contact example (Sprint 021):** `ContactPageModel` and `ContactFormLabels` in `src/features/contact/types/`; `contactPageContent` in `src/content/pages/` satisfies the feature type.

**Boundary audit (Sprint 022):** All six modules audited — see [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md). No urgent `types/` → content coupling remains.

**Important:** Feature modules must **not duplicate** authored content arrays in `data/` files. Getters import from `src/content/**` and re-export or map—see `getServices()`, `getFaqs()`, etc.

Page-level framing copy lives in `src/content/pages/` or feature content files (e.g. `gallery.content.ts` exports both page intro and items).

---

## 4. Dependency direction

Allowed import flow:

```
app routes
  → Core components (`@/components/*`)
  → feature helpers/components (`@/features/*`)
  → content modules (`@/content/*`) for page composition
  → config (`@/config/*`)

feature modules
  → Core utilities/components (`@/lib/*`, `@/components/ui/*`)
  → own types
  → src/content (from data/ helpers only)
  → should NOT import unrelated feature modules

Core (ui/, lib/)
  → should NOT import feature modules (exception: type-only imports in starter sections — see audit)
  → should NOT import client content modules
```

**Routes** are the composition layer—they may import content directly for page copy and feature helpers for records.

---

## 5. Current modules

### Services — `src/features/services/`

| Owns | Content-owned |
| ---- | ------------- |
| `Service` type (`slug`, `title`, `description`, optional `detailBody`) | Service records in `src/content/services/services.content.ts` |
| `getServices()`, `getServiceBySlug()` | Services page framing in `src/content/pages/services.content.ts` |

**Future:** Service card component, richer detail sections, CMS adapter behind getters.

---

### Gallery — `src/features/gallery/`

**Assets:** Optional `image` per item; starter omits images. Client workflow: [`gallery-asset-workflow.md`](gallery-asset-workflow.md).

| Owns | Content-owned |
| ---- | ------------- |
| `GalleryImage`, `GalleryItem` types | Items + page intro in `src/content/gallery/gallery.content.ts` |
| `getGalleryItems()` | Titles, descriptions, optional `image` per item |
| `GalleryCard`, `GalleryGrid` | Alt text via `image.alt` when image provided |

**Current (Sprint 016):** Optional `image: { src, alt }` on items; `<Image>` when set; placeholder text when omitted. Starter items omit `image`.

**Future:** Lightbox, filters—deferred; no upload pipeline.

---

### FAQ — `src/features/faq/`

| Owns | Content-owned |
| ---- | ------------- |
| `Faq` type | Questions/answers in `src/content/faqs/faqs.content.ts` |
| `getFaqs()` | Page intro + CTA copy in same file |

**Future:** Shared accordion component if pattern repeats beyond native `<details>`.

---

### Testimonials — `src/features/testimonials/`

| Owns | Content-owned |
| ---- | ------------- |
| `Testimonial` type | Records in `src/content/testimonials/testimonials.content.ts` |
| `getTestimonials()` | Page intro, disclaimer in `src/content/pages/testimonials.content.ts` |

**Future:** Testimonial card component, CMS source.

---

### Team — `src/features/team/`

| Owns | Content-owned |
| ---- | ------------- |
| `TeamMember` type | Records in `src/content/team/team.content.ts` |
| `getTeamMembers()` | Page intro in `src/content/pages/team.content.ts` |

**Future:** Team card with photo slot, CMS source.

---

### Contact — `src/features/contact/`

| Owns | Content-owned |
| ---- | ------------- |
| `ContactPageModel` / form label types | `src/content/pages/contact.content.ts` |
| `getContactPageContent()` | Intro, labels, office note, form note |
| `ContactForm` component | All visible strings via props from content |

**API:** Posts to Core route `src/app/api/contact/route.ts` (501 stub).

**Provider boundary (Sprint 020):** Contact is the reference feature module for a future **provider adapter** seam—UI and form stay provider-agnostic; delivery belongs behind `/api/contact` + swappable adapter. Launch outcomes: [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md). Sprint 063 evidence: [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md). API contract: [`contact-provider-contract.md`](contact-provider-contract.md).

**Future:** Provider adapter in API route or feature service layer—form contract stays props-driven.

---

## 6. Module maturity levels

Full audit: [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md). Checklist: [`module-maturity-checklist.md`](module-maturity-checklist.md).

**Do not force modules up the ladder before real reuse justifies it.**

| Level | Description | Example today |
| ----- | ----------- | ------------- |
| **0 — Content only** | Records in content; route renders inline | Gallery grid UI in route (no feature component) |
| **1 — Content + types/helpers** | Typed getters over content | — (gallery moved to Level 2) |
| **2 — Reusable feature components** | Feature UI extracted | gallery (`GalleryCard`, `GalleryGrid`), contact (`ContactForm`) |
| **3 — Adapter-ready** | Getter interface stable; swap content source | services, faq (ready for CMS behind getters) |
| **4 — Package candidate** | Stable API + tests + no starter coupling | None yet |

### Current classification

Sprint 015 audit — see [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) for gaps and recommended order.

| Module | Level | Notes |
| ------ | ----- | ----- |
| services | 3 | Getters + types; detail body in content (Sprint 011) |
| gallery | 2 | `GalleryCard` / `GalleryGrid`; optional `image`; Sprint 016 |
| faq | 3 | Helpers; route uses native details |
| testimonials | 3 | Helpers; cards inline in route |
| team | 3 | Helpers; cards inline in route |
| contact | 2 | Form component + getter; API stub in Core |

---

## 7. Future adapter rule

When CMS or database sources arrive:

- **Replace helper internals** — e.g. `getServices()` reads from CMS instead of `services.content.ts`
- **Keep return types stable** — routes and components continue using `Service[]`, `Faq[]`, etc.
- **Avoid route rewrites** — composition in `page.tsx` should not change dramatically
- **Content files** may become generated, synced, or deprecated per client—helpers absorb the switch

Example:

```ts
// Today
import { services } from "@/content/services/services.content";
export function getServices(): Service[] { return services; }

// Future (conceptual)
export async function getServices(): Promise<Service[]> {
  return cmsClient.getCollection("services");
}
```

Routes adopt async data fetching when needed—types and component props stay the same.

---

## 8. Import / boundary audit

**Sprint 012 audit** — initial patterns documented below.

**Sprint 013 re-audit** — `src/components/sections/` after prop decoupling:

| Area | Result |
| ---- | ------ |
| `src/components/sections/` | **No** imports from `@/content/`, `@/config/`, or `@/features/` |
| `src/components/ui/` | Clean — no content/config/feature imports |
| `src/components/layout/` | **No** `@/config/` imports in `SiteHeader` / `SiteFooter` (Sprint 018)—props from `layout.tsx` |
| `src/lib/` | Clean — no content/feature imports |

### Clean patterns observed

- Routes compose `@/content/*` + `@/features/*/data` + Core components — **correct**
- Feature `data/` helpers import only their own types + `src/content/*` — **correct**
- No cross-feature imports — **correct**
- Section components accept generic props; homepage route prepares module lists — **correct (Sprint 013)**

### Remaining documented exceptions

| Location | Issue | Severity |
| -------- | ----- | -------- |
| `src/app/layout.tsx` | Imports `@/config/*` for header/footer props | Expected — composition layer owns config wiring |
| `src/app/sitemap.ts` | Imports `getServices()` from features | Acceptable — metadata plumbing |
| `PlannedModulesSection` | Reference-site roadmap UI with default demo headings | Low — starter-coupled purpose; data via props |

**Resolved Sprint 018:** `SiteHeader` / `SiteFooter` no longer import config directly.

**Sprint 012 exceptions resolved in Sprint 013:** homepage sections no longer import `home.content.ts` types; `PlannedModulesSection` no longer reads `featuresConfig` or `Service` type internally.

### No violations found

- Core UI and generic sections do not import authored content
- Feature modules do not duplicate content arrays in helpers
- No cyclic feature ↔ feature dependencies

---

*Feature module contract version: Sprint 013.*
