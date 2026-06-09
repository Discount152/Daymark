# Homepage Recipe Variation Hardening Report

**Sprint 103 — implementation.** Hardens recipe differentiation and no-clone guardrails per [`module-recipe-hardening-roadmap.md`](module-recipe-hardening-roadmap.md). **No** runtime registry, config switching, CMS, or visual builder.

**Baseline:** commit `1b8deeb` before edits; build passes after changes.

---

## Source inspected

All six recipe components + types under `src/components/recipes/homepage/`; content under `src/content/pages/*-home.content.ts`; `src/app/recipes/page.tsx`, `recipes-index.content.ts`; framework `/` via `home.content.ts` (unchanged).

---

## Gaps found

- Six recipes share Core sections — easy logo-swap output without documented levers.
- `/recipes` index lacked section-order comparison and no-clone requirements in UI.
- Adoption guide had no dedicated minimum-variation / anti-pattern section.
- `personalBrand` and `studioPortfolio` omit `PrinciplesSection` — under-documented as differentiation.

---

## Source changes

| File | Change |
| ---- | ------ |
| `recipe-variation.ts` | **New** — profiles, `NO_CLONE_RULE`, global minimum variation |
| `recipes-index.content.ts` | Driven by profiles; no-clone + variation copy |
| `recipes/page.tsx` | No-clone card, variation list, richer recipe cards |
| Six `*-home.content.ts` | Recipe-id headers; serviceBusiness eyebrow clarified |

**Not changed:** recipe component layout logic, Core sections, `/` framework homepage.

---

## Docs changes

| File | Why |
| ---- | --- |
| `homepage-recipe-adoption-guide.md` | No-clone minimum variation section |
| `client-homepage-recipes.md` | Variation model section |
| `public-usage-matrix.md` | Variation metadata + `/recipes` index rows |
| Hubs/backlog/roadmap | Sprint 103 complete; Sprint 104 next |

---

## Images / fake content

- **No** images added.
- **No** fake client brands or portfolio claims.
- Starter copy remains generic; headers state “not a client site.”

---

## Gated work not started

Runtime registry, config-selected switching, visual builder, CMS, admin, ecommerce, booking, provider, upload, generator/CLI, package extraction, Road Repave, fake-client simulation.

---

## Verification

| Check | Result |
| ----- | ------ |
| `pnpm lint` / `typecheck` / `build` | Pass |
| Guardrails | No artifacts in `src/` |
| Recipe gated-work search | Docs mention gated items only; no new CMS/registry code |

---

## Recommended Sprint 104

```txt
AtlasFront Sprint 104 — Team And Services Module UI Hardening
```

Recipe variation complete; no blocker.

---

*Sprint 103 — homepage recipe variation hardening.*
