# Repeatability Readiness Gate

Checklist gate for using AtlasFront as the basis for a **client site** or **repeatable delivery workflow**.

Related: [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`road-repave-audit-plan.md`](road-repave-audit-plan.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`phase-1-exit-review.md`](phase-1-exit-review.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`client-site-setup.md`](client-site-setup.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md), [`customization-map.md`](customization-map.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`starter-freeze-policy.md`](starter-freeze-policy.md).

Sprint 046 — real-client kickoff packet + workflow index — [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md). Sprint 024 — gate validated via controlled fork dry run — [`dry-runs/controlled-client-fork-validation.md`](dry-runs/controlled-client-fork-validation.md).

---

## Purpose

This document defines what must be true **before** AtlasFront is used to produce a client-specific site or repeatable delivery workflow.

It is a **Phase 2 gate**—not a feature spec, not a launch guarantee, and not a substitute for client-specific planning (content, legal, assets, deployment target).

---

## What Repeatability Means

**Repeatability (current AtlasFront):**

> A developer can take AtlasFront, customize content/config/assets, preserve framework boundaries, and produce a client-specific site **without rewriting the foundation**.

This includes:

- Manual fork or clone of the repo
- Replacing demo content in `src/content/` and config in `src/config/`
- Adding client assets in documented `public/` locations
- Following setup, QA, and deployment checklists
- Keeping reusable changes in Core/modules separate from client-only edits

**Repeatability does not currently mean:**

| Not included | Why |
| ------------ | --- |
| Published npm package | No extraction yet |
| Generator / CLI | Not built |
| CMS | Not implemented |
| One-click deploy | Manual runbook only |
| AI automation | Phase 4 |
| Provider integrations | Contact delivery deferred |
| Fully automated client onboarding | Docs + manual process only |

---

## Readiness Checklist

### Foundation

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Build passes | `pnpm build` succeeds | **Ready** | Sprint 023 verification | 20 routes incl. sitemap/robots |
| Lint passes | `pnpm lint` succeeds | **Ready** | Sprint 023 verification | — |
| Typecheck passes | `pnpm typecheck` succeeds | **Ready** | Sprint 023 verification | Strict TS |
| Starter routes render | Core marketing + legal routes exist | **Ready** | README routes, QA checklist | Optional smoke on fork |
| Semantic tokens exist | Design tokens in `src/styles/` | **Ready** | [`design-system.md`](design-system.md) | Manual theme override |
| Core primitives documented | UI, layout, helpers reference | **Ready** | [`core-api.md`](core-api.md) | — |

### Boundaries

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Core vs starter boundary documented | Clear edit locations | **Ready** | [`core-boundary.md`](core-boundary.md), [`framework-vs-starter.md`](framework-vs-starter.md) | — |
| Feature module contract documented | Shape, maturity, adapters | **Ready** | [`feature-module-contract.md`](feature-module-contract.md) | — |
| Public usage matrix exists | Safe reuse vs starter-only | **Ready** | [`public-usage-matrix.md`](public-usage-matrix.md) | Sprint 019 |
| Feature content boundary audit completed | All modules classified | **Ready** | [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md) | All **Clean** (Sprint 022) |
| Contact provider boundary documented | Contract without delivery | **Ready** | [`contact-provider-contract.md`](contact-provider-contract.md) | 501 stub honest |
| Starter freeze policy exists | Demo polish gated | **Ready** | [`starter-freeze-policy.md`](starter-freeze-policy.md) | — |

