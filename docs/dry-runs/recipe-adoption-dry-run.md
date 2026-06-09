# Recipe Adoption Dry Run

**Sprint 044 validation.** Documents a controlled test of the **manual homepage recipe adoption workflow** using a temporary scratch client copy — **not** a real client site and **not** committed to AtlasFront main.

Related: [`../homepage-recipe-adoption-guide.md`](../homepage-recipe-adoption-guide.md), [`../client-fork-procedure.md`](../client-fork-procedure.md), [`../client-homepage-recipes.md`](../client-homepage-recipes.md), [`../recipe-content-contract-audit.md`](../recipe-content-contract-audit.md), [`../recipe-validation-strategy.md`](../recipe-validation-strategy.md), [`../local-preview-checklist.md`](../local-preview-checklist.md), [`controlled-client-fork-validation.md`](controlled-client-fork-validation.md).

---

## Purpose

This dry run validates whether a developer can follow existing docs to:

1. Create a temporary client copy outside AtlasFront main.
2. Browse recipe previews from `/recipes`.
3. Manually replace the client copy’s `/` homepage with one chosen recipe.
4. Pass lint, typecheck, build, and core route smoke after adoption.

Make clear:

- This is **not** a real client site.
- **No fake client brand** was added.
- **AtlasFront main** remains the product; **`/` in main** remains the framework/reference homepage.
- The scratch copy was **temporary** and **deleted** after capture.
- This sprint did **not** implement config-selected recipe switching, a registry, runtime validation, or a generator/CLI.

---

## Scenario

| Field | Value |
| ----- | ----- |
| **AtlasFront main starting commit** | `7bc6c7c` — `feat(recipes): add recipe preview index` |
| **Scratch folder** | `C:\Users\ekfkn\OneDrive\Desktop\Frameworks\atlasfront-recipe-adoption-smoke` |
| **Creation method** | `git clone` from `https://github.com/Discount152/AtlasFront`, then `git remote remove origin` |
| **Recipe adopted** | **serviceBusiness** |
| **Why serviceBusiness** | General-purpose baseline; safest first adoption test; optional slots + generic starter content; proves the manual `page.tsx` replacement pattern |
| **Scratch remote removed** | Yes — `git remote -v` returned no remotes |
| **Baseline checks (scratch)** | All passed (see below) |

---

## Baseline Results

Run in scratch copy after `pnpm install`:

| Command | Result |
| ------- | ------ |
| `pnpm install` | Pass — 355 packages |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass — 27 routes including `/recipes` |

**AtlasFront main** (before doc-only Sprint 044 changes): `pnpm lint`, `pnpm typecheck`, `pnpm build` — all pass on `7bc6c7c`.

---

## Preview Index Results

| Check | Port | Result |
| ----- | ---- | ------ |
| Dev server | `3001` (`pnpm dev -- -p 3001`; port `3000` was already in use) | Started successfully |
| `/recipes` | 3001 | HTTP 200 — index title “Homepage Recipe Previews”, `serviceBusiness` card visible |
| `/recipes/service-business` | 3001 | HTTP 200 — full recipe preview rendered |

**Assessment:** The preview index is useful for discovery before adoption. Card labels, best-for summaries, and preview links are sufficient to choose **serviceBusiness** without reading the full adoption guide first.

---

## Adoption Steps Performed

In scratch copy only:

1. Replaced `src/app/page.tsx` with the documented **serviceBusiness** pattern (imports match actual exports):

```tsx
import { ServiceBusinessHomepage } from "@/components/recipes/homepage/service-business-homepage";
import { serviceBusinessHomeContent } from "@/content/pages/service-business-home.content";

export default function Home() {
  return <ServiceBusinessHomepage content={serviceBusinessHomeContent} />;
}
```

2. Did **not** edit AtlasFront main.
3. Did **not** change reusable recipe components under `src/components/recipes/homepage/`.
4. Did **not** add fake client content or branding.
5. Did **not** copy `/recipes/*` routes into a separate client-only structure (they ship with the fork baseline for inspection only).

---

## Post-Adoption Results

| Command | Result |
| ------- | ------ |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass |

### Route smoke (scratch, production)

Server: `pnpm start -- -p 3002` after post-adoption build.

| Route | Status | Notes |
| ----- | ------ | ----- |
| `/` | 200 | Renders **serviceBusiness** hero copy (“Professional service you can trust…”) — framework `PlannedModulesSection` rhythm absent |
| `/recipes` | 200 | Preview index still available |
| `/recipes/service-business` | 200 | Preview route unchanged |
| `/services` | 200 | |
| `/gallery` | 200 | |
| `/contact` | 200 | |
| `/sitemap.xml` | 200 | |
| `/robots.txt` | 200 | |

