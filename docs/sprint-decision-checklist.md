# Sprint decision checklist

Use **before writing or starting** a future AtlasFront engineering sprint prompt.

**Unsure where to start?** Read [`start-here.md`](start-here.md) and [`documentation-map.md`](documentation-map.md) first. **Choosing next work?** See [`core-backlog-review.md`](core-backlog-review.md). **After a Daymark sprint?** Fill a report per [`daymark-sprint-report-template.md`](daymark-sprint-report-template.md).

Related: [`module-governance.md`](module-governance.md), [`implementation-rules.md`](implementation-rules.md), [`framework-backlog.md`](framework-backlog.md), [`documentation-pruning-report.md`](documentation-pruning-report.md), [`road-repave-audit-plan.md`](road-repave-audit-plan.md), [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`gated-work-registry.md`](gated-work-registry.md), [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md).

---

## Gated work (before scoping)

**Do not paste the full gated list into sprint prompts.** Use [`gated-work-registry.md`](gated-work-registry.md) as canonical; repeat only items **relevant** to this sprint.

Road Repave: check [`road-repave-decision-gate.md`](road-repave-decision-gate.md) only when sprint touches architecture, extraction, CLI, config switching, or major doc consolidation — default **keep gated**.

Phase 3 maintenance sprints: see [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md) — no fake `MNT-###` in main, no automation by default.

**Framework candidates from maintenance/fork work:** capture per [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) — backlog row does **not** green-light implementation without this checklist.

---

## Framework candidate rule (from maintenance / fork)

Before planning a **framework sprint** prompted by a maintenance or fork signal:

1. Confirm candidate is in [`framework-backlog.md`](framework-backlog.md) (or add after review).
2. Confirm **not** client-specific-only ([`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) §7).
3. Check **gated** category — [`gated-work-registry.md`](gated-work-registry.md); repave gate if architecture-adjacent.
4. **Do not** implement in Core during client-fork maintenance sprints.

---

## Source-of-truth rule (before new docs)

Before creating a **new** doc under `docs/`:

1. Check [`documentation-map.md`](documentation-map.md) and [`documentation-pruning-report.md`](documentation-pruning-report.md) for an existing source-of-truth doc on the topic.
2. Prefer **updating** the source-of-truth doc + linking from indexes over duplicating long guidance.
3. Add durable workflow docs to the map; keep kickoff/dry-run evidence intact.

---

## Client workflow rule

For **client-related** sprints, before writing the prompt:

1. Identify the workflow **stage** (0–10) in [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).
2. Confirm **stop conditions** for that stage are not violated (gate, kickoff, contact outcome 3, launch Red, etc.).

See [`manual-workflow-polish-report.md`](manual-workflow-polish-report.md) for polish record.

---

## Sprint classification

Check **one primary** category (secondary tags OK):

- [ ] **Core framework work** — UI/layout/sections, tokens, metadata, shared utilities, Core docs
- [ ] **Feature module work** — `src/features/<name>/` types, helpers, components
- [ ] **Starter/reference validation** — route composition, demo content, fork baseline fixes
- [ ] **Client-specific work** — belongs in a client fork, not Core (usually **stop**)
- [ ] **Future platform work** — CMS, auth, generator, monorepo, automation (usually **defer**)
- [ ] **Maintenance/automation work** — deps, CI, audits (Phase 3+ unless blocking build)

---

## Required questions

Answer before green-lighting:

1. **What reusable AtlasFront problem does this solve?**
2. **Which module or Core area does it affect?**
3. **Is this needed for framework reuse or only demo polish?**
4. **Can this be documented before implemented?** (Governance/docs sprints may be docs-only.)
5. **Does this require a real client need?** (If yes, is that need confirmed?)
6. **Does this add dependencies?** (If yes, justify in sprint packet.)
7. **Does this introduce provider lock-in?** (If yes, is provider chosen?)
8. **Does this move us toward or away from the roadmap?** (See [`framework-roadmap.md`](framework-roadmap.md), [`project-direction.md`](project-direction.md).)
9. **Does this sprint run before or after the planned [Road Repave Audit](road-repave-audit-plan.md)?** Config-selected recipe switching, runtime validation helpers, static visual preset files, package extraction, generator/CLI, and CMS/admin work should generally run **after** the repave audit (which follows the **first real client fork**), unless the sprint is docs-only placement or the audit is explicitly skipped with written rationale.


11. **Does this sprint bypass the [Road Repave decision gate](road-repave-decision-gate.md)?** Stage D work (config switching, runtime validation, presets, extraction, CLI) should run **after** repave **unless** the gate is reopened or user authorizes override. Sprint 055 decision: **audit keep gated**.

---

## Green-light criteria

A sprint is **green-lit** if:

- [ ] It improves **reuse** (Core stability, module maturity, fork/deploy repeatability)
- [ ] It has **clear scope** (goal + tasks)
- [ ] It has **clear non-goals** (explicit deferrals)
- [ ] It **avoids unnecessary dependencies**
- [ ] It **updates docs** when behavior or contracts change
- [ ] It does **not blur** Core / feature / starter / client boundaries

---

## Red flags

**Rewrite the sprint** if it:

- Mainly makes the starter site prettier
- Adds fake client content to the Core repo
- Adds a provider before a provider decision doc
- Adds a feature “because it might be useful someday”
- Adds platform complexity too early (CMS, CLI, monorepo without trigger)
- Touches many modules without one clear reason
- Implements production capability without honest limitations in docs
- Implements **Stage D** automation without checking [`road-repave-decision-gate.md`](road-repave-decision-gate.md) (currently **keep gated**)

---

## Required output (every future sprint)

Every sprint handoff packet should include:

| Section | Purpose |
| ------- | ------- |
| **Goal** | One-sentence framework outcome |
| **Scope** | What is in |
| **Non-goals** | What is explicitly out |
| **Affected module/Core area** | e.g. gallery, contact, Core layout |
| **Acceptance criteria** | Verifiable done state |
| **Verification commands** | `pnpm lint`, `typecheck`, `build`, route smoke if code changes |
| **Report-back format** | Structured completion summary |

---

## Selecting implementation candidates

**Do not assume** the next sprint must be contact delivery, gallery polish, or starter redesign.

Instead:

1. Review [`framework-backlog.md`](framework-backlog.md) (Now / Next / Later).
2. Run this checklist against candidate items.
3. Pick **one** track with the strongest reuse benefit and clearest scope.
4. Document provider/integration work as **contract-first** when applicable.

Example **implementation candidates** (not automatic next steps):

- Contact provider **contract decision** (design only — not delivery)
- Header/footer config-coupling (Core boundary)
- Core API stability review
- Module component extraction when second consumer exists

Use [`module-governance.md`](module-governance.md) for advancement and stop rules.

---

*Checklist version: Sprint 080 — gated-work registry reference added.*