### Customization

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Client site setup docs exist | Step-by-step manual path | **Ready** | [`client-site-setup.md`](client-site-setup.md) | No CLI |
| Real client kickoff packet exists | Pre-fork intake + stop conditions | **Ready** | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) | Sprint 046 |
| Client delivery workflow index exists | Ordered client-delivery doc map | **Ready** | [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) | Sprint 046 |
| First real client readiness gate exists | Pre-fork gate for real projects | **Ready** | [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) | Sprint 047 — Ready With Known Limitations |
| Road Repave Audit decision gate | Formal go/no-go; audit not run | **Ready (gated)** | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) | Sprint 055 — **keep gated** |
| Documentation start-here + map | Doc navigation for contributors/developers | **Ready** | [`start-here.md`](start-here.md), [`documentation-map.md`](documentation-map.md) | Sprint 056 |
| Documentation pruning pass | Source-of-truth map; stale workflow language corrected | **Ready** | [`documentation-pruning-report.md`](documentation-pruning-report.md) | Sprint 058 |
| Manual workflow polish | Stop/continue cues; client stage order | **Ready** | [`manual-workflow-polish-report.md`](manual-workflow-polish-report.md) | Sprint 059 |
| Core API / public usage matrix sync | Core API + matrix aligned to HEAD source | **Ready** | [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md) | Sprint 060 |
| Feature module maturity sync | Six modules; levels 2–3 confirmed at HEAD | **Ready** | [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md) | Sprint 062 |
| Contact launch boundary polish | Outcomes 1/2/3 aligned; 501 stub documented | **Ready** | [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md) | Sprint 063 |
| Gallery optional image / asset workflow | Optional `image`; readiness states; client workflow | **Ready** | [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md) | Sprint 064 |
| Asset / visual launch QA alignment | Draft / preview / launch states; hub path | **Ready** | [`asset-visual-launch-qa-alignment-report.md`](asset-visual-launch-qa-alignment-report.md), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) | Sprint 065 |
| Real client intake packet readiness | Start gate; contact/visual/gallery/recipe in kickoff | **Ready** | [`real-client-intake-packet-readiness-polish-report.md`](real-client-intake-packet-readiness-polish-report.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) | Sprint 066 |
| Client fork dry-run checklist | Post-intake verify, customization order, route smoke, sign-off | **Ready** | [`client-fork-dry-run-checklist-polish-report.md`](client-fork-dry-run-checklist-polish-report.md), [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) | Sprint 067 |
| Client implementation handoff template | Post dry-run → planned client sprints, no-clone, report-back | **Ready** | [`client-implementation-handoff-template-polish-report.md`](client-implementation-handoff-template-polish-report.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) | Sprint 068 |
| Client style direction intake | Plain-language style → recipe/visual/no-clone translation | **Ready** | [`client-style-direction-intake-polish-report.md`](client-style-direction-intake-polish-report.md), [`client-style-direction-intake.md`](client-style-direction-intake.md) | Sprint 069 |
| Client proposal / scope summary | Client-facing v1 scope before fork | **Ready** | [`client-proposal-scope-summary-polish-report.md`](client-proposal-scope-summary-polish-report.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) | Sprint 070 |
| Client approval / sign-off workflow | Status, limitations, change requests before fork | **Ready** | [`client-approval-signoff-workflow-polish-report.md`](client-approval-signoff-workflow-polish-report.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) | Sprint 071 |
| Client change request workflow | Post-approval log, classify, route during implementation | **Ready** | [`client-change-request-workflow-polish-report.md`](client-change-request-workflow-polish-report.md), [`client-change-request-workflow.md`](client-change-request-workflow.md) | Sprint 072 |
| Client implementation sprint report template | Per-sprint report in client fork | **Ready** | [`client-implementation-sprint-report-template-polish-report.md`](client-implementation-sprint-report-template-polish-report.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) | Sprint 073 |
| Client preview feedback workflow | Post-preview feedback in client fork | **Ready** | [`client-preview-feedback-workflow-polish-report.md`](client-preview-feedback-workflow-polish-report.md), [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) | Sprint 074 |
| Client QA / launch blocker triage workflow | QA findings + launch blockers in client fork | **Ready** | [`client-qa-launch-blocker-triage-workflow-polish-report.md`](client-qa-launch-blocker-triage-workflow-polish-report.md), [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) | Sprint 075 |
| Client launch sign-off / go-live decision workflow | `CLIENT-LAUNCH-SIGNOFF.md`, `CLIENT-GO-LIVE-DECISION.md` in fork | **Ready** | [`client-launch-signoff-go-live-decision-polish-report.md`](client-launch-signoff-go-live-decision-polish-report.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) | Sprint 076 |
| Post-launch handoff / maintenance intake | `CLIENT-POST-LAUNCH-HANDOFF.md`, `CLIENT-MAINTENANCE-REQUESTS.md` in fork | **Ready** | [`post-launch-client-handoff-maintenance-intake-polish-report.md`](post-launch-client-handoff-maintenance-intake-polish-report.md), [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) | Sprint 077 |
| End-to-end workflow navigation audit | Entry → intake → ... → maintenance navigable and non-contradictory | **Ready** | [`client-workflow-end-to-end-navigation-audit-report.md`](client-workflow-end-to-end-navigation-audit-report.md) | Sprint 078 |
| Phase 2 repeatability closure review | Phase 2 docs/workflow layer complete enough to close | **Ready (Phase 2 closed)** | [`phase-2-repeatability-closure-review.md`](phase-2-repeatability-closure-review.md) | Sprint 079 |
| Phase 3 maintenance systems planning | Post-launch operating model + gated-work registry | **Ready (Phase 3 planning)** | [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md), [`gated-work-registry.md`](gated-work-registry.md) | Sprint 080 |
| Maintenance request workflow refinement | MNT intake, classify, route, CR boundary | **Ready** | [`maintenance-request-workflow-refinement-report.md`](maintenance-request-workflow-refinement-report.md), post-launch doc §14–§31 | Sprint 081 |
| Maintenance sprint template / reporting polish | Plan §27a–§27b; report §12e | **Ready** | [`maintenance-sprint-template-reporting-polish-report.md`](maintenance-sprint-template-reporting-polish-report.md) | Sprint 082 |
| Known limitation follow-up tracking | §32 lifecycle; reference-first | **Ready** | [`known-limitation-follow-up-tracking-polish-report.md`](known-limitation-follow-up-tracking-polish-report.md) | Sprint 083 |
| Future-phase request tracking | §33 lifecycle; reference-first | **Ready** | [`future-phase-request-tracking-polish-report.md`](future-phase-request-tracking-polish-report.md) | Sprint 084 |
| Client fork upkeep / upstream strategy | Strategy doc + §34 | **Ready** | [`client-fork-upkeep-upstream-update-strategy-polish-report.md`](client-fork-upkeep-upstream-update-strategy-polish-report.md) | Sprint 085 |
| Framework candidate capture | Capture workflow + §35 | **Ready** | [`framework-candidate-capture-polish-report.md`](framework-candidate-capture-polish-report.md) | Sprint 086 |
| Real-client operating readiness | Plan + review | **Ready with minor follow-up** (docs layer) | [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md) | Sprint 088 |
| Real-client engagement preflight packet | Before intake | **Ready** | [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) | Sprint 089 |
| Real-client intake stack (kickoff + companion) | After preflight | **Ready** | [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md) | Sprint 090 |
| Real-client proposal/scope packet | After intake | **Ready** | [`real-client-proposal-scope-packet-final-review-report.md`](real-client-proposal-scope-packet-final-review-report.md) | Sprint 091 |
| Real-client approval/sign-off workflow | After proposal | **Ready** | [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md) | Sprint 092 |
| Real-client fork start gate | After approval | **Ready** | [`real-client-fork-start-gate-final-review-report.md`](real-client-fork-start-gate-final-review-report.md) | Sprint 093 |
| Road Repave Audit plan exists | Post-fork foundation hardening placement | **Ready (plan only)** | [`road-repave-audit-plan.md`](road-repave-audit-plan.md) | Audit not executed |
| Customization map exists | File → need mapping | **Ready** | [`customization-map.md`](customization-map.md) | — |
| Assets/media docs exist | Gallery, favicon, OG | **Ready** | [`assets-and-media.md`](assets-and-media.md) | — |
| Deployment runbook exists | Env, hosting, post-deploy | **Ready** | [`deployment-runbook.md`](deployment-runbook.md) | — |
| QA checklist exists | Pre-handoff verification | **Ready** | [`qa-checklist.md`](qa-checklist.md) | — |
| First deploy checklist exists | Production tick-list | **Ready** | [`first-deploy-checklist.md`](first-deploy-checklist.md) | — |

