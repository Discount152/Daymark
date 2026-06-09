# Module And Recipe Hardening Roadmap

**Sprint 101 — planning only.** Durable roadmap for hardening existing AtlasFront feature modules and homepage recipes after the docs/workflow OS closed (097) and Sprint 100 chose product/code work. **No implementation in this sprint.**

Related: [`product-code-roadmap-decision.md`](product-code-roadmap-decision.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`feature-module-contract.md`](feature-module-contract.md), [`client-homepage-recipes.md`](client-homepage-recipes.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`gated-work-registry.md`](gated-work-registry.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

**Inspection baseline (Sprint 101):** commit `4c9b16b`; `pnpm lint`, `typecheck`, `build` pass; **27 app routes**; six feature modules; six client homepage recipes + `frameworkReference` at `/`.

---

## Required decision output

| Field | Value |
| ----- | ----- |
| **Modules/recipes to harden first** | **Gallery** (P0 implementation), then **homepage recipe variation** (P0 clone-risk), then **team** + **services** route UI (P1), then **contact boundary** (P1, not provider), then **faq** / **testimonials** (P2) |
| **Recommended Sprint 102** | `AtlasFront Sprint 102 — Gallery Module Hardening Implementation` (**done** — [`gallery-module-hardening-implementation-report.md`](gallery-module-hardening-implementation-report.md)) |
| **Recommended Sprint 103** | `AtlasFront Sprint 103 — Homepage Recipe Variation Hardening` (**done** — [`homepage-recipe-variation-hardening-report.md`](homepage-recipe-variation-hardening-report.md)) |
| **Recommended Sprint 104** | `AtlasFront Sprint 104 — Team And Services Module UI Hardening` (**done** — [`team-services-module-hardening-implementation-report.md`](team-services-module-hardening-implementation-report.md)) |
| **Recommended Sprint 105** | `AtlasFront Sprint 105 — Contact Module Boundary Hardening` (**done** — [`contact-module-boundary-hardening-implementation-report.md`](contact-module-boundary-hardening-implementation-report.md)) |
| **Recommended Sprint 106** | `AtlasFront Sprint 106 — Testimonials And FAQ UI Hardening` (**done** — [`testimonials-faq-module-hardening-implementation-report.md`](testimonials-faq-module-hardening-implementation-report.md)) |
| **Recommended Sprint 107** | `AtlasFront Sprint 107 — Module And Recipe Hardening Review` (**done** — [`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md)) |
| **Workflow-doc polish** | **Stopped** |
| **Gated items** | Unchanged — [`gated-work-registry.md`](gated-work-registry.md) |

---

## Client-ready baseline (definition)

A module or recipe is **client-ready baseline** when it is:

| Criterion | Meaning |
| --------- | ------- |
| Generic and reusable | No fake client brand; starter copy is clearly replaceable |
| Content-swappable | Records live in `src/content/`; getters/types stable |
| Honest behavior | No fake success (contact), no fake images claimed as portfolio proof (gallery) |
| Source/docs agree | Public matrix and module docs match actual routes and components |
| No gated promises | No CMS/admin/ecommerce/booking/provider unless explicitly scoped later |
| Differentiation-ready | Combined with visual preset + content + slot omission, avoids “logo swap only” output |

**Not client-ready baseline** means usable in a fork with manual work but **needs hardening** before treating as a default quality bar for serious client delivery.

---

## 1. Feature module inventory

| Module | Purpose | Source files | Content / data | Routes | Maturity (audit) | Limitations | Hardening opportunities |
| ------ | ------- | ------------ | -------------- | ------ | ---------------- | ------------- | ------------------------ |
| **services** | Service list + detail | `ServiceCard`, `ServicesList`, getters | `content/services/`, `content/pages/services.content.ts` | `/services`, `/services/[slug]`, sitemap | **Level 2** | Detail layout in route | Optional detail shell if reuse appears |
| **gallery** | Visual grid | `GalleryCard`, `GalleryGrid`, `gallery-readiness`, getters | `content/gallery/gallery.content.ts` | `/gallery` | **Level 2** | Starter items omit `image`; no lightbox/upload | Add images in fork; defer lightbox |
| **faq** | Q&A list | `FaqAccordionItem`, `FaqList`, getters | `content/faqs/faqs.content.ts` | `/faq`, recipe `faqPreview` | **Level 2** | — | — |
| **testimonials** | Social proof | `TestimonialCard`, `TestimonialsGrid`, readiness, getters | `content/testimonials/`, pages content | `/testimonials`, recipe previews | **Level 2** | Starter unverified | `verified: true` for real quotes |
| **team** | People grid | `TeamMemberCard`, `TeamGrid`, `team-readiness`, getters | `content/team/`, pages content | `/team` | **Level 2** | Starter photo-less | Add `photo` when assets exist |
| **contact** | Lead capture | Form, studio panel, delivery notice, boundary libs | `content/pages/contact.content.ts` | `/contact`, `POST /api/contact` | **Level 2** | **501** stub; provider gated | Provider in client fork when Outcome 3 |

**Framework vs starter:** Modules are **framework-owned** under `src/features/`. Routes compose feature components; recipe homepage previews may still use inline markup until wired.

---

## 2. Module readiness classification

| Module | Classification | Rationale |
| ------ | -------------- | --------- |
| services | **Client-ready baseline** | List UI extracted; detail layout remains in route |
| gallery | **Client-ready baseline** (honest starter) | Components + readiness; starter has **zero** real images — placeholders honest |
| faq | **Client-ready baseline** | `FaqList` on `/faq`; recipe previews optional wire |
| testimonials | **Client-ready baseline** (honest demo) | Grid + `verified` readiness; replace starter fiction for launch |
| team | **Client-ready baseline** (honest starter) | Optional `photo` + readiness; starter photo-less by design |
| contact | **Client-ready baseline** (honesty) | Boundary hardened; provider **gated** |

---

## 3. Recipe inventory

| Recipe | Purpose | Component + content | Preview route | Flexibility | Limitations | No-clone / hardening |
| ------ | ------- | ------------------- | ------------- | ----------- | ------------- | -------------------- |
| **frameworkReference** | AtlasFront demo homepage | `src/app/page.tsx` + `home.content.ts` | `/` | Module roadmap sections | Not a client default | Keep separate from client recipes |
| **serviceBusiness** | Service-led SMB | `service-business-homepage.tsx` + `service-business-home.content.ts` | `/recipes/service-business` | Optional slots via omission (Sprint 031) | Shares Core section rhythm with other recipes | Slot + copy variation; visual preset required |
| **studioPortfolio** | Gallery/portfolio-led | `studio-portfolio-homepage.tsx` + content | `/recipes/studio-portfolio` | Optional slots | Depends on gallery module quality for credibility | Tie gallery hardening to this recipe’s proof path |
| **localBusiness** | Location/hours/trust | `local-business-homepage.tsx` + content | `/recipes/local-business` | Optional slots | No maps/booking automation | Hours/location content contracts |
| **productBrand** | Product/catalog rhythm | `product-brand-homepage.tsx` + content | `/recipes/product-brand` | Optional slots | **Not ecommerce** | Product cards are content-only, not cart |
| **landingPage** | Single-offer conversion | `landing-page-homepage.tsx` + content | `/recipes/landing-page` | Optional slots | **Not marketing automation** | Strongest CTA rhythm — highest clone risk if tokens unchanged |
| **personalBrand** | Individual-led | `personal-brand-homepage.tsx` + content | `/recipes/personal-brand` | Optional slots | **Not blog/newsletter/booking** | Bio/offer slots need clearer differentiation guidance |

**Discovery:** `/recipes` index — `src/app/recipes/page.tsx` + `recipes-index.content.ts`; excluded from sitemap and primary nav.

**Adoption path:** Manual import into client `src/app/page.tsx` — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md). No config-selected switching; no registry runtime.

---

## 4. Recipe readiness classification

| Recipe | Classification | Rationale |
| ------ | -------------- | --------- |
| serviceBusiness | **Client-ready baseline** | Documented slots + preview + adoption guide |
| studioPortfolio | **Client-ready baseline**; **depends on gallery hardening** | Portfolio-led sites need real gallery assets |
| localBusiness | **Client-ready baseline** | Location/trust sections documented |
| productBrand | **Client-ready baseline** | Ecommerce explicitly out of scope |
| landingPage | **Client-ready baseline** | Conversion rhythm documented |
| personalBrand | **Client-ready baseline** | Personality-led rhythm documented |
| All six (cross-cutting) | **Needs hardening** (differentiation) | Shared Core sections (`HeroSection`, `PrinciplesSection`, `MarketingCtaSection`) — recipe choice alone can look like “same layout, different logo” without preset + content + slot strategy |

---

## 5. Maturity gaps (summary)

| Area | Gap | Severity |
| ---- | --- | -------- |
| Gallery assets | Starter `galleryItems` omit `image`; placeholders only | **High** — visual credibility |
| Route-owned UI | services, team, testimonials, faq render cards/accordion in routes | **Medium** — reuse and consistency |
| Team photos | `TeamMember` type has no `photoSrc` | **Medium** — common client need |
| Recipe differentiation | Six recipes share Core section building blocks | **High** — clone-site risk |
| Contact | Provider not implemented (correct); studio block route-coupled | **Low** (honest); **medium** for boundary docs/tests |
| Runtime validation | Manual TypeScript/preview only | **Low** — documented, not promised |
| Gated systems | CMS, admin, ecommerce, lightbox, CLI, package extraction | **N/A** — future only |

---

## 6. Contact module boundary (preserved)

| Fact | Status |
| ---- | ------ |
| Default delivery | **Not implemented** — `POST /api/contact` returns **501** `CONTACT_DELIVERY_NOT_CONFIGURED` |
| UI | `ContactForm` shows error on 501 — **no fake success** |
| Outcomes | **Outcome 1** stub, **Outcome 2** alternate path, **Outcome 3** provider — valid in [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| Provider implementation | **Gated** — client-fork scoped sprint when Outcome 3 required |
| Sprint 102+ default | **Do not** implement provider in main unless explicitly selected |

**Hardening scope for contact (later sprint):** launch copy alignment, optional honeypot/rate-limit **design only**, route/module boundary cleanup — **not** Resend/SendGrid/etc.

---

## 7. Gallery / asset boundary (preserved)

| Fact | Status |
| ---- | ------ |
| Optional `image` on `GalleryItem` | Supported — `GalleryCard` uses Next `<Image>` or honest placeholder |
| Starter content | All starter items omit `image` — intentional |
| Upload / CMS / lightbox / filters | **Not implemented** — **gated / future** |
| Workflow docs | [`gallery-asset-workflow.md`](gallery-asset-workflow.md), [`assets-and-media.md`](assets-and-media.md), [`asset-starter-pack.md`](asset-starter-pack.md) |
| Launch states | Partial (placeholder) vs launch-ready (real `image`) must stay explicit in QA |

---

## 8. No-clone / visual differentiation

| Risk | Mitigation (existing) | Hardening needed |
| ---- | --------------------- | ---------------- |
| Same hero/CTA/principles across recipes | Optional slot omission; manual preset adoption docs | Recipe-level **variation guide**: required preset + minimum slot differences per vertical |
| Logo + starter copy swap only | `client-style-direction-intake.md`, visual preset strategy | Implementation sprint for recipe **defaults** or **anti-patterns** checklist in adoption guide |
| Gallery/team without photos | Honest placeholders | Gallery reference assets; team `photoSrc` type |
| `/recipes/*` previews look like production | Docs say reference-only | Keep previews out of sitemap/nav (already true) |

**Rule:** Framework quality system + **different client visual identity** — recipes supply rhythm, not a single branded skin.

---

## 9. Source / docs reality check

| Topic | Docs claim | Source reality | Action |
| ----- | ---------- | -------------- | ------ |
| Contact provider | Not configured | 501 stub | **Aligned** — no repair |
| CMS / admin / ecommerce | Gated / future | `featuresConfig` flags false; no routes | **Aligned** |
| Gallery lightbox/upload | Not shipped | No code | **Aligned** |
| Recipes | Manual adoption; previews at `/recipes` | Six components + routes | **Aligned** |
| Runtime validation helpers | Not yet | Manual TS/preview | **Aligned** |
| Module maturity levels | Sprint 107 re-sync | All six modules Level 2 UI at `004be49` | **Aligned** — [`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md) |
| Recipe preview vs module routes | Docs note inline previews | `faqPreview` / `testimonialsPreview` not using feature lists | **Known gap** — optional wire only |

**No further source/docs reality repair sprint required** unless new implementation introduces drift.

---

## 10. Hardening candidate ranking

| Priority | Candidate | Why | Notes |
| -------- | --------- | --- | ----- |
| **P0** | **Gallery module** | Only visual feature components; starter has no images; blocks portfolio-led credibility; studioPortfolio depends on it | Implementation Sprint **102** |
| **P0** | **Homepage recipe variation** | Primary clone-site defense; six recipes share Core sections | Planning absorbed here; implementation Sprint **103** |
| **P1** | **Team module** (photo + card) | Frequent client need; type gap documented since Sprint 015 | Sprint **104** |
| **P1** | **Services module** (`ServiceCard` + route dedup) | High reuse; list/detail/home duplicate markup | Sprint **104** (group with team) |
| **P1** | **Contact boundary** (not provider) | Honest stub must stay; tighten route/module split and launch copy | Sprint **105** |
| **P2** | **Testimonials + FAQ UI extraction** | Level 3 data; UI duplication lower urgency | Sprint **106** |
| **P3** | Contact provider implementation | Gated; client-fork when Outcome 3 | After hardening baseline |
| **P3** | Lightbox, filters, upload, CMS, admin, ecommerce, CLI, package extraction, Road Repave | Gated per registry | Explicit selection only |

---

## 11. Recommended implementation sequence

| Sprint | Title | Scope (implementation) |
| ------ | ----- | ---------------------- |
| **102** | **Gallery Module Hardening Implementation** | Reference image pattern in starter or fork doc samples; card/grid a11y; empty/partial/ready states; align with gallery-asset workflow — **no** lightbox/upload/CMS |
| **103** | **Homepage Recipe Variation Hardening** | Differentiation checklist + recipe default/content guardrails; optional shared “variation” section patterns — **no** config registry |
| **104** | **Team And Services Module UI Hardening** | `photoSrc?`, `TeamMemberCard`, `ServiceCard`; reduce route duplication |
| **105** | **Contact Module Boundary Hardening** | Route/module boundary, outcome copy, verification — **no** provider |
| **106** | **Testimonials And FAQ UI Hardening** | **Done** — `TestimonialCard`, `TestimonialsGrid`, `FaqAccordionItem`, `FaqList` |
| **107** | **Module/recipe hardening review** | **Done** — maturity audit + matrix re-sync |

**Do not** schedule micro polish-only sprints. Group by module family where safe.

---

## 12. Gated / future-only (unchanged)


---

## 13. Next sprint recommendation

**Hardening chain (102–107) is complete.** Sprint 108 contact provider **planning** done — [`contact-provider-implementation-planning.md`](contact-provider-implementation-planning.md). **Recommended Sprint 109:** recipe preview component parity. Other selections via [`sprint-decision-checklist.md`](sprint-decision-checklist.md):

- **Real client intake** when authorized (workflow OS)
- **Contact provider implementation** when Outcome 3 required (gated, **client fork**)
- **Gated:** Stage D, CMS, admin, ecommerce, Road Repave — [`gated-work-registry.md`](gated-work-registry.md)

---

*Sprint 101 roadmap. Hardening chain 102–107 complete. No mandatory product sprint until user selection.*
