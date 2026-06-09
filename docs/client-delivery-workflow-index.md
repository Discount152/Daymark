# Client Delivery Workflow Index

**Ordered map** through AtlasFront’s client-delivery documentation — start here when you are building a **real client site**, not browsing framework internals.

**Also see:** [`start-here.md`](start-here.md) (global entry) · [`documentation-map.md`](documentation-map.md)

Related: [`real-client-operating-readiness-dry-run-plan.md`](real-client-operating-readiness-dry-run-plan.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`project-direction.md`](project-direction.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`framework-backlog.md`](framework-backlog.md).

Sprint 046 — navigation index only; does not replace detailed checklists.

**This is the canonical ordered client workflow path.** [`start-here.md`](start-here.md) = entry routing; [`documentation-map.md`](documentation-map.md) = documentation catalog; this index = the ordered chain. The full step list lives here so other docs can link rather than duplicate it.


---

## Purpose

AtlasFront Phase 2 spread workflow guidance across many focused docs. This index answers:

- **What do I do first** for a real client project?
- **Which doc comes next?**
- **What outcome** should each stage produce?

Make clear:

- This is the **navigation page** for client delivery — not a substitute for [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) or [`client-fork-procedure.md`](client-fork-procedure.md).
- Keep this index updated when new workflow docs ship.
- **AtlasFront main** (`/`) remains framework/reference — client forks customize their own copy.
- **Filled client records** → client fork or private PM only — see [`gated-work-registry.md`](gated-work-registry.md) §2.

### Canonical doc ownership (one job per stage)

| Stage | Canonical doc | Not a substitute for |
| ----- | ------------- | -------------------- |
| Product readiness | [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) | Start readiness |
| **Authorized start readiness** | [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md) | Preflight |
| Engagement preflight | [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) | Intake |
| Kickoff / intake | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) + [`client-intake-packet.md`](client-intake-packet.md) | Proposal |
| Style direction | [`client-style-direction-intake.md`](client-style-direction-intake.md) | Fork procedure |
| Proposal / scope | [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) | Approval workflow |
| Scope approval | [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) | Launch sign-off |
| Fork start gate | [`client-fork-procedure.md`](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) | Dry-run checklist |
| Fork copy | [`client-fork-procedure.md`](client-fork-procedure.md) | Implementation handoff |
| Fork dry-run | [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) | Implementation |
| Implementation handoff | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) | Sprint report |
| Implementation sprint | [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) | Handoff |
| Preview feedback | [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) | Change requests only |
| QA / blockers | [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) | Preview feedback |
| Launch readiness | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) | Scope approval |
| Launch sign-off / go-live | [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) | Scope approval |
| Deploy | [`deployment-runbook.md`](deployment-runbook.md) | Launch readiness alone |
| Post-launch + maintenance | [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) | Pre-launch index |
| Change requests | [`client-change-request-workflow.md`](client-change-request-workflow.md) | Maintenance requests |
| Fork upkeep | [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) | Repave execution |
| Framework candidates | [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) | Core implementation |

### Execution order (manual)