### Known Gaps

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Contact delivery not configured | 501 stub only | **Ready with limitation** | Contact API, provider contract | Accept or plan provider sprint |
| Legal copy placeholder | Not counsel-approved | **Needs client input** | privacy/terms content modules | Client/legal owns replacement |
| Assets need client replacement | No default favicon/OG pack | **Needs client input** | [`assets-and-media.md`](assets-and-media.md) | Supply before launch |
| Gallery media pipeline limited | No lightbox/filter/upload | **Ready with limitation** | Gallery Level 2 | `<Image>` when `image` set |
| Provider decisions deferred | No Resend/SendGrid/SMTP wired | **Deferred by design** | [`contact-provider-contract.md`](contact-provider-contract.md) | Green-light separately |

### Governance

| Gate | Requirement | Status | Evidence | Notes |
| ---- | ----------- | ------ | -------- | ----- |
| Sprint decision checklist exists | Pre-sprint gate | **Ready** | [`sprint-decision-checklist.md`](sprint-decision-checklist.md) | — |
| Implementation rules exist | Code/integration rules | **Ready** | [`implementation-rules.md`](implementation-rules.md) | — |
| Module governance exists | Work classification | **Ready** | [`module-governance.md`](module-governance.md) | — |
| Backlog exists | Now/Next/Later tracking | **Ready** | [`framework-backlog.md`](framework-backlog.md) | — |
| Roadmap exists | Phase tracking | **Ready** | [`framework-roadmap.md`](framework-roadmap.md) | — |

---

## Minimum Requirements Before Client Fork

All of the following must be true **before starting a real client fork**:

| # | Requirement |
| - | ----------- |
| 1 | **Clean working tree** on AtlasFront `main` (or tagged baseline) before copy |
| 2 | **Latest `main` pulled** (or explicit baseline commit recorded) |
| 3 | **`pnpm lint` / `pnpm typecheck` / `pnpm build` passing** on baseline |
| 4 | **Client content/assets available** or explicitly stubbed with fork owner agreement |
| 5 | **Contact delivery expectation clarified** — accept 501 stub or schedule provider sprint before launch |
| 6 | **Legal copy responsibility clarified** — client/legal replaces placeholders |
| 7 | **Branding/assets responsibility clarified** — favicon, OG, gallery images |
| 8 | **Deployment target clarified** — host, env vars, domain |
| 9 | **Route/content needs clarified** — which modules/pages the client uses |
| 10 | **No framework boundary changes hidden inside client customization** — reusable edits go back to AtlasFront via separate sprint |

---

## Client Fork Rules

During a client fork, follow these rules:

1. **Client-specific copy** stays in `src/content/` (pages and feature record files).
2. **Client-specific config** stays in `src/config/` (site, nav, footer, SEO, features).
3. **Assets** go in documented `public/` locations per [`assets-and-media.md`](assets-and-media.md).
4. **Reusable feature changes** (new props, shared components, Core fixes) must be **separated** from client-only customization—port back to AtlasFront in a framework sprint if they benefit reuse.
5. **No provider SDK** unless a contact provider sprint is explicitly green-lit.
6. **No package extraction** during a client fork.
7. **No broad framework refactor** during a client fork unless separately approved via sprint decision checklist.
8. **No starter polish** disguised as client work—follow [`starter-freeze-policy.md`](starter-freeze-policy.md).

Validated manual path: [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md) (Sprint 010) and [`dry-runs/controlled-client-fork-validation.md`](dry-runs/controlled-client-fork-validation.md) (Sprint 024).

---

## Decision Outcomes

| Outcome | Meaning | When to use |
| ------- | ------- | ----------- |
| **Green** | Ready for controlled client fork validation | All Foundation + Boundaries + Customization gates Ready; Known Gaps accepted or planned |
| **Yellow** | Ready only if documented limitations are accepted | Strong foundation; client must accept 501 contact, placeholder legal, manual assets |
| **Red** | Not ready; specific blockers must be fixed first | Build fails, missing docs, urgent boundary issue, or undeclared framework defect |

### Current outcome (Sprint 024)

**Green**

| Factor | Assessment |
| ------ | ------------ |
| Foundation | All gates **Ready** |
| Boundaries | All gates **Ready** |
| Customization docs | All gates **Ready** |
| Known gaps | Contact, legal, assets require **client decisions** before **launch**—not before fork validation |
| Governance | All gates **Ready** |
| Fork validation proof | **Done** — [`dry-runs/controlled-client-fork-validation.md`](dry-runs/controlled-client-fork-validation.md) |

Sprint 023 was **Yellow — Green-leaning** (strong foundation, fork unproven). Sprint 024 executed controlled validation with config/content-only customization and passing build. AtlasFront is **ready for real client forks** when launch-time limitations are accepted or scheduled (legal, contact provider, assets).

---

## Recommended Next Action

**Current sprint selection:** [`start-here.md`](start-here.md), [`core-backlog-review.md`](core-backlog-review.md), [`documentation-pruning-report.md`](documentation-pruning-report.md).

When repeatability is **Green**, follow the **canonical ordered path** in [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) (intake through post-launch maintenance). Entry routing: [`start-here.md`](start-here.md).

**Phase 2 status (Sprint 079):** closed at the documentation/workflow layer — see [`phase-2-repeatability-closure-review.md`](phase-2-repeatability-closure-review.md). Operational proof (full launch, second client) remains for Phase 3 / real-client work.

Controlled validation is complete ([`dry-runs/controlled-client-fork-validation.md`](dry-runs/controlled-client-fork-validation.md)). Launch still requires client decisions on:

- Accept or schedule contact provider work if email delivery is required
- Replace legal placeholders with counsel-approved copy
- Supply favicon, OG, and gallery assets per [`assets-and-media.md`](assets-and-media.md)

Do **not** polish the starter in upstream AtlasFront or implement deferred systems unless explicitly green-lit. Phase 2 execution priorities: [`phase-2-product-priorities.md`](phase-2-product-priorities.md).

---

## Review Triggers

Revisit this gate:

| When | Why |
| ---- | --- |
| **Before every client fork** | Confirm baseline and acceptance of limitations |
| **After every client fork** | Capture learnings; update backlog |
| **When contact delivery is implemented** | Update Known Gaps and minimum requirements |
| **Before package extraction** | Re-verify Core API stability |
| **Before generator / CLI work** | Confirm manual path pain threshold |
| **After major Core API changes** | Re-run public usage matrix review |

---

*Repeatability readiness gate version: Sprint 026.*
