# Feature content boundary audit

Audits whether AtlasFront **feature modules** correctly separate reusable feature types from starter/reference authored content.

Related: [`feature-module-contract.md`](feature-module-contract.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md), [`contact-provider-contract.md`](contact-provider-contract.md), [`implementation-rules.md`](implementation-rules.md).

Sprint 022 — audit only; **no module refactors** in this sprint.


---

## Purpose

After Sprint 021 fixed Contact’s reversed type boundary (`typeof contactPageContent`), this audit asks:

- Which modules already follow **feature type → content conforms**?
- Which `types/` files incorrectly import or derive from `src/content/`?
- Which patterns are acceptable in `data/` helpers only?
- Which modules need a **future focused cleanup sprint**?

This doc produces a **refactor candidate ledger**—not drive-by code changes.

---

## Boundary rule

| Layer | Owns |
| ----- | ---- |
| `src/content/` | Authored starter/client copy and records |
| `src/features/*/types/` | Reusable feature-specific types (**explicit**, not `typeof` content) |
| `src/features/*/data/` | Helpers that read content and return feature-owned types |
| `src/features/*/components/` | Reusable feature UI (props-driven; no content imports) |

**Correct direction:**

```txt
feature-owned type → content conforms to type
```

Examples: `satisfies ContactPageModel`, `export const services: Service[]`, `export const faqs: Faq[]`.

**Incorrect direction:**

```ts
// in src/features/*/types/*
import { someContent } from "@/content/...";
export type SomeModel = typeof someContent;
```

**Acceptable in `data/` only:**

```ts
import { services } from "@/content/services/services.content";
export function getServices(): Service[] { return services; }
```

---

## Audit summary

| Module | Level | `types/` imports content? | Content-derived types? | Content conforms to feature types? | Finding |
| ------ | ----- | ------------------------- | ---------------------- | -------------------------------- | ------- |
| **services** | 3 | No | No | Yes (`Service[]`) | **Clean** |
| **gallery** | 2 | No | No | Yes (`GalleryItem[]`) | **Clean** |
| **faq** | 3 | No | No | Yes (`Faq[]`) | **Clean** |
| **testimonials** | 3 | No | No | Yes (`Testimonial[]`) | **Clean** |
| **team** | 3 | No | No | Yes (`TeamMember[]`) | **Clean** |
| **contact** | 2 | No | No (fixed Sprint 021) | Yes (`satisfies ContactPageModel`) | **Clean** |

**Search performed (Sprint 022):** No `@/content` imports under `src/features/**/types/`. No `typeof` content-derived feature types except runtime `typeof` in `ContactForm` (unrelated). All `@/content` imports in features are in `data/` helpers only.

---

## Module findings

### Services

| Item | Detail |
| ---- | ------ |
| **Maturity** | Level 3 |
| **Types** | `src/features/services/types/service.types.ts` — explicit `Service` |
| **Content** | `src/content/services/services.content.ts` — `services: Service[]` |
| **Helpers** | `getServices()`, `getServiceBySlug()` — import content in `data/` only |
| **Components** | None (UI in routes) |
| **Classification** | **Clean** |

Page framing (`src/content/pages/services.content.ts`) is route-owned copy—not a feature type boundary issue.

---

### Gallery

| Item | Detail |
| ---- | ------ |
| **Maturity** | Level 2 |
| **Types** | `GalleryImage`, `GalleryItem` — explicit |
| **Content** | `galleryItems: GalleryItem[]`; `galleryPageContent` uses `as const` for page intro |
| **Helpers** | `getGalleryItems()` — `data/` imports `galleryItems` only |
| **Components** | `GalleryCard`, `GalleryGrid` — props only; no content imports |
| **Classification** | **Clean** |

**Note:** No feature-owned **page model** type for `galleryPageContent` (unlike Contact). Page intro remains content-local—acceptable; optional consistency improvement only.

---

### FAQ

| Item | Detail |
| ---- | ------ |
| **Maturity** | Level 3 |
| **Types** | `Faq` — explicit |
| **Content** | `faqs: Faq[]`; `faqPageContent` as page framing |
| **Helpers** | `getFaqs()` — `data/` only |
| **Components** | None (accordion in route) |
| **Classification** | **Clean** |

