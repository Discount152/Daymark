# Gated Work Registry

**Canonical list** of work that must **not** be recommended or started automatically in AtlasFront sprints.

Related: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`docs-workflow-operating-system-final-polish-report.md`](docs-workflow-operating-system-final-polish-report.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`road-repave-decision-gate.md`](road-repave-decision-gate.md), [`implementation-rules.md`](implementation-rules.md), [`start-here.md`](start-here.md), [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md).

Sprint 080 — consolidates repeated “Do Not Recommend Automatically” boilerplate from sprint prompts.

**Platform pivot (Sprint 110):** Product direction is now a **self-service visual builder** — see [`atlasfront-strategic-platform-direction.md`](atlasfront-strategic-platform-direction.md). Framework era frozen at tag **`framework-era-final`**. §4–5 below are **reclassified**; do not treat “visual builder” as forbidden for platform sprints.

**Sprint 121 cutline (planning):** Implementation order is **layout zone schema → editor/DnD** — not schema-demo section-selection polish. See [`platform-foundation-cutline-layout-direction-review.md`](platform-foundation-cutline-layout-direction-review.md).

**Sprint 124 placement rules:** Typed constraints in `layout-placement-rules.ts` — future DnD must obey; no drag runtime in main yet.

**Sprint 125 responsive rules:** Breakpoint defaults in `layout-responsive-rules.ts` — future editor applies CSS later; not responsive editor UI yet.

**Sprint 126 layout foundation review:** Layout stack complete for **editor-shell planning** — see [`platform-layout-foundation-review.md`](platform-layout-foundation-review.md). Defer schema-demo polish and layout source unless critical; no editor shell implementation until planning (Sprint 127+).

**Sprint 127 editor shell planning:** Product editor at `/platform/editor` (Sprint 128 scaffold); [`editor-shell-architecture-planning.md`](editor-shell-architecture-planning.md). Schema-demo is not the product editor. No auth/DB/DnD in shell scaffold.

---

## Purpose

This registry is the **single source of truth** for default guardrails and **default deferrals**. It does **not** mean work is forbidden forever — items are **deferred until evidence, scope, or explicit authorization**, or **authorized** under Sprint 110 platform lanes.

---

## How To Use It