| Step | Stage | Stop if | Continue if |
| ---- | ----- | ------- | ----------- |
| 1 | Readiness gate | **Not Ready** | **Ready** or **Ready With Known Limitations** |
| 1a | Authorized start readiness | Stop / fake test / no authorization / no workspace | **Go** → [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md) |
| 1b | Engagement preflight | Stop / no authorization / no private workspace | **Proceed to intake** per [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) |
| 2 | Kickoff packet | Stop conditions hit | Summary drafted |
| 2b | Style direction intake | Business goals unknown | [`client-style-direction-intake.md`](client-style-direction-intake.md) completed + translated |
| 2c | Proposal / scope summary | Style/intake incomplete | [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) sent to client |
| 2d | Approval / sign-off | Scope not reviewed | [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — approved or routed per status |
| 3 | Fork start gate + fork procedure | Gate/approval incomplete | [`client-fork-procedure.md`](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) pass → copy → [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) |
| 3b | Implementation handoff | Dry-run sign-off missing | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) completed in fork |
| 4 | Recipe adoption | Recipe not chosen | `page.tsx` wired in **client copy** |
| 5 | Content / config | — | Per [`customization-map.md`](customization-map.md) |
| 6 | Assets / visual | — | [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md); visual QA if tokens changed |
| 7 | Contact decision | Outcome 3 without provider | Outcome documented ([`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md)) |
| 8 | Local preview | Build fails / wrong repo | [`local-preview-checklist.md`](local-preview-checklist.md) pass |
| 8b | Preview feedback | Feedback not logged/classified | [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) — route to fix / CR / QA / blocker |
| 8c | QA / blocker triage | Unlogged P0/P1 or hidden blockers | [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) — `CLIENT-QA-FINDINGS.md`, `CLIENT-LAUNCH-BLOCKERS.md` |
| 9 | Launch readiness | **Red** launch gate | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) Green/Yellow |
| 9b | Launch sign-off | Not approved / open P0/P1 | [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) — `CLIENT-LAUNCH-SIGNOFF.md` |
| 9c | Go-live decision | Hold or blockers remain | `CLIENT-GO-LIVE-DECISION.md` — deploy only if proceed |
| 10 | Deploy | Sign-off/go-live not Green/Yellow | [`deployment-runbook.md`](deployment-runbook.md) |
| 11 | Post-launch handoff | Handoff not recorded | [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) — `CLIENT-POST-LAUNCH-HANDOFF.md` after post-launch checks |
| 12 | Maintenance / update intake | Request not logged, misrouted, or unreported | Post-launch §14–§30 (`MNT-###`); plan §27a → sprint → report §12e; **→ CR** if scope changes |
| 12b | Known limitations (post-launch) | Untracked Yellow/blockers | Post-launch **§32** register; reference-first in sprint reports |
| 12c | Future-phase tracking | Gated work treated as MNT | Post-launch **§33** register; **→ CR** if scope change |
| 12d | Fork upkeep / upstream | Unplanned ports | [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) |
| 12e | Framework candidates | Silent Core promotion | [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) — backlog only |

**Do not** implement provider delivery, config-selected recipes, automated route smoke/reporting, or repave **execution** in this chain unless explicitly authorized.

---

## Workflow Stages

### Stage 0a — Engagement Preflight

| Item | Detail |
| ---- | ------ |
| **Docs** | [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`real-client-engagement-preflight-packet-polish-report.md`](real-client-engagement-preflight-packet-polish-report.md) |
| **Outcome** | Authorization + private workspace + gated/contact/no-clone screening recorded in **private** workspace; decision **Proceed to intake** (or routed pause/reject) |

**Not in this stage:** filled preflight in AtlasFront main; proposal/scope; fork creation.

### Stage 0 — Project Fit / Kickoff

| Item | Detail |
| ---- | ------ |
| **Docs** | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) (**primary**), [`client-intake-packet.md`](client-intake-packet.md) (field companion), [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md), [`real-client-intake-packet-readiness-polish-report.md`](real-client-intake-packet-readiness-polish-report.md) |
| **Outcome** | Kickoff summary + intake tables in **private** workspace; intake complete for proposal; gated/contact/no-clone captured |

### Stage 0b — Client Style Direction Intake

| Item | Detail |
| ---- | ------ |
| **Docs** | [`client-style-direction-intake.md`](client-style-direction-intake.md), [`client-style-direction-intake-polish-report.md`](client-style-direction-intake-polish-report.md) |
| **Outcome** | Client answers in plain language; developer translation to recipe, modules, visual direction, no-clone, asset readiness; internal summary ready for handoff |

**Not in this stage:** visual builder, preset runtime switching, or fork implementation.

### Stage 0c — Proposal / Scope Summary (client approval)

| Item | Detail |
| ---- | ------ |
| **Docs** | [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) (§1b–1h, §17 complete), [`real-client-proposal-scope-packet-final-review-report.md`](real-client-proposal-scope-packet-final-review-report.md) |
| **Outcome** | Agreed v1 scope in private workspace; included/excluded, assumptions, Yellow, gated routing documented; ready for approval workflow |

**Not in this stage:** pricing, legal contract, fake proposal, or fork implementation.

### Stage 0d — Approval / Sign-Off

| Item | Detail |
| ---- | ------ |
| **Docs** | [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) (§16 complete), [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md) |
| **Outcome** | `CLIENT-SCOPE-APPROVAL.md` in **client fork**; included/excluded/gated/contact/no-clone confirmed; **not** launch approval |

**Not in this stage:** legal contract, pricing, fake approval record, or fork implementation.


---

### Stage 1 — Fork / Copy Setup + Dry-Run Validation

| Item | Detail |
| ---- | ------ |
| **Docs** | [`client-fork-procedure.md`](client-fork-procedure.md), [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md), [`customization-map.md`](customization-map.md), [`client-fork-dry-run-checklist-polish-report.md`](client-fork-dry-run-checklist-polish-report.md) |
| **Outcome** | Safe client copy; `origin` handled; post-copy `pnpm install/lint/typecheck/build`; customization order, route smoke, sign-off template completed |

---

### Stage 1b — Implementation Handoff (after dry-run sign-off)

| Item | Detail |
| ---- | ------ |
| **Docs** | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`real-client-implementation-handoff-final-review-report.md`](real-client-implementation-handoff-final-review-report.md) |
| **Outcome** | Dry-run Ready (or accepted Needs follow-up); approved scope → build/non-build lists; fork identity; lanes; content/assets/visual/no-clone/contact/gated; Yellow; verification + sprint report handoff — **fork only** |

