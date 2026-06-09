# Framework Candidate Capture Workflow

**Phase 3 Lane F — planning only.** How reusable AtlasFront improvement signals are captured from client work **without** silently promoting client-specific work into Core.

Related: [`framework-backlog.md`](framework-backlog.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md), [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md), [`gated-work-registry.md`](gated-work-registry.md), [`road-repave-decision-gate.md`](road-repave-decision-gate.md).

Sprint 086 — **capture and route only**; no implementation, no fake candidate records in main, no automation. Guardrails: [`gated-work-registry.md`](gated-work-registry.md) — relevant categories only.

---

## 1. Framework Candidate Purpose

A **framework candidate** is a **possible** reusable AtlasFront improvement discovered through client delivery, maintenance (`MNT-###`), fork upkeep, upstream friction, change requests, future-phase items, known limitations, QA, or repeated workflow pain.

A framework candidate is **not** automatically:

- approved Core work,
- a current sprint task,
- a client deliverable,
- a scope expansion (**CR**),
- a **MNT** fix in the fork,
- a Road Repave trigger,
- package extraction, generator/CLI, or automation,
- provider/CMS/admin/ecommerce/booking work.

**Capture is not implementation.** Backlog entry is not implementation. A planned framework sprint still requires explicit authorization.

---

## 2. Candidate Source Signals

| Signal | Notes |
| ------ | ----- |
| Repeated **MNT** pattern | Same class of post-launch request |
| Repeated **CR** pattern | Same scope-change theme |
| Repeated **future-phase** request (§33) | Same deferred capability ask |
| Repeated **known limitation** (§32) | Same gap class |
| Repeated **fork conflict** | Same file/override area — [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) |
| Repeated **upstream update** friction | Manual port pain, verification gap |
| Repeated **QA/regression** class | Checklist or guardrail gap |
| Repeated **asset/media** workflow gap | Intake, sizing, OG/favicon |
| Repeated **contact** workflow gap | Outcome 1/2/3 friction — provider still gated |
| Repeated **recipe/section** need | Variant or slot pattern |
| Repeated **component/UI** need | Shared primitive gap |
| Repeated **documentation** ambiguity | Wrong doc or missing step |
| Repeated **client-facing language** problem | Template clarity |
| Repeated **no-clone** differentiation issue | Sites drifting toward starter clone |

**Rules:**

- **One request** may be noted — does **not** prove reuse.
- **Repeated need** (especially **2+ forks** or **2+ MNTs**) strengthens candidacy.
- **High-impact single finding** → **Watchlist** — still needs review before backlog.

---

## 3. Candidate Capture Fields

Use in **client fork** maintenance report, private PM, or AtlasFront **backlog candidate note** (no private client PII in main).

```markdown
| Candidate reference | Source signal | Source records | Affected workflow/doc/module/recipe/component | Description | Client-specific context (fork only) | Reuse hypothesis | Evidence count | Impact | Risk | Category | Status | Owner/reviewer | Related MNT/CR/§32/§33 | Fork/upstream issue | Gated registry ref | Proposed review point | Decision | Close/defer date |
| ------------------- | ------------- | -------------- | --------------------------------------------- | ----------- | ----------------------------------- | ---------------- | -------------- | ------ | ---- | -------- | ------ | -------------- | ---------------------- | ------------------- | ------------------ | --------------------- | -------- | -------------- |
```

**Candidate reference examples:** MNT-003 theme · Sprint report 2025-06 §12e row 2 · Fork conflict `contact-form` · (no required `FC-###` unless later proven necessary)

No pricing, legal, SLA, or response-time columns.

---

## 4. Candidate Categories

| Category | Typical lane | Notes |
| -------- | ------------ | ----- |
| Workflow/doc improvement | Docs sprint | Templates, checklists, post-launch §§ |
| Client-facing template improvement | Docs | Proposal, handoff, report wording |
| Maintenance workflow improvement | Docs | MNT/§12e/§27a |
| Fork upkeep/upstream strategy improvement | Docs | Strategy doc §§ |
| Recipe/section pattern | Core/recipe sprint | Preserves no-clone via content-driven slots |
| Feature module improvement | Feature sprint | services, gallery, contact, faq, etc. |
| UI/component improvement | Core sprint | Shared primitives |
| Asset/media workflow improvement | Docs + optional Core | Not full DAM |
| Contact/provider workflow candidate | **Gated** — registry §4 | Provider not default in main |
| QA/regression prevention | Docs/checklist | |
| No-clone/visual differentiation support | Docs/tokens | Not Wix-style builder |
| Automation candidate | **Gated** — registry §7 | Evidence + authorization |
| Architecture/extraction candidate | **Gated** — registry §5, repave gate | |
| Gated platform candidate | CMS/admin/ecommerce/booking/portal | **Not** silent v1 |

---

## 5. Candidate Statuses

| Status | What happens next |
| ------ | ----------------- |
| **Captured** | Logged; not yet evaluated |
| **Needs more evidence** | Wait for second fork/MNT/CR signal |
| **Watchlist** | Notable one-off; review later |
| **Ready for backlog review** | Evidence + hypothesis documented |
| **Added to backlog** | Row in [`framework-backlog.md`](framework-backlog.md) Now/Next/Later |
| **Rejected / client-specific** | Stays in fork; close with reason |
| **Deferred** | Good idea; not current priority |
| **Gated decision required** | Registry §4–§5 or repave gate before planning |
| **Promoted to planned sprint** | Checklist green-lit — **still not built** until sprint runs |
| **Closed** | Resolved, duplicate, or no longer relevant |