| Audience | Rule |
| -------- | ---- |
| **Sprint prompt authors** | Reference this doc; repeat **only** items directly relevant to the sprint |
| **contributors executing sprints** | Read relevant categories before starting; do not expand scope into gated lanes |
| **Decision gates** | Road Repave and repave-adjacent work use [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — do not duplicate full repave rules here |

**Prompt replacement rule:** Do **not** paste this entire registry into every future sprint prompt. Use:

```txt
Guardrails: see docs/gated-work-registry.md — include only items relevant to this sprint.
```

Add **specific** warnings when the sprint touches contact, client forks, deploy, maintenance, architecture, or automation.

---

## 1. Universal Sprint Guardrails

Unless the sprint **explicitly** scopes the work:

| Guardrail | Meaning |
| --------- | ------- |
| No fake client artifacts | No fictional business records, launches, handoffs, maintenance logs, QA/blockers, previews, or filled `CLIENT-*.md` in AtlasFront main |
| Client-private records in fork only | Filled `CLIENT-*`, `PF-###`, `MNT-###`, `SPRINT-###` live in **client fork** or private PM — not main |
| Docs-only sprints | No `src/` edits unless sprint type allows source inspection only |
| No silent scope expansion | Non-goals must be stated; gated lanes need explicit authorization |
| No deployment unless scoped | Deploy/maintenance sprints only when user authorizes |
| AtlasFront = product | Platform is the product; starter `/` and tag `framework-era-final` are reference until schema platform ships |
| No-clone discipline | Same framework quality; different client visual identity |
| Honest limitations | Do not imply features exist when source/docs say stub/future |

---

## 2. Client-Private Record Safeguards

Do not create in **AtlasFront main**:

- `CLIENT-SCOPE-APPROVAL.md`, `CLIENT-IMPLEMENTATION-HANDOFF.md`, `CLIENT-LAUNCH-SIGNOFF.md`, `CLIENT-GO-LIVE-DECISION.md`
- `CLIENT-POST-LAUNCH-HANDOFF.md`, `CLIENT-MAINTENANCE-REQUESTS.md`, `CLIENT-CHANGE-REQUESTS.md`
- `CLIENT-QA-FINDINGS.md`, `CLIENT-LAUNCH-BLOCKERS.md`
- `preview-feedback/PF-###.md`, `maintenance-requests/MNT-###.md`, `sprint-reports/SPRINT-###.md` (filled)

Templates and workflow docs in main are allowed; **filled** client records are not.

---

## 3. Pricing / Legal / SLA Safeguards

Unless the sprint is **explicitly** scoped for business/legal work (rare; usually out of AtlasFront repo):

- No pricing numbers, cost estimates, or fee schedules
- No legal contract terms, counsel-approved copy generation, or SLA commitments
- No invoice/payment/deposit workflow
- No maintenance contract language or support response-time guarantees

Use honest limitation language; client/legal owns production copy.

---

## 4. Authorized platform lanes (Sprint 110+)

**Auto-recommend only when sprint scope explicitly includes platform work.** Architecture: [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md).

| Lane | Scope |
| ---- | ----- |
| **Visual builder / editor** | Schema-driven editor, module library, layout engine |
| **Drag-and-drop composition** | Section reorder, zones, ghost previews — constrained engine |
| **Onboarding wizard** | Industry category, variants, guided content |
| **Runtime template / style selection** | User-facing preset/variant pickers (validated) |
| **Schema persistence** | Draft / preview / publish, autosave |
| **Render + builder module registry** | Pair modules; single render path |
| **AI-assisted copy** | Wizard/editor assist — user remains in control |

---

## 5. Product packs & deferred lanes

Do **not** smuggle into core builder without explicit pack scope:

| Pack / lane | Examples | Phase hint |
| ----------- | -------- | ---------- |
| **Admin / CMS pack** | Media pipeline, non-dev editing at scale | Post–core builder MVP |
| **Commerce pack** | Cart, checkout, payments (static product display ≠ commerce) | Pack |
| **Booking / portal pack** | Appointments, accounts, client portals | Pack |
| **Agency workspace** | Multi-client B2B dashboard | Phase 2 |
| **Franchise / BI** | Operator analytics, territories | Phase 3 |
| **Contact provider** | Resend/SMTP/etc. — tenant/fork; main 501 until policy changes | Outcome 3 / fork |
| **Gallery advanced** | Lightbox, filter, upload (upload may move earlier for editor) | Prioritize with media sprint |
| **Motion / interactive** | Heavy animation libraries | Deferred |
| **Maintenance automation** | Auto ticketing bots | Deferred |
| **Framework-era-only** | More manual recipes, workflow-doc polish, fake-client simulation | **Stop** |

---

## 6. Decision-gated infrastructure (unchanged default)

Still requires evidence, [`road-repave-decision-gate.md`](road-repave-decision-gate.md) when applicable, and explicit authorization:

| Item | Notes |
| ---- | ----- |
| **Road Repave Audit execution** | Still gated — not required for platform pivot |
| **Package extraction** | Repave + multi-fork evidence |
| **Generator / CLI** | Repave + documented manual pain |
| **Runtime validation helpers** | May align with schema validation — separate sprint |

**Reclassified (platform, not repave-blocked):** config-selected homepage composition, visual preset runtime application — implement via **schema + registry**, not legacy manual recipe copy.

Do **not** create `docs/phase-2-road-repave-audit.md` unless executing an authorized repave sprint.

---

## 7. Retired / Safeguards

| Item | Rule |
| ---- | ---- |
| **Fake client build** | No fictional client implementation in main |
| **Fake launch / post-launch** | No simulated go-live records for training |
| **Retired test-client routes in main** | Do not add |

---

## 8. Automation Gates

Do not build without repeated friction evidence (typically **2+ real client forks**) and explicit sprint scope:

- Automated route smoke tooling
- Automated QA / launch blocker trackers
- Automated launch / deployment orchestration
- Automated maintenance / update-request tooling
- Automated reporting / feedback / change-request trackers
- Generated asset manifests (beyond documented manual paths)

---

## 9. Phase 3 / Maintenance-Specific Gates

Phase 3 **plans** maintenance; it does not auto-start:

- Real maintenance work in a client fork (unless user names fork + scope)
- Fake `MNT-###` or filled maintenance logs in main
- Upstream→fork merge automation (manual strategy: [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) — until authorized)
- Treating every client tweak as Core promotion

See [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md) for operating model.

---

## 10. Road Repave — Canonical Decision Place

**Do not** repeat full Road Repave boilerplate in every sprint prompt.

When relevant (architecture, extraction, CLI, config switching, major doc drift review):

1. Read [`road-repave-decision-gate.md`](road-repave-decision-gate.md)
2. Confirm triggers; default remains **keep gated** unless checklist + authorization say otherwise

---

## 11. Quick Reference For Prompt Authors

**Minimum sprint prompt guardrail block (preferred):**

```markdown
## Guardrails

See [`gated-work-registry.md`](gated-work-registry.md). This sprint is [docs-only | implementation | client fork — name fork].

Relevant gated items for this sprint:
- [list 3–8 items only if needed]
```

**Remove from future prompts:** full 40-item “Do Not Recommend Automatically” paste; full Road Repave essay unless gate review sprint.

---

*Gated work registry version: Sprint 080; platform pivot reclassification: Sprint 110.*
