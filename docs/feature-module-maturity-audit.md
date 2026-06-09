# Feature module maturity audit

Sprint 015 audit of AtlasFront **feature modules** under `src/features/`—maturity levels, gaps, and prioritized improvement order.

Related: [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md), [`feature-module-contract.md`](feature-module-contract.md), [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md), [`module-governance.md`](module-governance.md), [`framework-backlog.md`](framework-backlog.md), [`core-boundary.md`](core-boundary.md).

**Latest sync:** Sprint 107 — HEAD at `004be49`; levels updated after hardening chain 102–106 — [`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md).

**Hardening roadmap (Sprint 101):** Implementation order — [`module-recipe-hardening-roadmap.md`](module-recipe-hardening-roadmap.md) — **chain complete** (102–106).

**Gallery hardening (Sprint 102):** [`gallery-module-hardening-implementation-report.md`](gallery-module-hardening-implementation-report.md).

**Team/services UI (Sprint 104):** [`team-services-module-hardening-implementation-report.md`](team-services-module-hardening-implementation-report.md).

**Contact boundary (Sprint 105):** Shared API codes, studio panel, delivery notice — [`contact-module-boundary-hardening-implementation-report.md`](contact-module-boundary-hardening-implementation-report.md). Provider still gated.

**Testimonials / FAQ UI (Sprint 106):** `TestimonialCard`, `TestimonialsGrid`, `FaqList` — [`testimonials-faq-module-hardening-implementation-report.md`](testimonials-faq-module-hardening-implementation-report.md).

**Contact provider planning (Sprint 108):** Delivery deferred; main stays 501 — [`contact-provider-implementation-planning.md`](contact-provider-implementation-planning.md).

---

## 1. Purpose

This audit evaluates current reusable feature modules and identifies **maturity gaps** before intentional implementation work.

It answers:

- What modules exist today?
- What maturity level is each at?
- What does the module own vs what stays in content/routes?
- What must improve before a module is truly reusable or adapter-ready?
- **Which module should be improved next?**

This is **framework/library** work—not demo-site polish.

---

## 2. Maturity levels

Reuses the model from [`feature-module-contract.md`](feature-module-contract.md):

| Level | Name | Description |
| ----- | ---- | ----------- |
| **0** | Content only | Records in content; route renders UI inline |
| **1** | Content + types/helpers | Typed getters read `src/content/` |
| **2** | Reusable feature components | Feature UI extracted; generic props |
| **3** | Adapter-ready | Helper contracts stable; CMS/API can replace internals |
| **4** | Package/module candidate | Stable API, docs, limited coupling, multi-client need |

**Do not force modules up the ladder** before real reuse justifies the work ([`module-maturity-checklist.md`](module-maturity-checklist.md)).

---

## 3. Module summary table

| Module | Level | Module owns | Content / route owns | Main gaps | Recommended next step |
| ------ | ----- | ----------- | -------------------- | --------- | --------------------- |
| **services** | **2** | `ServiceCard`, `ServicesList`, getters, types | Records + page framing; detail layout in `/services/[slug]` route | Detail page layout not extracted | Defer detail component until reuse need |
| **gallery** | **2** | `GalleryCard`, `GalleryGrid`, `gallery-readiness`, getters | Page intro + route CTAs in content/route | Lightbox/filters/upload; starter items omit `image` | Add `image` in fork when assets exist |
| **faq** | **2** | `FaqAccordionItem`, `FaqList`, getters, types | Page intro/CTA; route composes list | Recipe `faqPreview` inline | Wire `FaqList` only if preview parity needed |
| **testimonials** | **2** | `TestimonialCard`, `TestimonialsGrid`, `testimonial-readiness`, getters | Records + disclaimer; `verified?` readiness | Recipe previews inline; starter unverified | Mark `verified: true` for real quotes |
| **team** | **2** | `TeamMemberCard`, `TeamGrid`, `team-readiness`, getters | Records + page intro; optional `photo` | Starter omits photos | Add `photo` when headshots exist |
| **contact** | **2** | `ContactForm`, `ContactStudioPanel`, `ContactDeliveryNotice`, boundary libs | Page copy; `siteConfig` studio injected at route | No provider adapter | Provider sprint when Outcome 3 required (gated) |

---

## 4. Per-module audit

### Module: services

**Path:** `src/features/services/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/service.types.ts`, `data/get-services.ts`, `data/get-service-by-slug.ts` |
| **Components** | `ServiceCard`, `ServicesList` (Sprint 104) |
| **Content source** | `src/content/services/services.content.ts` (records); `src/content/pages/services.content.ts` (page framing + detail labels) |
| **Types** | `Service`: `slug`, `title`, `description`, optional `detailBody` |
| **Helpers** | `getServices()`, `getServiceBySlug(slug)` — sync, read static content |
| **Routes** | `/services` — `ServicesList`; `/services/[slug]` — detail layout in route; `sitemap.ts` |
| **Dependencies** | Content only; no cross-feature imports |
| **Reusable now** | Types, getters, list card components; empty state in `ServicesList` |
| **Starter/reference-owned** | Detail page layout, breadcrumb, CTAs from `servicesPageContent` |
| **Maturity** | **Level 2** — list UI extracted; getters adapter-ready |
| **Gaps** | Detail layout in route; no per-service rich fields (features list, pricing) |
| **Recommended next** | Extract detail shell only if second consumer appears; extend `Service` when client needs |

---

### Module: gallery

**Path:** `src/features/gallery/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/gallery.types.ts`, `data/get-gallery-items.ts`, `components/gallery-card.tsx`, `components/gallery-grid.tsx` |
| **Components** | `GalleryCard`, `GalleryGrid` |
| **Content source** | `src/content/gallery/gallery.content.ts` (`galleryPageContent` + `galleryItems`) |
| **Types** | `GalleryImage` (`src`, `alt`, optional dimensions); `GalleryItem`: `id`, `title`, optional `description`, `category`, `featured`, optional `image` |
| **Helpers** | `getGalleryItems()` |
| **Routes** | `/gallery` — uses `GalleryGrid`; placeholder when `image` omitted |
| **Dependencies** | Content only |
| **Reusable now** | Types, getters, card/grid components; `<Image>` when `image` provided |
| **Starter/reference-owned** | Route CTAs ("Discuss a shoot"); starter items omit `image` |
| **Maturity** | **Level 2** — feature components extracted (Sprint 016) |
| **Gaps** | No lightbox, filters, or upload; starter has no real gallery assets yet |
| **Recommended next** | Add `image` to content when client supplies `public/images/gallery/` assets; defer lightbox |

---

### Module: faq

**Path:** `src/features/faq/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/faq.types.ts`, `data/get-faqs.ts` |
| **Components** | `FaqAccordionItem`, `FaqList` (Sprint 106) |
| **Content source** | `src/content/faqs/faqs.content.ts` (page intro, CTA, `faqs` array) |
| **Types** | `Faq`: `question`, `answer` |
| **Helpers** | `getFaqs()` |
| **Routes** | `/faq` — composes `FaqList`; native details/summary in feature component |
| **Dependencies** | Content only |
| **Reusable now** | Types, getter, `FaqList` / `FaqAccordionItem` |
| **Starter/reference-owned** | CTA section wiring; readiness intro in page content |
| **Maturity** | **Level 2** — accordion extracted (Sprint 106); getters adapter-ready |
| **Gaps** | None for module routes; recipe previews wired Sprint 109 |
| **Recommended next** | Extend `Faq` fields only when client needs |

---

### Module: testimonials

**Path:** `src/features/testimonials/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/testimonial.types.ts`, `data/get-testimonials.ts` |
| **Components** | `TestimonialCard`, `TestimonialsGrid`, `testimonial-readiness` (Sprint 106) |
| **Content source** | `src/content/testimonials/testimonials.content.ts` (records); `src/content/pages/testimonials.content.ts` (intro, disclaimer) |
| **Types** | `Testimonial`: core fields + optional `verified`, `rating`, `publishedAt` |
| **Helpers** | `getTestimonials()` |
| **Routes** | `/testimonials` — grid + readiness note; page disclaimer retained |
| **Dependencies** | Content only |
| **Reusable now** | Types, getter, card/grid, readiness helpers |
| **Starter/reference-owned** | Page disclaimer; demo quotes without `verified: true` |
| **Maturity** | **Level 2** — grid UI extracted (Sprint 106); getters adapter-ready |
| **Gaps** | Starter fiction not verified |
| **Recommended next** | Set `verified: true` when publishing real quotes |

---

### Module: team

**Path:** `src/features/team/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/team.types.ts`, `data/get-team-members.ts`, `lib/team-readiness.ts` |
| **Components** | `TeamMemberCard`, `TeamGrid` (Sprint 104) |
| **Content source** | `src/content/team/team.content.ts`; `src/content/pages/team.content.ts` |
| **Types** | `TeamMember` + optional `photo` (`src`, `alt`) |
| **Helpers** | `getTeamMembers()` |
| **Routes** | `/team` — `TeamGrid` with readiness note |
| **Dependencies** | Content only |
| **Reusable now** | Types, getter, card/grid, photo placeholder honesty |
| **Starter/reference-owned** | Starter roster without photos |
| **Maturity** | **Level 2** — grid UI extracted; getters adapter-ready |
| **Gaps** | Starter has no headshots; partial photo state possible in forks |
| **Recommended next** | Add `photo` per member when assets exist in `public/` |

---

### Module: contact

**Path:** `src/features/contact/`

| Area | Detail |
| ---- | ------ |
| **Files** | `types/contact.types.ts`, `data/get-contact-page-content.ts`, `lib/contact-api.ts`, `lib/contact-delivery-boundary.ts` |
| **Components** | `ContactForm`, `ContactStudioPanel`, `ContactDeliveryNotice` (Sprint 105) |
| **Content source** | `src/content/pages/contact.content.ts` |
| **Types** | `ContactPageModel`, `ContactStudioInfo`, form labels — feature-owned (Sprint 021+) |
| **Helpers** | `getContactPageContent()` |
| **API** | `POST /api/contact` — **501** via shared `contact-api.ts` |
| **Routes** | `/contact` — boundary notice, studio panel, form; `siteConfig.business` injected once |
| **Dependencies** | Core UI; Core API route |
| **Reusable now** | Honest 501 UX; outcome copy; studio panel; shared API codes |
| **Starter/reference-owned** | Route wires `siteConfig` into studio panel |
| **Maturity** | **Level 2** — boundary hardened; delivery not adapter-ready |
| **Gaps** | No provider adapter; no rate limit/spam layer |
| **Recommended next** | Provider implementation when Outcome 3 required (gated, client-fork) |

**Future considerations (document only):** rate limiting, honeypot, provider webhooks, CRM adapter—none implemented.

---

## 5. Cross-module observations

### Content ownership — consistent

- All authored records live in `src/content/`.
- All feature `data/` helpers import from content—**no duplicated arrays** in features.
- Page-level framing split: `src/content/pages/*.content.ts` vs feature folders (services, gallery, faqs).

### Helper naming — consistent

Pattern: `getServices()`, `getGalleryItems()`, `getFaqs()`, `getTestimonials()`, `getTeamMembers()`, `getContactPageContent()`.

### Types location — consistent

Each module: `src/features/<name>/types/*.types.ts`.

### Route composition — consistent pattern

Routes import page content for metadata/heroes + feature helpers for records. Exceptions:

- `/contact` metadata uses `contactPageContent` directly while page body uses `getContactPageContent()` — minor duplication of import path, not data duplication (acceptable route composition).
- Gallery/FAQ routes include **hardcoded route CTAs or footer notes** — starter leakage in routes, not modules (document in backlog if needed).

### Missing reusable feature components

**Gallery**, **contact**, **team**, **services**, **testimonials**, and **faq** have Level 2 feature components (Sprints 102–106). Recipe homepage previews may still use inline markup until a second consumer warrants wiring shared components.

### Adapter-readiness

| Module | Adapter-ready data layer? | Blocker for CMS swap |
| ------ | ------------------------- | -------------------- |
| services | Yes | Async getters if CMS needs fetch |
| gallery | Yes | Starter items may omit `image`; add assets in `public/` for production |
| faq | Yes | — |
| testimonials | Yes | — |
| team | Yes | Starter omits `photo`; readiness helpers document state |
| contact | No | Provider + decoupled types |

### Spot check (Sprint 015; contact types Sprint 021; full audit Sprint 022)

- No helpers import unrelated feature modules.
- ~~`contact.types.ts` imports content for `typeof`~~ — **resolved Sprint 021**.
- **Sprint 022:** All six modules **Clean** — no `types/` → `@/content/` imports. See [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md).
- Routes generally use helpers for records; page content imported for framing — correct.

---

## 6. Recommended module improvement order

**Not automatic next sprints**—select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) and [`framework-backlog.md`](framework-backlog.md).

### Now (highest framework leverage — candidates)

1. ~~**Contact — launch boundary polish**~~ — **Done** Sprint 063 — [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md).
2. ~~**Contact — provider contract decision**~~ — **Done** Sprint 045 (`contact-provider-contract.md`, selection criteria, launch gate).
3. ~~**Header/footer config-coupling**~~ — **Done** Sprint 018.

### Next (when reuse or client demands)

3. ~~**Gallery — optional image / asset workflow polish**~~ — **Done** Sprint 064 — [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md).
4. ~~**Services — `ServiceCard` + list**~~ — **Done** Sprint 104.
5. ~~**Team — photo + card**~~ — **Done** Sprint 104 (optional `photo`; starter photo-less).
6. ~~**FAQ / testimonials — shared list components**~~ — **Done** Sprint 106.
7. ~~**Recipe previews — wire `FaqList` / `TestimonialsGrid`**~~ — **Done** Sprint 109.
8. **Services — detail layout component** — Only if second consumer beyond `/services/[slug]`.

### Later

9. **CMS adapters** — Behind existing getters per module.
10. **Level 4 packaging** — No module qualifies yet ([`package-extraction-notes.md`](package-extraction-notes.md)).
11. **Contact hardening** — Rate limits, spam, CRM—after provider exists.

---

## 7. Decision rule

> **Improve a module when it increases AtlasFront reuse, adapter readiness, or client-fork success—not when it only makes the starter website prettier.**

Examples:

- **Do:** Gallery `src` + component (enables real client galleries).
- **Do:** Contact provider contract (enables production forms).
- **Defer:** Recipe preview wiring until parity with module routes is required.
- **Defer:** Contact provider until Outcome 3 and real client scope (gated).

Align with [`starter-freeze-policy.md`](starter-freeze-policy.md) and [`module-governance.md`](module-governance.md).

---

## Known limitations (accurate)

- Contact: **501** stub — no email delivery
- Gallery: **placeholder when `image` omitted** — starter items have no real assets; `<Image>` renders when `image` is set
- Legal: placeholder copy — not counsel-approved
- Assets: no default client favicon/OG
- Packages: none — single repo
- `PlannedModulesSection`: reference-specific (not a feature module)

---

*Audit date: Sprint 015; gallery Level 2: Sprint 016; hardening chain: Sprints 102–106; full re-sync: Sprint 107 — [`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md).*
