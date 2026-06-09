# Module And Recipe Hardening Roadmap Report

**Sprint 101 — planning only.** Evidence for [`module-recipe-hardening-roadmap.md`](module-recipe-hardening-roadmap.md).

---

## 1. Preflight

| Item | Value |
| ---- | ----- |
| Starting commit | `4c9b16b` |
| Working tree clean before changes | Yes |
| Pull status | On `main`, no local divergence |
| Docs inspected | `product-code-roadmap-decision.md`, `framework-backlog.md`, `phase-2-product-priorities.md`, `phase-3-maintenance-systems-planning.md`, `public-usage-matrix.md`, `feature-module-maturity-audit.md`, `feature-module-contract.md`, `client-homepage-recipes.md`, `homepage-recipe-adoption-guide.md`, `core-boundary.md`, `core-api.md`, `gated-work-registry.md`, `sprint-decision-checklist.md`, `implementation-rules.md`, `contact-delivery-launch-decision-gate.md`, `gallery-asset-workflow.md`, `README.md` |
| Source areas inspected | `package.json`, `src/app/`, `src/components/`, `src/components/recipes/`, `src/features/*`, `src/content/`, `src/config/features.config.ts` |
| Baseline checks before edits | `git status` clean; HEAD `4c9b16b` |

---

## 2. Summary Of Roadmap

- Inventoried **six feature modules** and **six client homepage recipes** (+ `frameworkReference` at `/`) from live source; maturity levels match Sprint 015/062 audit with no structural surprises at `4c9b16b`.
- Classified readiness: **gallery** and **team** need hardening before serious visual/people-led client use; **recipes** need cross-cutting **variation** hardening to reduce clone-site risk.
- Ranked **gallery** as first **implementation** target (P0); **recipe variation** as second (P0); grouped **team + services** UI extraction next.
- Preserved contact **501** honesty and gallery **no lightbox/upload/CMS** boundaries; gated items unchanged.
- Recommended **Sprint 102 — Gallery Module Hardening Implementation**.

---

## 3. Docs Created

| Doc | Purpose |
| --- | ------- |
| `docs/module-recipe-hardening-roadmap.md` | Durable module/recipe hardening plan, rankings, implementation sequence |
| `docs/module-recipe-hardening-roadmap-report.md` | This sprint evidence report |

