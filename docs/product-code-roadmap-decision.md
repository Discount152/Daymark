# Product Code Roadmap Decision

**Sprint 100 — audit hygiene repair + roadmap decision only.** Docs-only. **No** fake client; **no** fork; **no** implementation; **no** workflow-doc re-polish.

Related: [`real-client-readiness-next-milestone-decision.md`](real-client-readiness-next-milestone-decision.md), [`framework-backlog.md`](framework-backlog.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`client-homepage-recipes.md`](client-homepage-recipes.md), [`gated-work-registry.md`](gated-work-registry.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

---

## Required decision output

| Field | Value |
| ----- | ----- |
| **Audit hygiene fixes** | Applied — 4/4 (phantom recipe link, 12 historical README links, private-record dead link, README 093–098 gap) |
| **Real-client go / no-go status** | **Deferred** — AtlasFront still under construction; no authorized real client ready |
| **Chosen next product/code milestone** | **Path B — Module And Recipe Hardening Roadmap** |
| **Recommended Sprint 101** | `AtlasFront Sprint 101 — Module And Recipe Hardening Roadmap` (**done** — [`module-recipe-hardening-roadmap.md`](module-recipe-hardening-roadmap.md)) |
| **Recommended Sprint 102** | `AtlasFront Sprint 102 — Gallery Module Hardening Implementation` |
| **Workflow-doc polish status** | **Stopped** — OS closed 097; no new polish lane; historical reports are evidence only |
| **Gated items status** | Unchanged — see [`gated-work-registry.md`](gated-work-registry.md) |
| **Practical stop confirmation** | Stop unless a real blocker appears |

---

## Audit hygiene fixes applied

| Fix | File(s) | Result |
| --- | ------- | ------ |
| Phantom recipe link | `documentation-map.md` | Removed `recipes-list.md` row; `client-homepage-recipes.md` remains the catalog |
| Historical README links | 12 `*-polish-report.md` / pruning / manual reports | Local `README.md` link target repointed to `../README.md` (resolves to root README) |
| Private-record dead link | `client-launch-signoff-go-live-decision-workflow.md` | `[CLIENT-GO-LIVE-DECISION.md](…)` → inline code `` `CLIENT-GO-LIVE-DECISION.md` `` |
| README 093–098 gap | `README.md` | Added one compact line pointing to `documentation-map.md` |

No historical report was otherwise rewritten. No source code touched.

---

## Why real-client go / no-go is deferred

- AtlasFront main is still under construction; there is **no authorized real client ready**.
- A go/no-go review with no real engagement would force fake-record drift — explicitly disallowed.
- The start-readiness packet (Sprint 099) already exists to gate a future client when one is authorized.
- Real-client go/no-go returns to the table **only** when the user states a real client is ready.

---

## Decision options considered

### Path A — Contact provider implementation planning

| | |
| - | - |
| **Decision** | **Deferred** (next in line after hardening) |
| **Why** | Contract + selection criteria + launch gate already documented (Sprint 045); the honest **501** stub is correct until a real client needs Outcome 3. Provider work is **gated** and client-fork-scoped, so planning it now would bias the framework toward a single capability before the broader module baseline is solid. |

### Path B — Module and recipe hardening roadmap

| | |
| - | - |
| **Decision** | **Chosen** |
| **Why** | This is the cleanest bridge from closed docs-work to real product-work. Modules (services, gallery, FAQ, testimonials, team, contact) sit at different maturity levels, and recipes are the primary defense against clone-site output. A hardening **roadmap** (planning, not implementation) raises the product baseline, directly improves future real-client readiness, and is independent of any gated subsystem or external provider. |

### Path C — Admin / backoffice architecture planning

| | |
| - | - |
| **Decision** | **Deferred** — remains gated |
| **Why** | A large architectural lane (Core vs optional module vs per-client) that is **gated** in the registry and not blocking the current product baseline. Premature to plan before modules/recipes are hardened. |

### Path D — Product / code backlog prioritization

| | |
| - | - |
| **Decision** | **Absorbed by this sprint** |
| **Why** | Sprint 100 *is* the prioritization pass. A separate prioritization-only sprint would be circular now that a concrete next milestone is chosen. |

### Path E — Targeted repair

| | |
| - | - |
| **Decision** | **Not needed** |
| **Why** | The pre-Sprint-100 audit found only docs-hygiene issues (all fixed here). Source/build/boundary/contact guardrails are intact; no real blocker exists. |

---

## Chosen next milestone — detail

**Sprint 101 — Module And Recipe Hardening Roadmap** should produce a planning/roadmap document that:

- inventories each feature module (services, gallery, FAQ, testimonials, team, contact) against the existing maturity audit and the module contract,
- identifies concrete, ordered hardening targets (type boundaries, data getters, content contracts, optional slots, a11y) **without implementing them**,
- maps recipe robustness work that strengthens visual differentiation and reduces clone risk,
- defines acceptance/verification expectations for any future implementation sprint,
- keeps all gated work gated and defers contact-provider implementation to its own scoped sprint.

**Does not start:** any implementation, provider/CMS/admin/ecommerce code, generator/CLI/package extraction, deployment, maintenance, real-client work, or workflow-doc re-polish.

---

## Paths not chosen (summary)

| Path | Reason deferred |
| ---- | ---------------- |
| Real-client go/no-go | No authorized client ready; framework still under construction |
| Contact provider implementation | Honest 501 sufficient; gated + client-fork-scoped; next after hardening |
| Admin / backoffice | Major gated architecture; not a current baseline blocker |
| Backlog prioritization | Performed in this sprint |
| Targeted repair | No real blocker found |

---

## Gated items (remain gated)

Reference [`gated-work-registry.md`](gated-work-registry.md) — do not auto-start:

- Road Repave execution
- Package extraction, generator/CLI
- CMS / admin / ecommerce / booking / client portal
- Visual builder, automated route smoke/reporting
- Fake-client simulation
- Contact provider implementation in main without Outcome 3 + fork scope

---

## Status docs updated

See Sprint 100 report §4 — README, start-here, documentation-map, backlog, phase-2/phase-3, and the prior milestone-decision doc point here for the product/code direction.

---

## Verification (Sprint 100)

| Check | Result |
| ----- | ------ |
| `pnpm lint` / `typecheck` / `build` | See Sprint 100 report §11 |
| Guardrails (Grep) | See Sprint 100 report §11 |
| Audit checks (phantom recipe, README links, CLIENT link) | See Sprint 100 report §11 |

---

*Sprint 100 — historical Path B framework hardening (101–109). **Superseded for product vision by Sprint 110** — [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md). Framework era: `framework-era-final`.*
