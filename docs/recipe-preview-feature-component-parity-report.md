# Recipe Preview Feature Component Parity Report

**Sprint 109 — implementation.** Wires recipe FAQ/testimonial previews to shared feature components from Sprint 106. **No** recipe redesign, registry, CMS, or provider work.

**Baseline:** commit `7c32e6f`.

---

## Inline markup found (before)

| Recipe | Section | Prior UI |
| ------ | ------- | -------- |
| **landingPage** | `faqPreview` | Inline `Card` grid (question/answer) |
| **serviceBusiness** | `testimonialsPreview` | Inline `Card` + blockquote + attribution |
| **studioPortfolio** | `testimonialsPreview` | Same as serviceBusiness |
| **localBusiness** | — | No FAQ/testimonial preview slots |
| **productBrand** | — | No FAQ/testimonial preview slots |
| **personalBrand** | — | No FAQ/testimonial preview slots |

---

## Changes

| Area | Change |
| ---- | ------ |
| **FAQ** | `RecipeFaqPreviewSection` composes `FaqList` (accordion via `FaqAccordionItem`) |
| **Testimonials** | `RecipeTestimonialsPreviewSection` + `mapTestimonialPreviewItems` → `TestimonialsGrid` / `TestimonialCard` |
| **Card UX** | `TestimonialCard` `footerMode="attribution"` for recipe previews; Demo badge preserved (unverified) |
| **Content** | Unchanged — same recipe content shapes |

Landing FAQ preview layout shifts from 2-column cards to stacked accordion (aligned with `/faq`).

---

## Source files

| File | Why |
| ---- | --- |
| `recipe-faq-preview-section.tsx` | Shared recipe FAQ preview shell + `FaqList` |
| `recipe-testimonials-preview-section.tsx` | Shared recipe testimonials preview + grid |
| `map-testimonial-preview-items.ts` | Preview item → `Testimonial` adapter |
| `testimonial-card.tsx`, `testimonials-grid.tsx` | `footerMode` / `cardFooterMode` for previews |
| `landing-page-homepage.tsx` | Use FAQ preview section |
| `service-business-homepage.tsx`, `studio-portfolio-homepage.tsx` | Use testimonials preview section |

---

## Verification

`pnpm lint`, `typecheck`, `build` — pass. Guardrails — no gated/provider artifacts in `src/`.

---

## Recommended Sprint 110

**AtlasFront Sprint 110 — Product Code Next Milestone Decision** — parity gap closed; select next lane via sprint checklist (real client, gated provider in fork, or pause).

---

*Sprint 109 — recipe preview feature component parity.*
