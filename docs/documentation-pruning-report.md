# Documentation Pruning Report

Records the **Sprint 058** documentation pruning pass — navigation and deduplication cleanup.

Related: [`documentation-map.md`](documentation-map.md), [`start-here.md`](start-here.md), [`core-backlog-review.md`](core-backlog-review.md), [`framework-backlog.md`](framework-backlog.md).

Sprint 058 — **not** the Road Repave Audit; **not** a full docs rewrite; **not** source changes.

---

## Purpose

After Sprints 056–057 (start-here, documentation map, core backlog review), AtlasFront still had:

- Overlapping “what to do next” sections across roadmap, priorities, recenter, and decision-gate docs
- Repeated validation/adoption detail in recipe guides vs contract/validation source docs
- Workflow index language that could read as “run repave after first fork” without the Sprint 055 **keep gated** decision

This sprint **shortened duplicates**, **linked to source-of-truth docs**, and **added current-status notes** where historical text could mislead contributors. **Evidence/history docs were not deleted or rewritten.**

---

## Source-Of-Truth Map

| Topic | Source of truth | Supporting docs | Notes |
| ----- | --------------- | --------------- | ----- |
| **Project direction** | [`project-direction.md`](project-direction.md) | [`framework-roadmap.md`](framework-roadmap.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md) | Strategy, not sprint queue |
| **Current backlog** | [`framework-backlog.md`](framework-backlog.md) | [`core-backlog-review.md`](core-backlog-review.md) | Review doc = latest recommendation snapshot |
| **Start / navigation** | [`start-here.md`](start-here.md), [`documentation-map.md`](documentation-map.md) | [`../README.md`](../README.md) | First read for humans/contributors |
| **Sprint governance** | [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md) | This report, [`core-backlog-review.md`](core-backlog-review.md) | Checklist before every sprint |
| **Client workflow** | [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) | Index = ordered map; details in linked docs |
| **Homepage recipes** | [`client-homepage-recipes.md`](client-homepage-recipes.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) | [`recipe-variant-strategy.md`](recipe-variant-strategy.md), `/recipes` previews | Adoption guide = how-to; recipes doc = per-recipe reference |
| **Recipe contracts / validation** | [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md) | Adoption guide checklist (summary only) | Do not duplicate full gate lists in adoption guide |
| **Visual workflow** | [`visual-preset-strategy.md`](visual-preset-strategy.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) | [`visual-qa-checklist.md`](visual-qa-checklist.md), [`token-change-safety-gate.md`](token-change-safety-gate.md), [`theme-token-audit.md`](theme-token-audit.md) | Stage C manual path |
| **Assets** | [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) | [`assets-and-media.md`](assets-and-media.md) | Starter pack = checklist; assets-and-media = conventions |
| **Contact** | [`contact-provider-contract.md`](contact-provider-contract.md), [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) | Client workflow Stage 6 | Main stays 501 until fork launch need |
| **Road Repave** | [`road-repave-audit-plan.md`](road-repave-audit-plan.md), [`road-repave-decision-gate.md`](road-repave-decision-gate.md) | Recenter doc (historical 054 evaluation) | **Execution gated** — Sprint 055 |

---

## Pruning Performed

| Doc | Change type |
| --- | ----------- |
| [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) | Current-status note; repave line clarified (**gated**, not automatic) |
| [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) | Source-of-truth note; validation step shortened → links to contract/validation docs |
| [`phase-2-product-priorities.md`](phase-2-product-priorities.md) | Lane 1 stale “first fork next” replaced; Sprint 059 recommendation |
| [`road-repave-decision-gate.md`](road-repave-decision-gate.md) | Keep-gated banner reinforced; next-direction section points to live entry docs |
| [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md) | Pointer to start-here/backlog review for current sprint selection |
| [`sprint-decision-checklist.md`](sprint-decision-checklist.md) | Source-of-truth rule before creating new docs |
| [`documentation-map.md`](documentation-map.md) | Pruning report entry; maintenance rule tightened |
| [`start-here.md`](start-here.md) | Link to source-of-truth map (this report) |
| [`README.md`](../README.md) | Sprint 058 status |
| [`framework-backlog.md`](framework-backlog.md) | Sprint 058 done; Sprint 059 candidate |

---

## Stale Language Review

### Terms searched


### Findings

| Location | Issue | Action |
| -------- | ----- | ------ |
| `client-delivery-workflow-index.md` Stage 0 | “Schedule repave after first fork” without gate | **Corrected** — gated language |
| `road-repave-decision-gate.md` | Sprint 055 “Recommended Next Direction” listed consolidation as #1 | **Updated** — points to backlog review + pruning complete |
| `core-backlog-review.md` | References pre-058 stale items | **Left** — records Sprint 057 findings (historical) |
| `client-kickoffs/*` | “Recommended next action”, V1 rebuild tables | **Left** — evidence/history |
| `feature-module-maturity-audit.md` | Per-module “recommended next” | **Left** — module reference, not sprint queue |

### Corrections made


### Items intentionally left (historical)

- `docs/dry-runs/*` — dry-run outcomes
- `docs/client-kickoffs/*` — intake through freeze chain
- `docs/core-backlog-review.md` — Sprint 057 snapshot
- Sprint-specific footers in older audit docs (e.g. phase-1-exit-review)

---

## Docs Left Intentionally Unchanged

| Area | Why |
| ---- | --- |
| `docs/dry-runs/` | Records validated manual adoption and fork proof |
| `docs/recipe-content-contract-audit.md` | Authoritative per-recipe shapes — no shortening |
| `docs/recipe-validation-strategy.md` | Authoritative validation gates |
| `docs/real-client-kickoff-packet.md` | Full intake detail — workflow index links here |
| `docs/client-fork-procedure.md` | Step-by-step fork — not duplicated in index |

---

## Remaining Documentation Risks

| Risk | Mitigation |
| ---- | ---------- |
| **Large doc surface** | Use [`start-here.md`](start-here.md) + [`documentation-map.md`](documentation-map.md) first |
| **Evidence docs contain old recommendations** | Treat as history; check **Current status** notes in recenter/gate docs |
| **New docs without map updates** | Maintenance rule in [`documentation-map.md`](documentation-map.md) |
| **Stage D before repave** | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) + [`start-here.md`](start-here.md) gated table |

---

## Recommended Next Step

### AtlasFront Sprint 059 — Manual Workflow Polish


**Why (over Core API sync pass):**

- Pruning exposed repeated checklist overlap in adoption vs validation docs — polish closes that gap
- Core API matrix is stable; sync pass is lower urgency until Core changes

**Alternative Sprint 059:** Core API / public usage matrix sync — if Core edits land before manual polish.

---

*Sprint 058 — documentation pruning complete. Next recommended: Sprint 059 — Manual Workflow Polish.*
