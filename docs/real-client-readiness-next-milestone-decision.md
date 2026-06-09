# Real-Client Readiness / Next Milestone Decision

**Sprint 098 — planning/decision only.** Post–docs/workflow OS closure (097). **No** fake client; **no** fork; **no** implementation.

Related: [`docs-workflow-operating-system-closure-review.md`](docs-workflow-operating-system-closure-review.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`gated-work-registry.md`](gated-work-registry.md).

---

## Required decision output

| Field | Value |
| ----- | ----- |
| **Chosen next milestone** | **Path A — Authorized real-client readiness / first-client preparation** |
| **Recommended Sprint 099** | `AtlasFront Sprint 099 — Authorized Real-Client Start Readiness Packet` (**done**) |
| **Recommended Sprint 100** | **Superseded** — Sprint 100 became audit hygiene + product/code roadmap decision ([`product-code-roadmap-decision.md`](product-code-roadmap-decision.md)); real-client go/no-go **deferred** until a real client is authorized |
| **Workflow-doc polish status** | **Stopped** — OS closed 097; no new polish lane |
| **Gated items status** | Unchanged — see [`gated-work-registry.md`](gated-work-registry.md) |
| **Practical stop confirmation** | Stop workflow-doc polish unless real blocker |

---

## What was reviewed

| Area | Sources |
| ---- | ------- |
| Closure | `docs-workflow-operating-system-closure-review.md`, `docs-workflow-operating-system-final-polish-report.md` |
| Hubs / backlog | `start-here.md`, `client-delivery-workflow-index.md`, `framework-backlog.md`, `phase-2-product-priorities.md`, `phase-3-maintenance-systems-planning.md` |
| Product reality | `feature-module-maturity-audit.md`, `contact-delivery-launch-decision-gate.md`, `road-repave-decision-gate.md` |
| Governance | `gated-work-registry.md`, `sprint-decision-checklist.md` |

**Source inspection:** `package.json` scripts; build ~27 routes; contact **501** stub — no provider adapter in main.

---

## Why workflow-doc polishing stays stopped

- Sprints 089–097 completed Lane G + whole-system polish + closure.
- Remaining gap is **operational proof** and **business authorization**, not missing workflow templates.
- Further packet polish without a real engagement risks fake-record drift.

---

## Decision options considered

### Path A — Authorized real-client readiness

| | |
| - | - |
| **Decision** | **Chosen** |
| **Why** | Docs chain is closed; closure cites operational proof via **one authorized** client fork; preflight→post-launch templates exist; next gap is a compact **start readiness** guide (authorization, workspace, go/no-go) without fake simulation |

### Path B — Product / code work

| | |
| - | - |
| **Decision** | **Deferred** — select after start-readiness packet or in parallel only if business delays client |
| **Why** | Valuable but scattered without explicit milestone; Sprint 099 should not jump to code in main without checklist |

### Path C — Contact provider implementation

| | |
| - | - |
| **Decision** | **Deferred** — planning sprint later if first client requires Outcome 3 |
| **Why** | Contract + gate done (045); 501 honest today; Outcomes 1–2 valid; provider = client-fork scoped implementation sprint, not default next doc sprint |

### Path D — Module / recipe hardening

| | |
| - | - |
| **Decision** | **Deferred** — backlog via `sprint-decision-checklist` after client path or explicit framework sprint |
| **Why** | Improves reuse; does not close operational-proof gap; contact/gallery maturity already documented |

### Path E — Admin / backoffice planning

| | |
| - | - |
| **Decision** | **Deferred** — large architecture lane; not blocking first authorized client |
| **Why** | Gated in registry; per-client vs Core undecided; no Sprint 098 trigger |

### Path F — Roadmap refresh / next phase

| | |
| - | - |
| **Decision** | **Absorbed by Sprint 098** (this doc) |
| **Why** | Separate roadmap-only sprint redundant after milestone decision recorded here |

### Path G — Targeted repair

| | |
| - | - |
| **Decision** | **Not needed** |
| **Why** | No closure blocker found |

---

## Chosen next milestone — detail

**Prepare for an authorized real client** — not start one in Sprint 099.

Sprint 099 should produce an **Authorized Real-Client Start Readiness Packet** that consolidates:

- business authorization checklist,
- private workspace / fork placement confirmation,
- pointer to existing workflow (no new packet stack),
- explicit **stop** if authorization missing,
- **no** fake client, fork, or filled records in AtlasFront main,
- optional branches (contact Outcome 3, module gaps) as **decision inputs**, not implementation.

**Does not start:** fork creation, implementation, deploy, maintenance, provider/CMS/ecommerce code, workflow re-polish.

---

## Paths not chosen (summary)

| Path | Reason deferred |
| ---- | ---------------- |
| Product/code | Needs explicit sprint scope after readiness or business priority |
| Contact provider | Client-fork implementation; honest stub sufficient until scoped |
| Module/recipe hardening | Framework improvement; secondary to first authorized proof |
| Admin/backoffice | Major gated architecture; not first-client blocker |
| Roadmap refresh | Done in Sprint 098 |
| Targeted repair | No blocker |

---

## Gated items (remain gated)

Reference [`gated-work-registry.md`](gated-work-registry.md) — do not auto-start:

- Road Repave execution
- Package extraction, generator/CLI
- CMS / admin / ecommerce / booking / client portal
- Visual builder, automated route smoke/reporting
- Fake-client simulation
- Provider implementation in main without Outcome 3 + fork scope

---

## Secondary backlog (after Sprint 099 or parallel if no client imminent)

1. **Contact provider implementation planning** — when first client needs email delivery
2. **Module/recipe hardening roadmap** — via sprint decision checklist
3. **Admin/backoffice architecture planning** — when product direction selects it
4. **Product code roadmap decision** — if business prioritizes framework over client

---

## Status docs updated

See Sprint 098 report §4 — hubs and backlog point to this decision + Sprint 099.

---

## Verification (Sprint 098)

| Check | Result |
| ----- | ------ |
| `pnpm lint` / `typecheck` / `build` | See sprint report §10 |
| Guardrails (Grep) | See sprint report §10 |

---

*Sprint 098 — next milestone decision.*