---

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md` | Sprint 101 complete; Sprint 102 recommendation |
| `docs/start-here.md` | Product/code status + footer |
| `docs/documentation-map.md` | Roadmap + report entries |
| `docs/framework-backlog.md` | Sprint 101 done; 102 candidate |
| `docs/phase-2-product-priorities.md` | Recommended next sprint + candidate rows |
| `docs/product-code-roadmap-decision.md` | Sprint 101 outcome pointer |
| `docs/feature-module-maturity-audit.md` | Pointer to hardening roadmap (minimal) |

---

## 5. Module Inventory And Readiness

| Module | Current State | Readiness | Key Gaps | Hardening Priority |
| --- | --- | --- | --- | --- |
| services | Level 3 getters; route-owned cards | Client-ready baseline (data); UI needs work | No `ServiceCard` | P1 |
| gallery | Level 2 components; all starter items lack `image` | Needs hardening | Visual proof weak; placeholder-only | **P0 → Sprint 102** |
| faq | Level 3; route `<details>` | Client-ready baseline | No shared accordion component | P2 |
| testimonials | Level 3; route card grid | Client-ready baseline (data) | No `TestimonialCard` | P2 |
| team | Level 3; route cards; no photo field | Needs hardening | No `photoSrc` on type | P1 |
| contact | Level 2 `ContactForm`; API 501 | Client-ready baseline (honesty) | Provider gated; route studio block | P1 (boundary only) |

---

## 6. Recipe Inventory And Readiness

| Recipe | Current State | Readiness | Key Gaps | Hardening Priority |
| --- | --- | --- | --- | --- |
| serviceBusiness | Component + preview + slots | Client-ready baseline | Shared Core rhythm with other recipes | P0 (variation) |
| studioPortfolio | Component + preview | Baseline; depends on gallery | Gallery assets weak in starter | P0 (gallery first) |
| localBusiness | Component + preview | Client-ready baseline | Clone risk without preset | P0 (variation) |
| productBrand | Component + preview; not ecommerce | Client-ready baseline | Product cards content-only | P0 (variation) |
| landingPage | Component + preview | Client-ready baseline | Highest CTA similarity risk | P0 (variation) |
| personalBrand | Component + preview | Client-ready baseline | Bio/offer differentiation docs | P0 (variation) |

---

## 7. Key Findings

### Client-Readiness

- Data layers (getters + types) are generally **adapter-ready (Level 3)** except contact/gallery components at Level 2.
- **Gallery** and **team** are the weakest “serious client” baselines for visual/people-led sites.

### Maturity Gaps

- Route-owned UI duplication across services, team, testimonials, faq.
- Zero real gallery images in starter content.
- Recipe differentiation relies on docs discipline (preset + slots), not enforced variation in source.

### Contact Boundary

- `POST /api/contact` returns **501**; `ContactForm` never fakes success — **aligned** with docs.
- Provider implementation remains **gated** and out of Sprint 102–106 scope unless explicitly selected later.

### Gallery / Asset Boundary

- Optional `image` works; placeholders are honest.
- Lightbox/filter/upload/CMS **not** planned in hardening sequence.

### No-Clone / Visual Differentiation

- Six recipes share `HeroSection`, `PrinciplesSection`, `MarketingCtaSection` — **clone risk is real** without visual preset + content + slot strategy.
- Sprint **103** should address recipe variation; Sprint **102** gallery improves portfolio credibility first.

### Source / Docs Reality

- No material overpromise found for contact, gallery, recipes, or gated systems.
- No “source/docs reality repair” sprint required before implementation.

---

## 8. Hardening Candidate Ranking

| Priority | Candidate | Why | Notes |
| --- | --- | --- | --- |
| P0 | Gallery module | Visual credibility; only image components; starter has no images | **Sprint 102** |
| P0 | Homepage recipe variation | Clone-site defense across six recipes | **Sprint 103** |
| P1 | Team + services UI | Photos and card extraction; high reuse | **Sprint 104** |
| P1 | Contact boundary | Honesty preserved; route/module cleanup | **Sprint 105** |
| P2 | Testimonials + FAQ UI | Lower urgency Level 3 data | **Sprint 106** |
| P3 | Provider, CMS, admin, lightbox, CLI, Road Repave | Gated | Explicit selection only |

---

## 9. Recommended Implementation Sequence

- **Sprint 102:** Gallery Module Hardening Implementation
- **Sprint 103:** Homepage Recipe Variation Hardening
- **Sprint 104:** Team And Services Module UI Hardening
- **Sprint 105:** Contact Module Boundary Hardening
- **Sprint 106:** Testimonials And FAQ UI Hardening (if reuse justified)
- **Sprint 107+:** Hardening review / maturity re-audit

---

## 10. Workflow-Doc Polish Status

- Workflow-doc polish stopped: **Yes**
- Exceptions: None — only status pointers and maturity-audit cross-link
- Historical reports: evidence only

---

## 11. Gated Items Status

- Registry remains source of truth: **Yes**
- Provider/CMS/admin/ecommerce/generator/CLI/package extraction remain gated: **Yes**
- Fake-client simulation disallowed: **Yes**
- Road Repave remains gated: **Yes**

---

## 12. Scope Control

All confirmed: source unchanged; no fake records; no fake fork; no implementation/deployment/maintenance/real-client work; no pricing/legal/SLA; no automation; no gated subsystem work started; no retired test-client artifacts in `src/`.

---

## 13. Verification Results

See §14–15 after commit run (lint/typecheck/build/guardrails).

---

## 14. Commit

Filled after commit.

---

## 15. Recommended Sprint 102

**AtlasFront Sprint 102 — Gallery Module Hardening Implementation**

**Why:** Single bounded module, P0 visual gap, non-gated, existing asset workflow docs, and direct support for `studioPortfolio` and `/gallery` — best first implementation step after this planning sprint without opening provider, CMS, or six-recipe cross-cutting refactors in one sprint.

---

*Sprint 101 report — module and recipe hardening roadmap.*
