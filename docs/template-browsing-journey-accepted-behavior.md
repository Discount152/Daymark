# Template Browsing Journey — Accepted Behavior (Canonical Baseline)

**Status:** Product-owner accepted (journey QA 2026-06-24, including 390px homepage recheck).

**Product-owner checklist:**

| # | Result |
| --- | --- |
| 1 | Confirmed | Full-bleed belt, width-only cards (400px height), 3 visible, aligned labels |
| 2 | Confirmed — side card recenters first |
| 3 | Confirmed — gallery → showroom |
| 4 | Confirmed with caveat — **Use this template** URL may change in future; current contract is registry `useTemplatePath` |
| 5 | Confirmed — honest copy / responsive journey |

This document defines the **end-to-end customer journey** across all three template discovery surfaces. Future contributors must preserve this journey unless the product owner explicitly approves a change.

**Journey:** Homepage carousel → `/templates` gallery → `/templates/[slug]` showroom → **Use this template** → `/app/sites/new?template={archetypeId}`

**Surface baselines (do not regress individually):**

| Surface | Protected doc / commits |
| --- | --- |
| Homepage carousel | [`homepage-template-carousel-accepted-behavior.md`](homepage-template-carousel-accepted-behavior.md) |
| `/templates` gallery | `d486ac4`, `27e2801` |
| Showrooms | [`templates-showroom-accepted-behavior.md`](templates-showroom-accepted-behavior.md) |

**QA evidence:** [`runs/2026-06-24-template-browsing-journey-qa-summary.md`](runs/2026-06-24-template-browsing-journey-qa-summary.md)

---

## Link contract (registry-driven)

| Step | From | To | Mechanism |
| --- | --- | --- | --- |
| 1 | `/` carousel (focused card) | `/templates/{slug}` | `entry.showroomPath` |
| 1b | `/` carousel (side card) | Recenter only | `onRecenter()` — no navigation |
| 2 | `/` **Explore templates** | `/templates` | Marketing CTA |
| 3 | `/templates` card | `/templates/{slug}` | Whole-card `showroomPath` |
| 4 | Showroom **All templates** | `/templates` | Secondary link |
| 5 | Showroom **Use this template** | `/app/sites/new?template={archetypeId}` | `entry.useTemplatePath` |
| — | Unknown slug | 404 | `notFound()` |

**Canonical slugs:** `portfolio-studio`, `local-service`, `local-storefront`, `product-showcase`, `personal-brand`, `single-offer`. No `simple-offer`.

---

## Journey honesty rules

- Showrooms are **guided demos**, not finished/hosted sites.
- Gallery cards are **starting points**, not live businesses.
- **Use this template** opens setup with archetype preselected — not checkout, hosting, or export completion.
- `/sites/*` remains **owner preview only** — not part of public template browsing.

---

## Responsive QA targets

| Viewport | Checked routes | Requirement |
| --- | --- | --- |
| ~1280px desktop | `/`, `/templates`, sample showrooms | No horizontal overflow; gallery 3-column when ≥901px |
| ~900px tablet | `/`, `/templates`, sample showrooms | Usable layout; carousel + gallery readable |
| ~390px mobile | `/`, `/templates`, sample showrooms | No horizontal overflow; single-column gallery |

**390px note:** AtlasFront `#hosting-handoff` mobile overflow repaired — PO recheck passed (2026-06-24).

---

## Phase E gate

Phase E planning **complete** (PO accepted 2026-06-24). Implementation plan: [`phase-e-template-starter-differentiation-plan.md`](phase-e-template-starter-differentiation-plan.md).

**E0 — Draft profile infrastructure:** **complete** (PO accepted 2026-06-23). `ArchetypeDraftProfile` + `build-onboarding-draft.ts` consume per-archetype profiles; review screen order hero → FAQ → CTA → optional proof; proof gating preserved; no new wizard questions. Summary: [`runs/2026-06-24-phase-e0-draft-profile-infrastructure-summary.md`](runs/2026-06-24-phase-e0-draft-profile-infrastructure-summary.md).

**E1 — Portfolio / studio starter differentiation:** **complete** (PO accepted 2026-06-24). `studio-portfolio` uses media/work rhythm (media hero → editorial work → specialties → studio intro → CTA → optional proof); other five archetypes retain E0 skeleton; browsing journey unchanged. Summary: [`runs/2026-06-23-phase-e1-portfolio-studio-starter-differentiation-summary.md`](runs/2026-06-23-phase-e1-portfolio-studio-starter-differentiation-summary.md).

**E2 — Local service + local storefront starter differentiation:** **implemented; in independent review** (Daymark-composed, `E2_READY_DAYMARK_ONLY` — no AtlasFront `ActionInfoBand`/release cut). `service-business` uses a trust/action band → services → process rhythm; `local-business` uses a place-led hero → visit-info band → offerings → visit guidance rhythm; other four archetypes unchanged; proof gating preserved; browsing journey unchanged. Summary: [`runs/2026-06-25-phase-e2-local-service-storefront-starter-differentiation-summary.md`](runs/2026-06-25-phase-e2-local-service-storefront-starter-differentiation-summary.md).

**Next milestone:** **E3 — Product showcase** (`MediaDetailStage`, AtlasFront 2C).

**Future URL note:** Showroom **Use this template** currently uses registry `useTemplatePath` (`/app/sites/new?template={archetypeId}`). Product owner noted this URL may change — update registry paths and this doc when it does.

---

## Verification

```bash
pnpm test   # includes template-browsing-journey.test.ts, homepage-mobile-overflow.test.ts
pnpm typecheck
pnpm lint
pnpm build
```

Manual: walk `/` → gallery → each showroom → confirm **Use this template** href matches registry archetype id.