**During implementation sprints:** log post-approval changes per [`client-change-request-workflow.md`](client-change-request-workflow.md); after each sprint fill [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) in the client fork; after preview rounds log feedback per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md); after QA passes log findings/blockers per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md).

**Not in this stage:** provider implementation, fake client work, or AtlasFront main edits.

---

### Stage 2 — Homepage Recipe Selection

| Item | Detail |
| ---- | ------ |
| **Docs** | [`client-homepage-recipes.md`](client-homepage-recipes.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md), preview index `/recipes` in AtlasFront main |
| **Outcome** | One recipe chosen; `src/app/page.tsx` wired in **client copy**; content contract understood; manual validation gates applied |

**Evidence:** [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md) — manual adoption validated.

---

### Stage 3 — Content / Config Customization

| Item | Detail |
| ---- | ------ |
| **Docs** | [`customization-map.md`](customization-map.md), [`client-site-setup.md`](client-site-setup.md) |
| **Outcome** | Client identity in `site.config`, nav/footer, SEO, page content modules; no starter/demo copy visible; framework changes separated from client-only edits |

---

### Stage 4 — Assets / Visual Direction

| Item | Detail |
| ---- | ------ |
| **Docs** | [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) (hub), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md), [`token-change-safety-gate.md`](token-change-safety-gate.md), [`visual-qa-checklist.md`](visual-qa-checklist.md) |
| **Outcome** | Asset state documented (draft / preview / launch); logo, favicon, OG, gallery per hub; token gate + visual QA if tokens changed |

---

### Stage 5 — Contact Decision

| Item | Detail |
| ---- | ------ |
| **Docs** | [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) (Outcomes 1/2/3), [`contact-provider-contract.md`](contact-provider-contract.md), [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md); selection criteria **only if Outcome 3** |
| **Outcome** | Documented outcome: **1 stub honest** / **2 alternate contact path** / **3 real provider** (blocks public launch until implementation sprint in **client fork**) |

**Not automatic:** provider implementation in AtlasFront main.

---

### Stage 6 — Local Preview / QA

| Item | Detail |
| ---- | ------ |
| **Docs** | [`local-preview-checklist.md`](local-preview-checklist.md), [`qa-checklist.md`](qa-checklist.md), [`visual-qa-checklist.md`](visual-qa-checklist.md) |
| **Outcome** | Site reviewable locally; route smoke pass; contact API expectations documented (501 OK if honest); blockers listed for client review |

