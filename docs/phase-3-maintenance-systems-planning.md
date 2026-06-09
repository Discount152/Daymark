# Phase 3 Maintenance Systems Planning

**Sprint 080 — docs/planning only.** Opens Phase 3 after Phase 2 closure (Sprint 079): defines how launched client sites are maintained and updated without scope creep or hidden context.

Related: [`phase-2-repeatability-closure-review.md`](phase-2-repeatability-closure-review.md), [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`gated-work-registry.md`](gated-work-registry.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

## Why Phase 3 Is Opening

Phase 2 (Sprints 066–079) documented the **client delivery road** from intake through post-launch handoff and maintenance **intake**. Launch is not the end of delivery — live sites accumulate content tweaks, asset updates, regressions, Yellow follow-ups, and “can we add X?” requests.

Phase 3 plans the **operating system** for that post-launch period: lanes, classification, reporting, fork upkeep, and framework candidate capture — **before** automation or real maintenance execution.

**Operational proof gap (carried forward):** Phase 2/3 docs are complete; a **full real client launch** through 071–077 fork records is still the best validator.

---

## 1. Phase 3 Purpose

```txt
Phase 3 focuses on maintaining, updating, and operating launched client sites after Phase 2 made the client delivery workflow repeatable.
```

Phase 3 should cover:

- Maintenance/update request intake (extends Sprint 077)
- Maintenance sprint planning and reporting expectations
- Known limitation (Yellow) follow-up after launch
- Future-phase request tracking
- Client fork upkeep and hygiene
- Post-launch regression handling
- Framework candidate capture from repeated maintenance needs
- High-level AtlasFront upstream → client fork update strategy (planning only)

---

## 2. Phase 3 Non-Purpose

Phase 3 is **not** automatically:

| Out of default Phase 3 scope | Registry |
| ---------------------------- | -------- |
| Automation (intake, QA, deploy, maintenance bots) | [`gated-work-registry.md`](gated-work-registry.md) §7 |
| CMS / admin / ecommerce / booking / client portal | §4 |
| Generator / CLI / package extraction | §5 |
| Contact provider implementation | §4 |
| Road Repave execution | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |
| Fake client / fake maintenance records in main | §1–2 |
| Pricing / legal / SLA / maintenance contracts | §3 |

Those remain **gated** unless a future sprint explicitly authorizes them.

---

## 3. Maintenance Operating Model

**Default flow** (model only — do not execute in Sprint 080):

```txt
post-launch handoff (CLIENT-POST-LAUNCH-HANDOFF.md)
  → maintenance/update request (CLIENT-MAINTENANCE-REQUESTS.md or MNT-###)
  → classify request
  → decide: routine update | urgent fix | scope change | future phase | reject
  → plan maintenance sprint (scope + verification)
  → implement only approved maintenance scope (client fork)
  → verify (lint/typecheck/build + route smoke as applicable)
  → report (sprint report template §12e or dedicated maintenance section)
  → update known limitations / future-phase tables
```

**Distinction from Phase 2 delivery:**

| Phase 2 | Phase 3 |
| ------- | ------- |
| First-time build to launch | Ongoing operation after launch |
| Scope approval before fork | Maintenance log + optional CR |
| Launch sign-off / go-live | Handoff already done |
| Preview → QA → launch gates | Regression + Yellow follow-up |

Canonical pre-launch path remains [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md). Post-launch entry: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md).

---

## 4. Maintenance Request Types

Align with [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) §14–15:

| Type | Default route |
| ---- | ------------- |
| Small content update | Normal maintenance sprint |
| Asset/image update | Maintenance; client supplies assets |
| Contact/hours/business info | Maintenance; **→ CR** if contact outcome changes |
| Bug/regression report | Urgent if live-critical; link QA log |
| QA follow-up | Tie to `CLIENT-QA-FINDINGS.md` |
| Yellow acceptance follow-up | Planned MNT; may close accepted limitation |
| Future-phase request | Future-phase table; not in current scope unless CR |
| Scope expansion | **→ [`client-change-request-workflow.md`](client-change-request-workflow.md)** |
| Provider/service change | CR or separate discovery sprint |
| Framework/Core candidate | Backlog via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) |
| Not included / rejected | Document reason in maintenance log |
| Needs separate discovery | Pause; clarify before work |

