# Recipe Validation Strategy

How AtlasFront should approach **recipe/content validation** over time.

Related: [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`client-homepage-recipes.md`](client-homepage-recipes.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md).

Sprint 042 — strategy only; **no runtime validator implemented**.

---

## Purpose

Define validation layers today and candidates for tomorrow.

Make clear:

- **Validation is future-oriented** in its programmatic form
- **No runtime validation** exists in AtlasFront main today
- **No schema library** is selected (no Zod, Yup, etc.)
- **Manual checklist validation** is the current path
- This document prepares for **Stage D** (config-selected recipes) — does not implement it

---

## Current Validation Model

| Layer | What it validates | Status |
| ----- | ----------------- | ------ |
| **TypeScript types** | `*HomeContent` shapes in `*-homepage.types.ts` | **Active** — compile-time |
| **`satisfies` on content** | Starter content modules match recipe types | **Active** — all six use `satisfies XHomeContent` |
| **Recipe guard functions** | Optional sections omitted when empty/incomplete | **Active** — `has*Section()` in each recipe component |
| **`pnpm typecheck`** | Project-wide TS including content imports | **Active** |
| **Preview routes** | Visual inspection of full recipe in AtlasFront main | **Active** — `/recipes/*` |
| **Adoption guide** | Recipe selection + manual adoption workflow | **Active** — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |
| **Contract audit** | Per-recipe field/guard documentation | **Active** — [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) |
| **Local preview checklist** | Client fork draft review | **Active** — [`local-preview-checklist.md`](local-preview-checklist.md) |
| **Visual QA checklist** | Post token/visual change review | **Active** — [`visual-qa-checklist.md`](visual-qa-checklist.md) |
| **Runtime schema validation** | Content at build or request time | **Not implemented** |
| **Recipe registry / switcher** | Config-selected recipe ID | **Not implemented** |

Guards are **runtime render logic**, not a validation API — they hide sections; they do not report errors to developers.

---

## Manual Validation Checklist

Use when adopting a recipe in a client fork (extends adoption guide checklist):

| # | Check | Pass |
| - | ----- | ---- |
| 1 | Selected recipe matches client goal (decision tree in adoption guide) | |
| 2 | Correct `*Homepage` component wired in `src/app/page.tsx` | |
| 3 | Matching `*-home.content.ts` customized (not wrong recipe file) | |
| 4 | Content export uses `satisfies XHomeContent` | |
| 5 | Required `hero` present with `title` + `subtitle` | |
| 6 | Optional sections intentionally filled **or** omitted (not accidental partials) | |
| 7 | Array sections either omitted or have ≥1 item | |
| 8 | Object sections (story/intro/problem/solution) have both `title` and `body` if present | |
| 9 | CTA bands have `title`, `body`, `ctaHref`, `ctaLabel` if present | |
| 10 | CTAs point to **existing** routes in the fork | |
| 11 | CTAs do not imply booking, newsletter, ecommerce, or live form delivery | |
| 12 | Placeholder proof remains labeled **or** replaced with approved copy | |
| 13 | No fake credentials, metrics, or guaranteed outcomes | |
| 14 | `image.src` paths resolve to files in `public/` when images used | |
| 15 | `image.alt` present for every `image` object | |
| 16 | Preview route checked in AtlasFront main before adoption | |
| 17 | Local preview checklist complete after adoption | |
| 18 | Visual QA run after visual/token changes | |
| 19 | Launch gaps documented (contact 501, placeholders, assets) | |

---

## Future Validation Candidates

| Candidate | Description | Prerequisite |
| --------- | ----------- | ------------ |
| **Type-level helpers** | Shared hero/CTA/proof item types across recipes | Repeated duplication pain |
| **Dev-only content assertions** | Small local functions (e.g. `assertRecipeContent`) | Repeated manual mistakes |
| **Schema validation** | Runtime/build-time JSON validation | Library selection sprint; evidence of need |
| **Recipe/content registry** | Map recipe ID → component + content path + contract metadata | Config-selected switching design |
| **Recipe/content mismatch lint** | Custom ESLint or script: page imports match content file prefix | Repeated wrong pairings |
| **Image path checker** | Verify `public/` paths referenced in content | Repeated broken images |
| **Placeholder leakage scan** | Flag "pending" / "placeholder" strings pre-launch | Client launch gate |
| **Generator/CLI validation** | Scaffold + validate in one command | Generator exists |

**No library selected.** Schema validation remains a future option only.

---

## When To Add Programmatic Validation

Add tooling only after **evidence**, such as:

- Repeated wrong recipe/content pairings across forks
- Repeated broken CTA hrefs to non-existent routes
- Repeated missing required hero fields in content (despite types)
- Repeated placeholder leakage to production
- Repeated missing image files for `image.src`
- Repeated manual adoption mistakes documented in fork reports
- **Config-selected recipe switching** sprint is green-lit

Until then: TypeScript + guards + manual checklists are sufficient.

---

## What Not To Validate Yet

| Do not | Reason |
| ------ | ------ |
| Validate every content string | CMS scope; blocks legitimate sparse recipes |
| Enforce client-specific copy tone | Subjective; out of Core scope |
| Require all optional sections | Defeats content-driven omission design |
| Add heavy schema dependencies | YAGNI; types + satisfies work today |
| Block sparse legitimate recipes | Some clients need hero + CTA only |
| Build CMS-style validation | No CMS in Phase 2 Core |

---

## Relationship To Config-Selected Recipes

Future config-selected recipe switching (Stage D) likely needs:

| Capability | Purpose |
| ---------- | ------- |
| **Recipe IDs** | Stable enum matching six recipes |
| **Recipe/content mapping** | ID → component path + content path |
| **Preview metadata** | Preview route + section list for docs/tooling |
| **Content contract checks** | Verify content shape matches selected ID |
| **Validation/error reporting** | Surface mismatches before build or at config load |
| **Updated adoption docs** | Switching workflow + fallback to manual |

**All future-only.** See [`recipe-variant-strategy.md`](recipe-variant-strategy.md).

This audit + strategy sprint is a **prerequisite**, not authorization, for switching.

---

## Recommendation

| Today | Future |
| ----- | ------ |
| Keep validation **manual** | Add programmatic checks only after repeated friction |
| Use **TypeScript + `satisfies` + guards** as safety net | Consider schema validation before Stage D implementation |
| Use **preview routes + local preview + visual QA** | Consider recipe/content registry with validation hooks |
| Document mistakes in **adoption reports** | Feed evidence into backlog via sprint decision checklist |

**Do not implement config-selected recipe switching until content contracts are stable and validation strategy is agreed.**

---

## Review Triggers

Revisit this strategy before:

- Config-selected recipe switching sprint
- Recipe registry implementation
- Generator/CLI tooling
- Package extraction affecting recipe exports
- First real client fork that hits content contract friction
- Adding a seventh homepage recipe

---

*Recipe validation strategy version: Sprint 042.*