---

### Testimonials

| Item | Detail |
| ---- | ------ |
| **Maturity** | Level 3 |
| **Types** | `Testimonial` — explicit |
| **Content** | `testimonials: Testimonial[]`; page intro/disclaimer in `pages/testimonials.content.ts` |
| **Helpers** | `getTestimonials()` — `data/` only |
| **Components** | None (cards in route) |
| **Classification** | **Clean** |

---

### Team

| Item | Detail |
| ---- | ------ |
| **Maturity** | Level 3 |
| **Types** | `TeamMember` — explicit |
| **Content** | `teamMembers: TeamMember[]`; page intro in `pages/team.content.ts` |
| **Helpers** | `getTeamMembers()` — `data/` only |
| **Components** | None (cards in route) |
| **Classification** | **Clean** |

---

### Contact

| Item | Detail |
| ---- | ------ |
| **Maturity** | Level 2 |
| **Types** | `ContactPageModel`, `ContactFormLabels` — explicit (Sprint 021) |
| **Content** | `contactPageContent satisfies ContactPageModel` |
| **Helpers** | `getContactPageContent(): ContactPageModel` |
| **Components** | `ContactForm` — props only; posts to `/api/contact` (501 stub) |
| **Classification** | **Clean** — reference pattern for page-level feature types |

Provider delivery remains **future-only** — [`contact-provider-contract.md`](contact-provider-contract.md).

---

## Refactor candidate ledger

| Module | Finding category | Evidence | Risk | Recommended action | Priority |
| ------ | ---------------- | -------- | ---- | -------------------- | -------- |
| **services** | Clean | Explicit `Service`; `services: Service[]`; no types→content imports | None | None required | **Defer** |
| **gallery** | Low-risk future cleanup | Record types clean; `galleryPageContent` has no feature page model type | Low | Optional: add `GalleryPageContent` + `satisfies` in a future sprint if page model reuse needed | **Later** |
| **faq** | Low-risk future cleanup | Same as gallery for `faqPageContent` | Low | Optional page model type + `satisfies` | **Later** |
| **testimonials** | Clean | `Testimonial[]`; page copy in `pages/` | None | None required | **Defer** |
| **team** | Clean | `TeamMember[]`; page copy in `pages/` | None | None required | **Defer** |
| **contact** | Clean | Sprint 021 decoupling complete | None | None required; provider sprint separate | **Defer** |
| **All modules** | Low-risk future cleanup | Most arrays use `: Type[]` not `satisfies Type[]` | Low | Optional consistency pass—single module at a time via checklist | **Later** |

**No module requires a boundary sprint at Now or Next priority** after Sprint 021.

Future module-specific cleanups must be **green-lit individually** via [`sprint-decision-checklist.md`](sprint-decision-checklist.md)—not broad refactors.

---

## Recommended next action

**No urgent boundary cleanup sprint is required.**

The only confirmed **Needs focused boundary sprint** issue (Contact `typeof` coupling) was resolved in Sprint 021.

Optional future work (only if reuse justifies):

1. **Contact provider implementation** — when a real client launch needs delivery ([`contact-provider-contract.md`](contact-provider-contract.md))
2. **Page model types for gallery/faq** — Later, if multiple routes consume the same page framing
3. **Adopt `satisfies` on content arrays** — Later consistency polish per module

Otherwise proceed with governance-driven implementation candidates from [`framework-backlog.md`](framework-backlog.md).

---

## Non-capabilities / out of scope

This audit does **not** add or imply:

- Contact delivery or provider integrations
- Package extraction or npm exports
- Generator / CLI
- CMS / admin / auth / ecommerce
- Starter-site visual polish
- Broad multi-module refactors

---

## Review triggers

Revisit this audit when:

- A module-specific boundary cleanup sprint completes
- A new feature module is added under `src/features/`
- First **real** client fork surfaces type/content friction
- Before package extraction or generator/CLI work
- If a `types/` file begins importing `@/content/` again

---

*Audit version: Sprint 022.*