---

## 6. Evidence / Repeated Need Model

| Evidence level | Weight |
| -------------- | ------ |
| Single-client note | Weak — usually fork-only |
| Repeated in **one** client’s MNT/CR log | Medium — may be client process |
| Repeated across **2+ client forks** | Strong — backlog candidate |
| Repeated across maintenance + QA | Strong |
| Repeated future-phase (§33) | Strong for product lane clarity |
| High-impact single finding | Watchlist — not auto-build |

```txt
One client request is evidence, not approval.
```

---

## 7. Client-Specific Vs Reusable Boundary

| Client-specific (stay in fork) | Reusable (framework candidate) |
| ------------------------------ | ------------------------------ |
| Brand copy, colors, assets | Delivery/maintenance workflow |
| One business’s contact path choice | Contact **workflow** doc/checklist (not provider impl without gate) |
| Unique section order for one client | Recipe **pattern** that helps many forks |
| One-off visual tweak | Token contract / preset **strategy** (gated stages) |
| Would make all sites look like clones | Preserves differentiation |

**Reject** when: one-client-only, brand-specific, copy-another-site pressure, Wix-style builder without authorization, CMS/store/booking without gate.

---

## 8. MNT / CR / Future-Phase / Known Limitation Integration

| Source | Capture rule |
| ------ | ------------ |
| **MNT-###** | Log candidate in §12e; source stays in fork |
| **CR-###** | Repeated scope themes → candidate; CR remains scope record |
| **§33** future-phase | Repeated deferred capability → product/gated candidate |
| **§32** limitation | Repeated limitation class → checklist/module candidate |
| QA / blocker | Pre/post-launch logs in fork — reference LB/QA ref |

**AtlasFront main:** backlog rows and this workflow — **not** filled `CLIENT-*` or private client details.

---

## 9. Client Fork Upkeep Integration

From [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) §13:

- Repeated conflict in same file area
- Repeated manual port / cherry-pick pain
- Repeated customization override risk
- Repeated post-update verification gap
- Repeated fork drift from main

Route conflict resolution notes → candidate reference; do not paste private client data into main.

---

## 10. Backlog / Governance Routing

```txt
Signal in fork (MNT/report/upstream/conflict)
  → Capture row (this workflow §3)
  → Evaluate evidence (§6)
  → Ready for backlog review
  → [`framework-backlog.md`](framework-backlog.md) (Now / Next / Later / deferred)
  → [`sprint-decision-checklist.md`](sprint-decision-checklist.md) green-light
  → [`gated-work-registry.md`](gated-work-registry.md) if gated category
  → [`road-repave-decision-gate.md`](road-repave-decision-gate.md) if repave-adjacent
  → Explicit framework sprint in AtlasFront main (implementation)
```

**Maintenance sprint report** ([`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12e) is the usual **first capture** surface after fork work.

---

## 11. Candidate Review Readiness

**Ready** when: source signal clear; reuse hypothesis stated; affected doc/module/recipe named; evidence summarized; client-private details stripped for main backlog; gated category identified if applicable; rough risk/scope understood.

**Not ready** when: vague source; only private client detail; clearly one-client customization; gated architecture without decision; encourages clone-site behavior; violates [`core-boundary.md`](core-boundary.md) / module maturity.

---

## 12. Candidate Promotion Rules

```txt
Captured
  → Needs more evidence / Watchlist
  → Ready for backlog review
  → Added to framework backlog
  → Sprint decision checklist
  → Planned sprint (explicit)
  → Implementation (framework sprint only)
```

- **Capture** ≠ build in Core  
- **Backlog** ≠ scheduled sprint  
- **Green-lit sprint** ≠ automatic next prompt  
- **Gated categories** need registry + gate review before implementation planning  

---

## 13. Rejection / Deferral Rules

**Reject / client-specific** when: one-client; brand/content-specific; reduces no-clone differentiation; outside AtlasFront product; drag-and-drop builder without authorization; belongs in client fork only.

**Defer** when: good idea, wrong priority; needs more real-client evidence; blocked by gate; depends on Road Repave; belongs in §33 future-phase for now.

---

## 14. Stop Conditions

Stop before promoting to backlog or planning when:

- Candidate would commit **private client data** to AtlasFront main
- One-client customization framed as Core
- Would make client sites **cloned** from starter
- Requires provider/CMS/admin/ecommerce/booking without authorization
- Requires package extraction / generator / CLI / runtime validation / config switching without [`road-repave-decision-gate.md`](road-repave-decision-gate.md)
- Evidence insufficient for claimed reuse
- Conflicts with [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) or current module contract
- Pricing/legal/SLA questions arise (outside these docs)

---

## 15. Prompt Hygiene

Sprint prompts: [`gated-work-registry.md`](gated-work-registry.md) + sprint-specific items only — not full registry, not full Road Repave boilerplate.

Automated candidate trackers remain **gated** (registry §7) until authorized.

---

*Framework candidate capture workflow — Sprint 086 (Lane F).*
