# Real-Client Operating Readiness Dry-Run Plan

**Phase 3 Lane G — planning only.** How to verify AtlasFront’s **documented** real-client operating workflow is ready **before** an authorized client fork starts — **without** fake clients, fake forks, or filled records in main.

Related: [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`gated-work-registry.md`](gated-work-registry.md), [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md).

Sprint 087 — **plan the dry-run**; Sprint 088 (default) may **run** a docs-only readiness review using this plan. Guardrails: [`gated-work-registry.md`](gated-work-registry.md) — relevant items only.

---

## 1. Operating Readiness Purpose

**Operating readiness** means AtlasFront’s workflow docs, templates, and governance can support an **authorized real client** from intake through post-launch maintenance — when business chooses to start.

It is **not** automatically:

- real client execution,
- fake client simulation,
- implementation, deployment, or maintenance work,
- pricing/legal/SLA,
- automation, provider/CMS/admin/ecommerce,
- package extraction, generator/CLI, Road Repave execution.

```txt
Readiness planning checks whether the workflow is ready.
It does not simulate a fake client.
```

**Distinction:** [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) = AtlasFront **product** ready for first real fork. **This plan** = full **operating path** (pre + post launch) ready to follow without contradiction.

---

## 2. Dry-Run Planning Boundary

### This sprint / plan MAY

- Inspect canonical docs and workflow order
- Confirm private record placement rules
- List pass/fail criteria for a future docs-only review (Sprint 088)
- Identify blockers and source/docs mismatches

### MUST NOT create

- Fake client fork or fake business
- Filled `CLIENT-*`, `MNT-###`, `CR-###`, `PF-###`, `SPRINT-###` in AtlasFront main
- Fictional intake, proposal, approval, launch, post-launch, or maintenance narratives presented as real

**Historical dry-run evidence** under `docs/dry-runs/` (e.g. Harbor & Pine) is **allowed as history** — do not copy into a new real fork.

---

## 3. Real-Client Start Conditions

Before starting an **authorized** real-client workflow:

| # | Condition |
| - | --------- |
| 1 | Real client/business exists; discovery/intake **authorized** |
| 2 | Client information sufficient to begin kickoff (or gaps owned) |
| 3 | Private project / client fork location chosen (sibling to AtlasFront main) |
| 4 | Team agrees **filled records stay out of AtlasFront main** |
| 5 | Initial engagement scope known enough for intake + proposal path |
| 6 | Contact outcome constraints understood (Outcomes 1/2/3) |
| 7 | Gated-work boundaries understood ([`gated-work-registry.md`](gated-work-registry.md)) |
| 8 | No-clone / visual differentiation rule understood |
| 9 | Sprint reporting and change/maintenance routing understood |
| 10 | [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) allows (**Ready** or **Ready With Known Limitations**) |


---

## 4. Private Record Placement Readiness

| Location | Allowed |
| -------- | ------- |
| **AtlasFront main** | Blank templates, workflow docs, governance, generic examples only where explicitly allowed |
| **Client fork / private PM** | All **filled** client records |

**Filled records (fork/private only):**

```txt
CLIENT-SCOPE-APPROVAL.md
CLIENT-LAUNCH-SIGNOFF.md
CLIENT-GO-LIVE-DECISION.md
CLIENT-POST-LAUNCH-HANDOFF.md
CLIENT-MAINTENANCE-REQUESTS.md
CLIENT-CHANGE-REQUESTS.md
CLIENT-QA-FINDINGS.md
CLIENT-LAUNCH-BLOCKERS.md
preview feedback (PF-### or log)
MNT-### / maintenance-requests/
CR-### / change log
§32 limitation / §33 future-phase register rows
framework candidate source notes (no private PII in main backlog)
maintenance sprint reports (SPRINT-###)
```

---

## 5. End-To-End Workflow Readiness Checklist

Use for **docs-only review** (Sprint 088 default). Mark each row: **Pass** | **Gap** | **N/A**.