**Scope creep guard:** “Quick tweak” that changes approved v1 scope → change request, not silent maintenance.

---

## 5. Maintenance Sprint Planning

A **maintenance sprint** (client fork) should define before coding:

| Field | Purpose |
| ----- | ------- |
| Request IDs | `MNT-###` and/or log row in `CLIENT-MAINTENANCE-REQUESTS.md` |
| Approved scope | What is in / out for this sprint |
| Affected routes/modules | Pages, recipes, feature modules |
| Files expected to change | Content, config, assets, components |
| Verification | `pnpm lint`, `typecheck`, `build`; manual route smoke for touched routes |
| Client responsibilities | Assets, copy approval, DNS/provider access if relevant |
| Risks/blockers | Contact outcome, Yellow items, deploy if needed |
| Commit/push | Clear fork commits; not mixed with AtlasFront main |
| Report-back | [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) — use §12e Maintenance Sprint Status when applicable |

Do **not** create fake maintenance sprint reports in AtlasFront main during planning sprints.

---

## 6. Known Limitation Follow-Up

From handoff doc Yellow vs post-launch distinction:

| Label | Meaning |
| ----- | ------- |
| **Yellow at launch** | Limitation **accepted** for public launch (written in sign-off/blocker log) |
| **Post-launch update** | Planned follow-up — may address a Yellow item |

Rules:

- Yellow at launch ≠ ignored forever.
- Post-launch follow-up ≠ automatic emergency (classify urgency in MNT).
- A Yellow item **may** spawn `MNT-###` with classification “Yellow acceptance follow-up”.
- Closing a Yellow item should update handoff/limitation tables and optionally QA log.

---

## 7. Future-Phase Request Tracking

**Canonical post-launch lifecycle:** [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) **§33** (Sprint 084). **Launch snapshot:** handoff §10 — not the full lifecycle.

Track in client fork — **not** as committed v1 scope unless **CR** or explicit authorization. Reference-first IDs (no required `FP-###`).

| Rule | Detail |
| ---- | ------ |
| Future phase ≠ included now | Client must not assume approval |
| Vs MNT | Do not ship deferred/gated work as silent maintenance — §22 / §33 |
| Vs CR | Many promotions → `CR-###`; some → new phase/re-intake |
| Gated work | [`gated-work-registry.md`](gated-work-registry.md) §4 — reference only |
| Framework candidate | Client §33 row ≠ automatic Core — backlog when repeated |

Evidence: [`future-phase-request-tracking-polish-report.md`](future-phase-request-tracking-polish-report.md).

---

## 8. Client Fork Upkeep (Planning Level)

**Canonical strategy (Sprint 085):** [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md).

| Rule | Detail |
| ---- | ------ |
| Client-specific changes | Stay in client fork (`src/content/`, `src/config/`, client assets) |
| AtlasFront main | Reusable product only |
| Filled records | Never commit client-private records to main |
| Maintenance commits | One logical change per request/sprint when possible |
| Friction signal | Repeated fork pain → backlog candidate, not silent Core edit |
| Core promotion | Reusable module/API changes need **framework sprint** in main — not smuggled via client fork |

Post-launch integration: post-launch doc **§34** + maintenance plan §27a / report §12e.

---

## 9. AtlasFront Upstream-To-Client-Fork Update Strategy

**Canonical (Sprint 085):** [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) — decision model, customization protection, conflict reporting, verification, MNT/CR/§32/§33 links.

Summary: deliberate port of AtlasFront main improvements into a client fork (manual port, cherry-pick, merge, or docs-only) — **never** blind overwrite of client customization; gated work per registry §4.

Evidence: [`client-fork-upkeep-upstream-update-strategy-polish-report.md`](client-fork-upkeep-upstream-update-strategy-polish-report.md).

---

## 10. Framework Candidate Capture

**Canonical workflow (Sprint 086):** [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) — signals, capture fields, statuses, evidence model, promotion path, stop conditions.

Summary: capture reusable signals from MNT/CR/§32/§33/fork upkeep/QA → evaluate evidence → [`framework-backlog.md`](framework-backlog.md) → [`sprint-decision-checklist.md`](sprint-decision-checklist.md) → gated/repave gates when relevant → **explicit** framework sprint for Core.

