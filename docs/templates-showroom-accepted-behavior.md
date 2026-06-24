# /templates/[templateSlug] Showroom — Accepted Behavior (Canonical Baseline)

**Status:** Product-owner accepted after `13acc2b` (2026-06-24).

**Product-owner statement:** *Approved.*

This document is the **solid baseline** for template showroom/detail pages. Future contributors must preserve this behavior unless the product owner explicitly approves a change.

**Implementation:** `src/features/templates/template-showroom-page.tsx`, `template-showroom-preview-stage.tsx`, `template-showroom-demo-scroll.tsx`, `template-showroom-demo-data.ts`, CSS modules on `/templates/[templateSlug]`.

**Related:** [`runs/2026-06-23-templates-showroom-runtime-repair-summary.md`](runs/2026-06-23-templates-showroom-runtime-repair-summary.md), [`template-browsing-showroom-surface-repair-plan.md`](template-browsing-showroom-surface-repair-plan.md), [`homepage-template-carousel-accepted-behavior.md`](homepage-template-carousel-accepted-behavior.md).

**Commit chain:** `30aefdd` → `ad57ab2` → `8d82525` → `13acc2b`

---

## Journey position

Homepage carousel → `/templates` gallery → **showroom** → **Use this template** (`/app/sites/new?template={archetypeId}`).

Showrooms are **guided demos**, not finished sites, hosted websites, or live business tools.

---

## Routes and slugs

| Slug | Showroom path |
| --- | --- |
| `portfolio-studio` | `/templates/portfolio-studio` |
| `local-service` | `/templates/local-service` |
| `local-storefront` | `/templates/local-storefront` |
| `product-showcase` | `/templates/product-showcase` |
| `personal-brand` | `/templates/personal-brand` |
| `single-offer` | `/templates/single-offer` |

Unknown slugs → **404**. Do not reintroduce stale names like `simple-offer`.

---

## Show head

- Breadcrumb: `Templates / {entry.name}`
- Registry **title** and **summary**
- Honest disclaimer: guided demo, not a finished/hosted site; placeholders are prompts
- **Two actions only:**
  - **All templates** → `/templates` (secondary)
  - **Use this template** → `entry.useTemplatePath` (primary)

No competing checkout, booking, or sign-up claims on the showroom surface.

---

## Guided demo frame

- Browser-chrome frame tagged **Guided demo · template at work**
- Hero image from registry: `entry.previewAsset.runtimeSrc` when `runtimeReady`
- Template-specific placeholder sections keyed by slug in `template-showroom-demo-data.ts`:
  - Hero pill + headline (prompt copy)
  - Three featured slots (duplicate label text allowed; React keys use `getFeaturedSlotElementKey(slug, index)`)
  - About + inquiry placeholder blocks (honest prompts, not fake data)

**Not accepted:**

- Wireframe dashed placeholders
- Fake testimonials, reviews, checkout, booking, maps, hours, hosting claims
- SVG matrix previews in runtime (use registry JPEGs)

---

## Notes and rhythm

- **Medium-depth** notes explain the demo depth and single-action model
- **Section rhythm** ordered list per template from demo config
- **Do not invent** warning block lists prohibited claims

---

## Keyboard accessibility

- Demo scroll region: `tabIndex={0}`, `role="region"`, named `aria-label`
- Visible `:focus-visible` outline on scroll region
- **Arrow**, **Page**, **Home**, and **End** keys scroll the **inner** region (`template-showroom-demo-scroll-keyboard.ts`); page scroll must not hijack those keys when the region is focused

---

## Protected neighbors (do not regress)

| Baseline | Doc / commits |
| --- | --- |
| Homepage carousel | [`homepage-template-carousel-accepted-behavior.md`](homepage-template-carousel-accepted-behavior.md) |
| `/templates` gallery | `d486ac4`, `27e2801` — left-pinned filter, 3-column grid, whole-card links, JPEG previews |

---

## Verification commands

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

Showroom-specific tests: `template-showroom-guided-demo.test.ts`, `template-showroom-demo-scroll-keyboard.test.ts`, `template-showroom-utils.test.ts`.
