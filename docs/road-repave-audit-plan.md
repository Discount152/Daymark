# Road Repave Audit Plan

**Future** Phase 2 foundation-hardening pass — **not scheduled for execution in Sprint 047**.

Related: [`road-repave-decision-gate.md`](road-repave-decision-gate.md) (**Sprint 055 go/no-go — keep gated**), [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`framework-roadmap.md`](framework-roadmap.md), [`framework-backlog.md`](framework-backlog.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md).

---

## Purpose

The **Road Repave Audit** is a controlled **foundation hardening and consolidation** review after AtlasFront has **real client-fork traffic** — not a rewrite and not an immediate sprint unless readiness review finds serious contradictions.

Make clear:

- **Not being executed now** — Sprint 055 decision gate: [**keep gated**](road-repave-decision-gate.md) unless triggers or user authorization change.
- Runs **after** the **first real client fork** (or equivalent real workflow execution with captured evidence).
- Runs **before** major automation/platform steps (see placement below).
- Output is documentation + prioritized cleanup recommendations — not default implementation of config switching, validation runtime, generator, or contact delivery.

---

## Road Repave Definition

A **Road Repave Audit** is:

> A structured pass over docs, recipes, Core boundaries, content contracts, routes, visual/contact/asset workflows, and backlog accuracy — informed by friction from at least one **real** client fork.

It may include:

- Doc consistency and duplicate guidance cleanup
- Recipe pattern consolidation (naming, optional slots, CTAs)
- Content contract alignment review
- Core / public API boundary review
- Workflow friction synthesis from fork evidence
- Backlog / roadmap / deferral gate cleanup
- Route table and sitemap convention check
- Visual / contact / asset workflow accuracy review

It is **not** a green light to rebuild AtlasFront architecture.

---

## Best Roadmap Placement

```txt
… Phase 2 workflow docs complete (Sprint 046)
    ↓
First real client fork (execution — business decision)
    ↓
★ Road Repave Audit (Phase 2 Foundation Hardening) ★
    ↓
Config-selected recipe switching (Stage D)
Runtime recipe/content validation helpers
Static visual preset token files
Package extraction pilot
Generator / CLI
CMS / admin systems
AI automation (Phase 4)
```

| Position | Rationale |
| -------- | --------- |
| **After** first real client fork | Real friction data; avoids repaving theory-only |
| **Before** config-selected switching | Switching should follow proven manual patterns, not precede them |
| **Before** runtime validation helpers | Helpers should target repeated errors seen in real forks |
| **Before** static visual preset files | Presets should reflect repeated manual token work |
| **Before** package extraction / generator / CLI | Platform work needs stable, audited foundation |
| **Before** CMS/admin / AI automation | Far-later tracks |

---

## Trigger Conditions

Run the Road Repave Audit when **any** of these is true:

| Trigger | Notes |
| ------- | ----- |
| **First real client fork completes** | Primary trigger — fork report exists per [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) |
| Docs **contradict** each other on status, routes, or contact behavior | Urgent — may run before fork if severe |
| engineering/contributors need **repeated reminders** for the same workflow rules | Doc consolidation needed |
| Manual recipe adoption becomes **repetitive or error-prone** across forks | Stage D candidate — audit first |
| Team is about to green-light **config-selected recipe switching** | Audit gate |
| Team is about to green-light **runtime validation helpers** | Audit gate |
| Team is about to green-light **package extraction** or **generator/CLI** | Audit gate |

**Do not** trigger solely because one dry run passed — dry runs use fictional or scratch scenarios.


| Question | Sprint 054 answer |
| -------- | ----------------- |
| When to reconsider? | User authorizes audit, second real fork, or Stage D green-light attempt |


---

## What The Audit Should Check

### Docs

- Stale sprint status in README / backlog / priorities
- Duplicate guidance (kickoff vs intake vs fork procedure overlap)
- Contradictory “complete” vs “planned” claims
- Missing **Start Here** path ([`client-delivery-workflow-index.md`](client-delivery-workflow-index.md))
- Broken or outdated cross-links

### Recipes

- Naming consistency (`serviceBusiness` vs route slugs)
- Shared type patterns across six recipes
- CTA and contact link consistency
- Optional slot omission rules aligned with contract audit
- Placeholder / proof / testimonial honesty rules
- Preview route + sitemap exclusion consistency

### Core / Components

- Component boundaries (Core vs feature vs recipe)
- Reusable vs reference-specific (`PlannedModulesSection`, `/recipes` index)
- Config coupling (header/footer props)
- Public API status in [`public-usage-matrix.md`](public-usage-matrix.md)

### Content / Config

- Ownership boundaries (`src/content/` vs `src/config/`)
- Content file naming conventions
- Content contract consistency vs implementations

### Routes / Sitemap

- README route table accuracy
- Recipe preview routes excluded from `STATIC_PATHS`
- `POST /api/contact` 501 documented
- `notFound()` behavior for invalid service slugs

### Visual / Assets

- Token guidance vs [`theme-token-audit.md`](theme-token-audit.md)
- Asset starter + social preview accuracy
- Visual QA checklist usefulness after real fork
- Visual preset Stage C readiness (strategy vs implementation)

### Contact

- 501 stub accuracy in code and docs
- Provider selection + launch gate alignment
- Launch decision clarity in client checklists

### Backlog / Roadmap

- Now / Next / Later / gated accuracy
- Stale “planned” items completed elsewhere
- Automation triggers vs evidence from first real fork
- Roadmap milestone ordering

---

## What The Audit Should Not Do Automatically

| Out of scope for default audit outcome |
| -------------------------------------- |
| Full architecture rewrite |
| Implement config-selected recipe switching |
| Add npm dependencies |
| Package extraction or monorepo split |
| Build generator / CLI |
| Implement contact delivery or select a provider |
| Add CMS, admin, auth, ecommerce, booking |
| Add runtime validation without repeated-error evidence |
| Replace `/` framework homepage with a client recipe |

Each finding should map to a **recommended sprint** via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) — not auto-implementation.

---

## Output Of Future Audit

When executed, the audit should produce:

| Deliverable | Location |
| ----------- | -------- |
| **Audit report** | `docs/phase-2-road-repave-audit.md` (created during audit sprint — does not exist yet) |
| **Updated backlog** | [`framework-backlog.md`](framework-backlog.md) — stale items closed or re-gated |
| **Updated roadmap** | [`framework-roadmap.md`](framework-roadmap.md) — milestone accuracy |
| **Accepted / refuted automation triggers** | Evidence table in audit report |
| **Cleanup sprint recommendations** | Prioritized doc/code fixes — small, reviewable units |

---

## Current Placement Decision

| Decision | Status |
| -------- | ------ |
| Road Repave Audit milestone | **Placed** after first real client fork evidence |
| Execution | **Not started** — plan only (Sprint 047) |
| Blocks first real client fork? | **No** — readiness gate allows fork with known limitations |
| Blocks Stage D automation? | **Yes** — config switching, validation helpers, generator, package extraction should wait until audit completes **or** audit is explicitly skipped with written rationale |

---

## Relationship To First Real Client Readiness

1. Pass [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) → **Ready With Known Limitations**
2. Run [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) for the real client
3. Execute fork via [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md)
4. Capture **required evidence** from first real fork
5. **Then** schedule Road Repave Audit (unless trigger conditions force earlier doc-only pass)

---

*Road repave audit plan version: Sprint 047. Audit: not executed.*
