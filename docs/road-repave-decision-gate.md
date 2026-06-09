# Road Repave Audit Decision Gate

Formal **go/no-go** for the [Road Repave Audit](road-repave-audit-plan.md) — **not** the audit itself.

Related: [`start-here.md`](start-here.md), [`documentation-map.md`](documentation-map.md), [`road-repave-audit-plan.md`](road-repave-audit-plan.md), [`framework-backlog.md`](framework-backlog.md).

**Current decision (Sprint 058 — unchanged):** **Keep gated — do not run the Road Repave Audit now.**

Sprint 055 — decision only. **No source changes.** **No** `docs/phase-2-road-repave-audit.md` in this sprint.


---

## Purpose

Decide whether AtlasFront should **run the Road Repave Audit now**, keep it **gated**, or **schedule after the next evidence event**.

This gate exists because repave should be **evidence-triggered**, not assumed after one feasibility fork.


---

## Current Road Repave Placement

Per [`road-repave-audit-plan.md`](road-repave-audit-plan.md):

| Position | Requirement |
| -------- | ----------- |
| **Before** | Config-selected recipe switching, runtime validation helpers, static visual preset token files, package extraction, generator/CLI, CMS/admin systems, AI automation (Stage D+) |

Repave output when run: `docs/phase-2-road-repave-audit.md` (recommendations doc — **not created in Sprint 055**).

---

## Evidence Reviewed

| Area | Artifacts |
| ---- | --------- |
| **Recipes** | Six homepage recipes, `/recipes` index, adoption guide, content contract audit, validation strategy |
| **Dry run** | [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md) (scratch `serviceBusiness`) |
| **Client workflow** | Kickoff packet, delivery workflow index, fork procedure, readiness gate, local preview / launch checklists |
| **Contact / assets** | Provider criteria, launch gate, asset starter pack, visual QA, token safety gate |
| **Core status** | `pnpm lint`, `typecheck`, `build` pass; `/` remains framework reference; contact 501 stub documented |

---

## What Evidence Supports Running The Audit Soon

| Factor | Notes |
| ------ | ----- |
| **Large doc surface** | Many Phase 2 workflow, recipe, and kickoff docs — consolidation value |
| **Scope creep lesson** | V1 plan momentum; freeze pattern needed (053) |
| **Misread risk** | Static `/shop` proof mistaken for rebuild commitment |
| **Stage D ahead** | Switching, validation, presets, extraction, CLI all gated **before** repave in plan |
| **Workflow completeness** | Kickoff → scope plan → fork → baseline → proof → freeze documented |

---

## What Evidence Supports Deferring The Audit

| Factor | Notes |
| ------ | ----- |
| **Single fork proof** | One real client-style path; dry run is scratch, not launch |
| **Manual workflow worked** | Fork + adoption + shop preview completed without source instability |
| **No severe doc contradictions** | Sprint 054 recenter reduced drift; README/backlog aligned |
| **Stage D not imminent** | No authorized config switching, runtime validation, extraction, or CLI sprints |
| **Checks passing** | No reported Core breakage driving urgent repave |
| **Repave is docs/consolidation** | Low urgency vs. next framework or second client intake |

---

## Trigger Checklist

| Trigger | Current status | Met? |
| ------- | -------------- | ---- |
| Docs **contradict** each other severely | Reduced post-054; monitor | **No** |
| engineering/contributors need **repeated** direction correction | Freeze + checklist Q10 added | **Partial** |
| Manual recipe adoption **repetitive/error-prone** across forks | One real-style fork succeeded | **No** |
| **Config-selected recipe switching** about to start | Not authorized | **No** |
| **Runtime validation helpers** about to start | Not authorized | **No** |
| **Package extraction** about to start | Not authorized | **No** |
| **Generator/CLI** about to start | Not authorized | **No** |
| **Static visual preset token files** about to start | Not authorized | **No** |
| User **explicitly authorizes** Road Repave Audit | Not in Sprint 055 scope | **No** |

**Met count for “Run Now”:** 0 full triggers; 1 partial (contributor correction) — **insufficient alone**.

---

## Decision Options

| Option | When to use |
| ------ | ----------- |
| **Run Now** | Multiple triggers met; severe doc drift; Stage D green-lit; or explicit user authorization |
| **Keep Gated** | Useful partial evidence; checks pass; automation not imminent |
| **Schedule After Next Evidence Event** | Second fork, full launch, or Stage D attempt expected soon |

---

## Decision

### **Keep Gated — Do Not Run Now**

**Sprint 055 outcome:** Road Repave Audit **execution remains deferred**.

**Reasoning:**

1. Only **one** real client-style fork chain exists; repave plan expects friction from **real** traffic — partial match.
2. **No** Stage D, validation, extraction, or CLI work is authorized imminently — primary “before repave” gates are not knocking yet.
3. Documentation was **recently recentered** (054); no urgent contradiction crisis.
4. Running repave now risks **theory cleanup** without enough launch/deploy friction data.

**Does not mean:** Repave is cancelled. It means **wait for stronger triggers** or **explicit authorization**.

---

## Next Review Triggers

Reopen this decision gate when **any** of:

| Event | Action |
| ----- | ------ |
| **Second real client fork** completes with friction report | Re-score checklist |
| **Full client launch** (any client) through launch checklists | Re-score “launch complete” |
| **Before** config-selected recipe switching sprint | Mandatory gate per repave plan |
| **Before** runtime validation helpers | Mandatory gate |
| **Before** static visual preset token files | Mandatory gate |
| **Before** package extraction or generator/CLI | Mandatory gate |
| Documentation drift returns (README vs backlog vs priorities) | Urgent reconsider |
| **User explicitly authorizes** Road Repave Audit execution | Run audit sprint |

---

## Recommended Next Direction (Audit Remains Gated)

**Sprint 055 decision stands.** For live next-work selection (not repave execution):

- [`start-here.md`](start-here.md)
- [`core-backlog-review.md`](core-backlog-review.md)
- [`documentation-pruning-report.md`](documentation-pruning-report.md)
- [`framework-backlog.md`](framework-backlog.md)


---

## How To Run The Audit Later

When decision flips to **Run Now**:

1. User authorizes **Road Repave Audit execution** sprint (distinct from this gate).
2. Follow checklist in [`road-repave-audit-plan.md`](road-repave-audit-plan.md).
3. Produce `docs/phase-2-road-repave-audit.md` — recommendations only unless separate implementation sprints approved.
4. Update backlog, roadmap, and repeatability gate with findings.

---