**One client request is evidence, not approval.** Post-launch capture: §12e + §35 pointer.

Evidence: [`framework-candidate-capture-polish-report.md`](framework-candidate-capture-polish-report.md).

---

## 11. Phase 3 Roadmap Lanes

Do **not** start all lanes at once. Suggested order after this planning sprint:

| Lane | Focus | Typical sprint type |
| ---- | ----- | ------------------- |
| **A — Maintenance request workflow refinement** | Polish classification, routing, examples | Docs-only (default next) |
| **B — Maintenance sprint template / reporting** | Align sprint report §12e + maintenance checklist | Docs-only |
| **C — Known limitation follow-up tracking** | Yellow lifecycle after launch | Docs-only |
| **D — Future-phase request tracking** | Tables, discovery triggers | Docs-only |
| **E — Client fork upkeep / upstream update strategy** | Merge policy, conflict reporting | Docs-only |
| **F — Framework candidate capture** | Backlog hygiene from maintenance | Docs + backlog |
| **G — Real-client operating readiness dry-run** | Planning + docs-only review — [`real-client-operating-readiness-dry-run-plan.md`](real-client-operating-readiness-dry-run-plan.md) | No fake fork; real client = business authorization |

---

## 12. Gated-Work Registry Consolidation

**Created:** [`gated-work-registry.md`](gated-work-registry.md)

Replaces pasting the full “Do Not Recommend Automatically” list into every sprint prompt. Categories: universal guardrails, client-private records, pricing/legal/SLA, future roadmap lanes, decision-gated architecture, retired/test-client safeguards, automation gates, Phase 3 maintenance gates, Road Repave pointer.

**Prompt hygiene:** Future prompts reference the registry + 3–8 sprint-specific items only.

---

## 13. Road Repave Decision Placement

- **Canonical gate:** [`road-repave-decision-gate.md`](road-repave-decision-gate.md)
- **Sprint 079/080 conclusion:** **Remains gated** — no full launch, no second-client friction report, Stage D not authorized
- **Prompts:** Mention repave only when reviewing gate conditions or planning extraction/CLI/config switching

---

## 14. Prompt Hygiene Rule

```txt
Future sprint prompts should include only relevant guardrails, not the full global gated-work list.
```

Use:

- Short link to [`gated-work-registry.md`](gated-work-registry.md)
- Specific warnings when sprint touches deploy, fork, contact, maintenance, or architecture
- Full repave rules only on gate-review or repave-candidate sprints

---

## 15. Phase 3 Readiness Decision

**Phase 3 planning foundation complete.**

Planning docs and registry exist; operational lanes are defined; Sprint 077 maintenance intake remains the execution entry. No Phase 3 planning repair sprint required.

**Lane G planning (Sprint 087):** Operating readiness dry-run plan — no fake client simulation.

**Real client execution:** Still requires business authorization — not automatic after Lane G planning.

---

## 16. Sprint 081 Recommendation

**Lane D (shipped Sprint 084):** Future-phase request tracking §33 — [`future-phase-request-tracking-polish-report.md`](future-phase-request-tracking-polish-report.md).

**Lane E (shipped Sprint 085):** Client fork upkeep / upstream strategy — [`client-fork-upkeep-upstream-update-strategy-polish-report.md`](client-fork-upkeep-upstream-update-strategy-polish-report.md).

**Lane F (shipped Sprint 086):** Framework candidate capture — [`framework-candidate-capture-polish-report.md`](framework-candidate-capture-polish-report.md).

**Lane G (complete Sprint 087–088):** Operating readiness plan + review — [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md). Decision: **Ready with minor follow-up** (docs layer).

**Default next:** User-selected sprint — hardening chain 102–107 complete ([`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md)). Real-client go/no-go deferred until a real client is authorized.

---

## Verification Note (Sprint 080)

Docs-only sprint; `pnpm lint`, `typecheck`, `build` run on unchanged source baseline. Guardrail searches per sprint brief.

---

*Phase 3 maintenance systems planning — Sprint 080. Hardening chain 102–107 closed. Real-client go/no-go deferred.*
