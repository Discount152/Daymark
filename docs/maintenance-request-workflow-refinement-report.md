# Maintenance Request Workflow Refinement Report

**Sprint 081 — Lane A (Phase 3).** Docs-only refinement of post-launch maintenance/update request intake, classification, routing, and sprint handoff.

Related: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md), [`gated-work-registry.md`](gated-work-registry.md).

---

## What Was Inspected

- Sprint 077 post-launch doc §14–21 (intake, classification, urgent/normal, CR boundary — **§21 was stale**, pointed at Sprint 078)
- Sprint 080 Phase 3 plan Lane A scope
- [`client-change-request-workflow.md`](client-change-request-workflow.md) post-launch boundary
- [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12e
- Contact 501 behavior (source unchanged)

---

## Gaps Found

| Gap | Severity |
| --- | -------- |
| Maintenance intake template missing fields (ID, decision, Yellow/CR/future links) | Medium |
| No explicit **status** model (only informal New/In progress/Resolved) | Medium |
| Priority model not separated from status | Low |
| CR vs MNT boundary present but not tabulated both directions | Medium |
| Future-phase vs maintenance boundary thin | Medium |
| Provider/CMS/ecommerce routing not tied to gated-work registry | Low |
| Yellow / bug / framework-candidate sections scattered | Low |
| Maintenance sprint **planning** handoff not explicit | Medium |
| §21 still recommended Sprint 078 (obsolete) | High (stale) |

**No** need for a separate `docs/maintenance-request-workflow.md` — expanding the Sprint 077 durable doc keeps one post-launch source of truth.

---

## What Was Aligned

| Doc | Change |
| --- | ------ |
| `post-launch-client-handoff-maintenance-intake.md` | §14–§31: full refinement model (purpose, records, intake, types, statuses, priority, boundaries, Yellow, bugs, candidates, planning/reporting, stop conditions, Phase 3 placement) |
| `client-change-request-workflow.md` | Post-launch pointer + MNT→CR conversion note |
| `client-implementation-sprint-report-template.md` | §12e links to §16–§28 and status column |
| `client-delivery-workflow-index.md` | Step 12 points to §14–§30 |
| `start-here.md` | Post-launch path mentions §14–§30 |
| `phase-3-maintenance-systems-planning.md` | Lane A shipped; default Sprint 082 |

---

## Refinement Summary

- **Purpose:** MNT = post-launch update/fix/follow-up; not scope expansion, SLA, or gated platform by default.
- **Records:** `CLIENT-MAINTENANCE-REQUESTS.md` + optional `MNT-###`; CR separate; filled records in fork only.
- **Statuses:** 13-state model with next actions.
- **Priority:** Urgent live fix / normal / later / future / rejected — not SLA.
- **Routing:** Per-type table §17; gated platform → future phase / discovery / CR per registry.
- **Boundaries:** §21 CR, §22 future-phase, §23 provider/CMS/ecommerce/booking.

---

## Prompt Hygiene

- Used [`gated-work-registry.md`](gated-work-registry.md) by reference — did not paste full global gated list.
- No full Road Repave boilerplate in this report.

---

## Remains Future-Only

Per registry: automation, provider, CMS/admin/ecommerce, booking, extraction/CLI, Road Repave execution, fake records, pricing/legal/SLA.

---

## Verification

| Check | Result |
| ----- | ------ |
| `pnpm lint` / `typecheck` / `build` | Pass (27 routes) |
| Source changed | No |

---

## Sprint 082 Recommendation

**Path B (default):** `AtlasFront Sprint 082 — Maintenance Sprint Template And Reporting Polish`

Align implementation sprint report §12e and optional maintenance sprint planning checklist with §27–§28 — docs-only, no fake MNT, no real maintenance.

**Not recommended:** Path A repair (workflow complete), Path C registry follow-up, Path D source/docs mismatch.

---

*Sprint 081 — maintenance request workflow refinement complete.*