| Stage | Canonical doc(s) | Expected record (fork/private) | Stop if | Next handoff |
| ----- | ---------------- | ------------------------------ | ------- | ------------ |
| Readiness gate | [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) | Gate outcome noted in PM | **Not Ready** | Engagement preflight |
| Engagement preflight | [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) | Private preflight table | Stop / no authorization | Kickoff |
| Intake / kickoff | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-intake-packet.md`](client-intake-packet.md) | Kickoff summary | Stop conditions | Style direction |
| Style direction | [`client-style-direction-intake.md`](client-style-direction-intake.md) | Intake summary | Goals unknown | Proposal |
| Proposal / scope | [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) | Client-facing scope | Incomplete intake | Approval |
| Scope approval | [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) | `CLIENT-SCOPE-APPROVAL.md` | Not approved | Fork gate |
| Fork start gate | Kickoff + approval | Gate table clear | Blockers | Fork procedure |
| Fork / dry-run | [`client-fork-procedure.md`](client-fork-procedure.md), [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) | Copy validated | Build fail | Handoff |
| Implementation handoff | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) | Handoff in fork | No sign-off | Sprints |
| Implementation sprint | [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) | Report in fork | — | Preview/QA |
| Change requests | [`client-change-request-workflow.md`](client-change-request-workflow.md) | `CLIENT-CHANGE-REQUESTS.md` | Scope creep silent | Revise scope |
| Preview feedback | [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) | Feedback log | Unclassified | QA/blocker |
| QA / blockers | [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) | QA + blocker logs | Hidden P0/P1 | Launch readiness |
| Launch readiness | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) | Checklist results | **Red** | Sign-off |
| Launch sign-off | [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) | `CLIENT-LAUNCH-SIGNOFF.md` | Open P0/P1 | Go-live |
| Go-live | Same + [`first-deploy-checklist.md`](first-deploy-checklist.md) | `CLIENT-GO-LIVE-DECISION.md` | Hold | Deploy |
| Deploy | [`deployment-runbook.md`](deployment-runbook.md) | Runbook steps | No sign-off | Post-launch |
| Post-launch handoff | [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) | `CLIENT-POST-LAUNCH-HANDOFF.md` | Skipped checks | MNT |
| Maintenance intake | Post-launch §14–§30 | `CLIENT-MAINTENANCE-REQUESTS.md`, `MNT-###` | Misrouted | Plan §27a |
| Maintenance sprint | §27a, template §12e | Plan + report in fork | No verification | Close MNT |
| Known limitations | Post-launch §32 | §32 register | Yellow mashed | MNT/CR/§33 |
| Future-phase | Post-launch §33 | §33 + §10 snapshot | Silent gated work | CR/§33 |
| Fork upkeep / upstream | [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) | Update plan in fork | Blind overwrite | §12e |
| Framework candidates | [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) | §12e + backlog note | Silent Core | Checklist |

**Navigation index:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

## 6. Readiness Blocker Model

| Blocker type | Example | Action |
| ------------ | ------- | ------ |
| Missing canonical doc | Stage has no owner doc | Add/link doc sprint |
| Workflow order conflict | Two docs disagree on sequence | Repair cross-links |
| Private record unclear | Template implies main commit | Fix placement language |
| Source/docs mismatch | Doc claims provider exists | Recommend Sprint 088 Path C repair |
| Contact outcome ambiguous | Outcome 3 without provider plan | Gate launch |
| Fake-client temptation | Prompt asks for sample CLIENT-* in main | Reject; use this plan |
| MNT/CR/§32/§33 boundary unclear | Same ask routed two ways | Polish post-launch §§ |
| Gated work unstated | CMS in scope without CR | Registry + proposal §10 |
| Implementation required for readiness | Build broken in main | Framework sprint — not client |
| Client-facing jargon | Kickoff unreadable | Plain-language pass |
| Verification unclear | No lint/typecheck expectation | Point to fork procedure |

---

## 7. Client-Facing Language Readiness