---

### Stage 7 — Launch Readiness

| Item | Detail |
| ---- | ------ |
| **Docs** | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`deployment-runbook.md`](deployment-runbook.md) |
| **Outcome** | Launch blockers resolved or **explicitly accepted in writing**; production URL and env documented; deploy executed |

---

### Stage 8 — Post-Launch / Maintenance

| Item | Detail |
| ---- | ------ |
| **Docs** | [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) § Post-Launch Checks, [`deployment-runbook.md`](deployment-runbook.md) |
| **Outcome** | `CLIENT-POST-LAUNCH-HANDOFF.md` completed; ongoing requests in `CLIENT-MAINTENANCE-REQUESTS.md`; scope changes via change request workflow |

---

## Quick Path

Minimum doc chain for a first real client fork:

```txt
first-real-client-readiness-gate.md
  → authorized-real-client-start-readiness-packet.md (private filled copy; Go)
  → real-client-engagement-preflight-packet.md (private filled copy; Proceed to intake)
  → real-client-kickoff-packet.md (complete intake + summary)
  → client-style-direction-intake.md
  → client-proposal-scope-summary-template.md
  → client-approval-signoff-workflow.md (CLIENT-SCOPE-APPROVAL.md)
  → client-fork-procedure.md#client-fork-start-gate-after-scope-approval
  → client-fork-procedure.md (create copy)
  → client-fork-dry-run-checklist.md
  → client-implementation-handoff-template.md
  → homepage-recipe-adoption-guide.md
  → customization-map.md
  → visual-launch-readiness-workflow.md
  → asset-starter-pack.md (+ social-preview-and-favicon-guide.md + gallery-asset-workflow.md)
  → contact-delivery-launch-decision-gate.md
  → client-change-request-workflow.md (CLIENT-CHANGE-REQUESTS.md — during implementation)
  → client-implementation-sprint-report-template.md (sprint-reports/SPRINT-###.md)
  → local-preview-checklist.md
  → client-preview-feedback-workflow.md (preview-feedback/PF-###.md)
  → client-qa-launch-blocker-triage-workflow.md (CLIENT-QA-FINDINGS.md, CLIENT-LAUNCH-BLOCKERS.md)
  → visual-qa-checklist.md (if tokens/visuals changed)
  → client-launch-readiness-checklist.md
  → client-launch-signoff-go-live-decision-workflow.md (CLIENT-LAUNCH-SIGNOFF.md, CLIENT-GO-LIVE-DECISION.md)
  → deployment-runbook.md
  → post-launch-client-handoff-maintenance-intake.md (CLIENT-POST-LAUNCH-HANDOFF.md, CLIENT-MAINTENANCE-REQUESTS.md, maintenance-requests/MNT-###.md)
  → client-fork-upkeep-upstream-update-strategy.md (upstream ports when needed)
  → framework-candidate-capture-workflow.md (signals → framework-backlog.md)

Repave (optional, gated): road-repave-decision-gate.md → road-repave-audit-plan.md
  (do NOT assume phase-2-road-repave-audit.md or execution now)
```

---

## Evidence Capture

Every **real client fork** should record (in client repo notes or a short report):

| Field | Why |
| ----- | --- |
| **Selected recipe** | Reuse pattern for similar clients |
| **Files changed** (categories) | Boundary audit — client vs framework |
| **Content gaps** | What client still owes |
| **Asset gaps** | Deferred items and launch risk |
| **Contact decision** | Stub / alternate / provider + status |
| **Visual QA result** | Pass or documented limitations |
| **Launch blockers** | Yellow/red items from launch checklist |
| **Framework friction** | What was confusing or missing in docs |
| **Backlog candidates** | Proposals for AtlasFront main — not automatic sprints |