---

## Boundary Review

`git status --short` in scratch copy after adoption:

```txt
 M src/app/page.tsx
```

**Only** `src/app/page.tsx` was modified for adoption. No lockfile changes required beyond fresh `pnpm install` in a new clone. Matches docs: adoption is a single homepage route swap + later content/config work in real forks.

---

## Friction Found

| Category | Finding |
| -------- | ------- |
| **Docs** | Low — [`homepage-recipe-adoption-guide.md`](../homepage-recipe-adoption-guide.md) step 4 example matches exports; [`client-fork-procedure.md`](../client-fork-procedure.md) clone + `git remote remove origin` worked as written |
| **Imports/paths** | None — `@/components/recipes/homepage/service-business-homepage` and content import resolved without edits |
| **Content contracts** | None for baseline adoption — generic `service-business-home.content.ts` satisfied TypeScript without changes |
| **Preview routes** | Low — `/recipes` index + `/recipes/service-business` sufficient; no need to open all six previews for this scenario |
| **Validation** | None — TypeScript + build caught nothing because the pattern is already typed |
| **Local preview** | Low — port `3000` often occupied; checklist already allows alternate ports (`pnpm dev -- -p 3001`) |
| **Scratch cleanup** | Low — Windows may lock `.node` binaries in `node_modules` after `pnpm build`/`start`; stop servers before delete; leftover empty `node_modules` shell may need manual removal |
| **Visual QA** | Not exercised — generic starter copy only; no token or asset changes |
| **Assets** | Not exercised — adoption used existing generic content |
| **Contact status** | Unchanged — `/contact` still 501 stub; recipe CTA links remain honest per docs |

**No doc step was missing** for this minimal adoption path. Real client forks will still need config, assets, and content customization steps documented in later guide sections.

---

## Decision: Is Config-Selected Recipe Switching Needed Now?

**No.**

Evidence: Replacing `src/app/page.tsx` with one import pair took under five minutes, passed all checks, and changed only one file. No repeated fork friction, no registry need, and no desire to keep multiple recipes switchable at runtime in one copy.

**Keep Stage D (config-selected homepage recipe strategy) deferred** until **2+ real client forks** document similar `page.tsx` composition pressure — per [`layout-composition-roadmap.md`](../layout-composition-roadmap.md) and [`recipe-variant-strategy.md`](../recipe-variant-strategy.md).

---

## Decision: Is Runtime Validation Needed Now?

**No.**

Evidence: `pnpm typecheck` and `pnpm build` passed immediately after adoption without runtime helpers. Preview routes and the adoption guide were sufficient for this dry run.

**Keep runtime recipe/content validation helpers deferred** until repeated fork errors appear despite manual gates — per [`recipe-validation-strategy.md`](../recipe-validation-strategy.md).

---

## Decision: Is Generator/CLI Needed Now?

**No.**

Evidence: Clone + one file edit + standard scripts is still faster than introducing tooling. No generator/CLI sprint trigger met.

---

## Cleanup Result

| Item | Result |
| ---- | ------ |
| Scratch dev server | Stopped (PIDs on ports 3001/3002 terminated) |
| Source tree removed | Yes — robocopy `/MIR` cleared all project files |
| `node_modules` native binaries | **Partial** — `next-swc`, `tailwindcss-oxide`, and `lightningcss` `.node` files remained **access denied** (Windows file lock) |
| `Test-Path ...\atlasfront-recipe-adoption-smoke` | **True** immediately after sprint — empty folder shell + locked `node_modules` only |

**Follow-up:** Delete the folder manually when locks release (close terminals, reboot, or `rmdir /s /q` from an elevated prompt). No source code or git history remains in the scratch path.

Scratch copy was **not** pushed to any remote.

---

## Recommendations

| Priority | Recommendation | Trigger |
| -------- | -------------- | ------- |
| Keep deferred | Config-selected homepage recipe strategy | No repeated fork evidence yet |
| Keep deferred | Runtime validation helpers | No adoption errors in dry run |
| Keep deferred | Generator/CLI | Manual path still fast |
| Optional | First **real** client fork using same workflow | Business decision — see [`repeatability-readiness-gate.md`](../repeatability-readiness-gate.md) |
| Optional | Contact provider selection criteria | When first client needs email at launch |

---

*Recipe adoption dry run version: Sprint 044.*
