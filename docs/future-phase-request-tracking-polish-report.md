# Future-Phase Request Tracking Polish Report

**Sprint 084 — Phase 3 Lane D.** Docs-only lifecycle for future-phase requests after launch.

Related: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) §33, [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12e, [`gated-work-registry.md`](gated-work-registry.md).

---

## What Was Inspected

- Post-launch §10, §17–§18, §22, §27a, §28, §32 deferral paths
- Sprint report §12e MNT/future-phase summary
- Phase 3 §7, change-request §13, launch/QA cross-links

---

## Gaps Found

| Gap | Fix |
| --- | --- |
| §10 treated as full lifecycle | **§10** = launch snapshot; **§33** = canonical post-launch lifecycle |
| Future-phase spread across §22, MNT deferral, §32 without register | **§33** register, statuses, routing, closeout |
| §12e lacked future-phase register block | Dedicated §12e table + summary counts |
| MNT vs future-phase conflation risk | §17/§18/§22 pointers; **Reclassified as MNT** only for miscategorization |
| No reference-first ID policy | Documented; **no `FP-###`** in Sprint 084 |

---

## Intentional — No New Durable Doc

**Did not create** `docs/future-phase-request-tracking-workflow.md`.

**§33** in post-launch doc owns the lifecycle; launch/QA/CR docs have 1–3 sentence cross-links only.

---

## Reference-First Tracking

Future-phase items use **Future-phase ID or reference** — e.g. handoff §10 row, §32 ref, `MNT-###`, `CR-###`, LB/QA ref, framework backlog note. **`FP-###` deferred** until real client use proves need.

---

## Boundaries Clarified

| Boundary | Rule |
| -------- | ---- |
| MNT vs future-phase | MNT = approved current-scope maintenance; future-phase ≠ silent MNT |
| CR vs future-phase | **Converted to CR** = promotion to scope-changing work; some → new phase/re-intake |
| §32 vs §33 | Limitations may route to §33; not identical registers |
| Framework candidate | Client §33 row ≠ automatic Core; repeated signal → backlog |
| Gated work | Registry §4 referenced in §33 stop conditions — not pasted in full |

---

## Alignments

| Doc | Change |
| --- | ------ |
| `post-launch-client-handoff-maintenance-intake.md` | §33 lifecycle; §10 snapshot; §17/§18/§22/§27a/§32 pointers |
| `client-implementation-sprint-report-template.md` | §12e future-phase register |
| `client-change-request-workflow.md` | Post-launch §33 + CR promotion |
| `phase-3-maintenance-systems-planning.md` | §7 → §33 |
| `client-qa-launch-blocker-triage-workflow.md` | §10/§33 pointers |
| `client-launch-signoff-go-live-decision-workflow.md` | §33 post-launch |
| `client-launch-readiness-checklist.md` | §33 deferred work |
| Status meta-docs | Sprint 084 / 085 |

---

## Prompt Hygiene

[`gated-work-registry.md`](gated-work-registry.md) referenced only — no full gated list or Road Repave boilerplate.

---

## Verification

| Check | Result |
| ----- | ------ |
| `pnpm lint` / `typecheck` / `build` | Pass (27 routes) |
| Guardrail searches | Pass — no `future-phase-request-tracking-workflow.md`; no `src/` client records |
| Source changed | No |

---

## Sprint 085 Recommendation

**Path B (default):** `AtlasFront Sprint 085 — Client Fork Upkeep / Upstream Update Strategy Polish`

Lane E — merge policy, conflict reporting, when client forks pull AtlasFront main (planning-only).

**Alternative:** Lane F — Framework candidate capture polish — only if Sprint 085 findings justify backlog hygiene first.


---

*Sprint 084 complete.*
