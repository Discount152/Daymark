# Template Browsing Journey — Accepted Behavior (Canonical Baseline)

**Status:** Awaiting product-owner acceptance (journey QA milestone 2026-06-24).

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

---

## Phase E gate

Phase E (wizard/starter differentiation) remains **blocked** until this journey baseline is product-owner accepted.

---

## Verification

```bash
pnpm test   # includes template-browsing-journey.test.ts
pnpm typecheck
pnpm lint
pnpm build
```

Manual: walk `/` → gallery → each showroom → confirm **Use this template** href matches registry archetype id.