Check: [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-style-direction-intake.md`](client-style-direction-intake.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), post-launch client-facing paragraphs.

| Check | Pass criteria |
| ----- | ------------- |
| Plain language in client-shared sections | No unnecessary framework jargon |
| Internal mapping | Technical refs OK in developer sections |
| No pricing/legal/SLA in AtlasFront docs | Honest limitations only |
| Responsibilities | Clear but not contractual |

---

## 8. No-Clone Readiness

```txt
Same framework quality system.
Different client visual identity.
```

Confirm rule appears in: style intake, proposal, handoff, sprint report, preview feedback, QA triage, launch sign-off, post-launch handoff, framework candidate workflow (reject clone-site Core).

---

## 9. Contact Outcome Readiness

Per [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md):

| Outcome | Readiness rule |
| ------- | -------------- |
| **Outcome 1** | Stub/honest limitation — not silent “form works” at launch |
| **Outcome 2** | Alternate path documented — can support launch when approved |
| **Outcome 3** | Provider implementation = **separate** gated scope — not default in main |

Intake/proposal/launch docs must **not** imply provider delivery exists in Core by default (`CONTACT_DELIVERY_NOT_CONFIGURED` in main).

---

## 10. Maintenance Readiness (Docs Layer)

Phase 3 lanes A–F should be **Pass** at planning layer:

| Lane | Doc anchor |
| ---- | ---------- |
| A | Post-launch §14–§30 |
| B | §27a–§27b, template §12e |
| C | §32 |
| D | §33 |
| E | [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) |
| F | [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) |

---

## 11. Source / Docs Reality Readiness

Docs must **not** imply unsupported behavior in AtlasFront main:

| Do not imply exists | Reality |
| ------------------- | ------- |
| Provider-backed contact delivery | 501 stub unless Outcome 3 scoped in **fork** |
| CMS / admin / ecommerce / booking / portal | Gated — registry §4 |
| Gallery lightbox / upload pipeline | Gated / future-phase |
| Automation, generator, CLI, package extraction | Gated — registry §5–§7 |
| Visual builder / Wix-style editing | Gated |
| Client self-editing | Future-phase |

If mismatch found → recommend **Sprint 088 source/docs repair**, not real-client execution.

---

## 12. Readiness Dry-Run Execution Structure (Sprint 088 — complete)

**Sprint 087 planned; Sprint 088 executed** (docs-only, no fake records). Results: [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md).

| Step | Action |
| ---- | ------ |
| 1 | Confirm [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) still valid |
| 2 | Walk §5 table — mark Pass/Gap per stage |
| 3 | Run blocker model §6 on any Gap |
| 4 | Spot-check §7–§11 themes |
| 5 | `pnpm lint` / `typecheck` / `build` on **AtlasFront main** (baseline health) |
| 6 | Write findings to [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md) — **no** filled CLIENT-* in main |

**Pass:** No **Gap** blockers without documented repair path; no source/docs mismatch on contact/gated features.

**Fail:** Any critical Gap or undocumented record placement violation.

---

## 13. Phase 3 Lane Completion Review

| Lane | Status (Sprint 088) |
| ---- | ------------------- |
| A — Maintenance request workflow | **Done** (081) |
| B — Maintenance sprint template / reporting | **Done** (082) |
| C — Known limitation follow-up | **Done** (083) |
| D — Future-phase tracking | **Done** (084) |
| E — Fork upkeep / upstream strategy | **Done** (085) |
| F — Framework candidate capture | **Done** (086) |
| G — Real-client operating readiness | **Complete** (087–089) — review + engagement preflight packet |

**Phase 3 docs layer:** Complete for planning. **Operational proof** still requires **authorized real client fork** (business decision).

---

## 14. Stop Conditions — Do Not Start Real Client

Stop when:

- No authorized real client
- Fork location not chosen; filled records would land in main
- Contact outcome unresolved for launch path
- Scope too unclear for proposal
- Client-facing intake unreadable
- No-clone rule cannot be enforced
- Requested work is gated without authorization
- Pricing/legal/SLA required before start (outside AtlasFront docs)
- Source/docs mismatch on core promises
- Workflow order contradictory
- AtlasFront main `lint`/`typecheck`/`build` failing (fix product first)

---

## 15. Prompt Hygiene

Reference [`gated-work-registry.md`](gated-work-registry.md) with sprint-specific items only. No full registry paste; no Road Repave boilerplate unless reviewing gate.

Automated readiness tooling remains gated (registry §7).

---

*Real-client operating readiness dry-run plan — Sprint 087 (Lane G planning).*