Feed friction into [`framework-backlog.md`](framework-backlog.md) via [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

---

## Automation Triggers

Future automation is justified **only after repeated friction** across **2+ real client forks**, not after one project.

| Repeated friction | Possible future work (not automatic) |
| ----------------- | ------------------------------------ |
| Same recipe adoption mistakes | Config-selected recipe switching; recipe/content validation helpers |
| Same asset path confusion | Generator/CLI scaffolding; richer asset starter automation |
| Same contact setup questions | Contact provider adapter template; env scaffolding in implementation sprint |
| Same visual token edits | Static visual preset token files |
| Same deploy/env mistakes | Generator/CLI or hosted template improvements |

**Do not implement** these in AtlasFront main until evidence is documented in client fork reports.

---

## What Remains Manual Today

| Area | Manual process |
| ---- | -------------- |
| Project fit / kickoff | Kickoff packet + intake |
| Fork creation | Clone/robocopy per fork procedure |
| Recipe selection | `/recipes` preview + adoption guide |
| Recipe adoption | Single `page.tsx` import swap |
| Content customization | Edit `src/content/` + config |
| Visual tokens | `globals.css` + manual preset adoption |
| Asset placement | `public/` per asset docs |
| Contact provider | Selection criteria + launch gate; implementation sprint when needed |
| Launch approval | Client/decision maker sign-off |
| Deployment | Manual runbook |

---

## Related Docs (Grouped)

### Kickoff & fit

- [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md)
- [`client-style-direction-intake.md`](client-style-direction-intake.md)
- [`client-style-direction-intake-polish-report.md`](client-style-direction-intake-polish-report.md)
- [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md)
- [`client-proposal-scope-summary-polish-report.md`](client-proposal-scope-summary-polish-report.md)
- [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md)
- [`client-approval-signoff-workflow-polish-report.md`](client-approval-signoff-workflow-polish-report.md)
- [`client-change-request-workflow.md`](client-change-request-workflow.md)
- [`client-change-request-workflow-polish-report.md`](client-change-request-workflow-polish-report.md)
- [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md)
- [`client-implementation-sprint-report-template-polish-report.md`](client-implementation-sprint-report-template-polish-report.md)
- [`client-intake-packet.md`](client-intake-packet.md)
- [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md)
- [`sprint-decision-checklist.md`](sprint-decision-checklist.md)

### Fork & customize

- [`client-fork-procedure.md`](client-fork-procedure.md)
- [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md)
- [`client-fork-dry-run-checklist-polish-report.md`](client-fork-dry-run-checklist-polish-report.md)
- [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md)
- [`client-implementation-handoff-template-polish-report.md`](client-implementation-handoff-template-polish-report.md)
- [`customization-map.md`](customization-map.md)
- [`client-site-setup.md`](client-site-setup.md)
- [`public-usage-matrix.md`](public-usage-matrix.md)

### Homepage recipes

- [`client-homepage-recipes.md`](client-homepage-recipes.md)
- [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md)
- [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)
- [`recipe-validation-strategy.md`](recipe-validation-strategy.md)
- [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md)

### Assets & visual

- [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md)
- [`asset-visual-launch-qa-alignment-report.md`](asset-visual-launch-qa-alignment-report.md)
- [`asset-starter-pack.md`](asset-starter-pack.md)
- [`gallery-asset-workflow.md`](gallery-asset-workflow.md)
- [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md)
- [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md)
- [`visual-qa-checklist.md`](visual-qa-checklist.md)
- [`token-change-safety-gate.md`](token-change-safety-gate.md)

### Contact

- [`contact-provider-contract.md`](contact-provider-contract.md)
- [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md)
- [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md)

### Preview, launch, deploy

- [`local-preview-checklist.md`](local-preview-checklist.md)
- [`qa-checklist.md`](qa-checklist.md)
- [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md)
- [`first-deploy-checklist.md`](first-deploy-checklist.md)
- [`deployment-runbook.md`](deployment-runbook.md)

### Product direction

- [`phase-2-product-priorities.md`](phase-2-product-priorities.md)
- [`framework-backlog.md`](framework-backlog.md)
- [`implementation-rules.md`](implementation-rules.md)

---

*Client delivery workflow index version: Sprint 100 — product/code direction recorded; workflow unchanged (start readiness packet 099).*
