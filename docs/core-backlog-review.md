# Core Backlog Review

Formal review of AtlasFront’s **framework backlog** after Phase 2 repeatability milestones — **not** implementation, **not** the [Road Repave Audit](road-repave-audit-plan.md).


Sprint 057 — backlog/status review to choose the next safe sprint.

---

## Purpose

This document answers:

- What is **done** vs **planned** vs **gated**?
- What is the **safest, highest-value** next docs/workflow sprint?
- What must **not** start yet?

**Context reviewed:**

| Milestone | Status |
| --------- | ------ |
| Six homepage recipes + `/recipes` index | Done |
| Manual recipe adoption + dry run | Done |
| Road Repave decision gate | **Keep gated** — Sprint 055 |
| Start Here + Documentation Map | Done — Sprint 056 |

**This is not:**

- Road Repave Audit **execution**
- Stage D automation (config switching, runtime validation, presets, extraction, CLI)
- Contact provider implementation in AtlasFront main

---

## Current Confirmed State

| Area | State |
| ---- | ----- |
| **Product** | AtlasFront framework/library — default workspace `Frameworks/AtlasFront` |
| **Phase** | **Phase 2** — make AtlasFront repeatable for real client delivery |
| **Recipes** | Six complete; preview at `/recipes`; adopt manually in **client forks** |
| **Starter `/`** | Framework reference — not the product |
| **Road Repave** | Plan exists; **execution gated** — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |
| **Contact** | 501 stub in main; provider selection docs done; implementation **deferred** until launch need in a fork |
| **Build health** | `pnpm lint`, `typecheck`, `build` expected to pass on `main` |

---

## Completed Work Buckets

### Foundation

Phase 1 exit, repeatability gate, controlled fork validation (Harbor & Pine), starter freeze policy, content/route boundary cleanups (Sprints 023–025).

### Core / API / Boundary

Core API stability review, public usage matrix, header/footer prop injection (no `@/config/` in layout components), `ContactPageModel` decoupled from content `typeof`, core boundary docs.

### Recipe / Layout System

Six homepage recipes (`serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, `personalBrand`), optional content-driven feature slots, recipe preview index, adoption guide, content contract audit, validation strategy (manual gates), variant strategy doc, layout composition roadmap.

### Client Delivery Workflow

Intake packet, launch readiness, fork procedure, local preview checklist, real client kickoff packet, delivery workflow index, first real client readiness gate, deployment/QA checklists referenced in workflow index.

### Visual / Asset Workflow

Visual preset strategy, manual preset adoption, theme token audit, visual QA checklist, token change safety gate, asset starter pack, social preview + favicon guide.

### Contact Decision Workflow

Provider contract, selection criteria, launch decision gate — **no** provider SDK in main.

### Evidence / Dry Runs


### Governance / Roadmap


---

## Active / Safe Next Candidates

| Candidate | Value | Risk | Recommended timing |
| --------- | ----- | ---- | ------------------ |
| **Framework docs pruning pass** | Reduces duplicate/conflicting workflow guidance after 056 map; lowers contributor misreads | Low (docs-only) | **Next** — Sprint 058 |
| **Core API / doc sync pass** | Aligns usage matrix with any future Core touches | Low | When Core changes; not urgent |
| **Recipe preview / docs polish** | Clarifies `/recipes` vs client fork adoption | Low | Can fold into pruning |
| **Asset / visual / contact doc refinement** | Lane 3 + contact gates from feasibility evidence | Low | After pruning or second client |


---

## Gated Work

| Item | Gate | Rationale |
| ---- | ---- | --------- |
| **Config-selected recipe switching** | Repave + repeated fork friction | Stage D — premature without audit + more fork evidence |
| **Runtime validation helpers** | Repave + validation strategy | Manual gates sufficient until repeated errors |
| **Static visual preset token files** | Repave + 2+ forks same aesthetic | Stage C2 |
| **Config-selected visual preset** | Static preset files | Stage C3 |
| **Contact provider implementation** | Launch gate + provider choice in **client fork** | Main stays 501 until real launch needs email |
| **Package extraction** | Stable APIs + 2–3 production forks | [`package-extraction-notes.md`](package-extraction-notes.md) |
| **Generator / CLI** | Documented manual path pain | After 2–3 forks |
| **CMS / admin / auth / ecommerce** | Module governance / product direction | Out of Phase 2 Core |
| **Motion / interactive sections** | Client design need | Not automatic |

---

## Stale / Corrected Work

| Finding | Action |
| ------- | ------ |
| **Duplicate** “Road Repave Audit execution” rows in backlog **Now** | Consolidated to one row; status **`deferred`** with gate reference |
| **phase-2-product-priorities** “Recommended Next Sprint” still listed Sprint 049 candidates | Updated to post-057 recommendations |
| **Backlog footer** “Sprint 048” | Updated to Sprint 057 |


---

## Recommended Next Sprint

### AtlasFront Sprint 058 — Framework Docs Pruning Pass

**Type:** Docs-only — deduplicate overlapping workflow guidance, align cross-links with [`documentation-map.md`](documentation-map.md), retire superseded “next sprint” language in older sections where factual.

**Why this over Manual Workflow Polish first:**

1. **056–057** added navigation; pruning **reduces** contributor/human confusion before deeper checklist edits.
2. **Lowest risk** — no Core, routes, or provider work.
4. Manual workflow polish remains a strong **059** candidate if pruning surfaces specific gaps.


---

## Decision Rationale

| Factor | Conclusion |
| ------ | ---------- |
| **Phase 2 goal** | Repeatability is **documented**; next win is **clarity**, not new features |
| **Repave** | Sprint 055 **keep gated** — evidence improved but not sufficient to override gate without user auth |
| **Pruning** | Directly addresses large doc surface called out in repave gate evidence — **without** running the audit |

---

## How To Use This Review

1. Before planning Sprint 058+, read [`sprint-decision-checklist.md`](sprint-decision-checklist.md).
2. Pick work from **Recommended Next Sprint** or an explicit user override.
3. Update [`framework-backlog.md`](framework-backlog.md) when sprint completes.
4. Re-run a backlog review after **second real client** intake or **repave gate reopen**.

---

*Sprint 057 — core backlog review. Next recommended: Sprint 058 — Framework Docs Pruning Pass.*
