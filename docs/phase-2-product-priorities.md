# Phase 2 Product Priorities

Defines AtlasFront’s next product-building priorities after Phase 1 foundation work and repeatability validation.

**Doc entry points:** [`start-here.md`](start-here.md) · [`documentation-map.md`](documentation-map.md)

Related: [`project-direction.md`](project-direction.md), [`framework-roadmap.md`](framework-roadmap.md), [`framework-backlog.md`](framework-backlog.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md).

Sprint 026 — product direction reset after informal repeatability validation.

---

## Purpose

This document defines **what AtlasFront should build next** in Phase 2.

It makes clear:

- **AtlasFront is the product** — reusable framework/library and delivery foundation.
- **The starter/reference site is not the product** — it proves composition; it is not the main investment target.
- **Phase 2 is about making AtlasFront repeatable and useful for real client delivery** — workflow, boundaries, and honest limitations.
- **This document does not implement features** — it prioritizes and gates work.
- **This document does not authorize deferred systems automatically** — contact delivery, CMS, packages, and CLI remain gated separately.

---

## Current State

Clean baseline at commit `0290e0b` (and forward from this doc):

| Area | Status |
| ---- | ------ |
| **Phase 1 foundation** | Mostly complete — Core, modules, content architecture, metadata, deploy docs, governance |
| **Repeatability gate** | **Green** — see [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md); Harbor & Pine controlled validation (Sprint 024) |
| **Starter/reference site** | **Frozen** — except framework-relevant fixes per [`starter-freeze-policy.md`](starter-freeze-policy.md) |
| **Contact delivery** | Documented **501 stub** only — [`contact-provider-contract.md`](contact-provider-contract.md) |
| **Package extraction** | **Deferred** — [`package-extraction-notes.md`](package-extraction-notes.md) |
| **Generator / CLI** | **Deferred** — manual fork path documented |
| **CMS / admin / auth / ecommerce / booking** | **Future-only** — not Phase 2 scope |

Informal repeatability has been proven: a developer can fork AtlasFront, customize `src/content/` and `src/config/`, add assets under `public/`, preserve framework boundaries, and produce a client-style site that builds and passes QA—without Core or route-structure changes.

---

## What Phase 2 Means

**Phase 2 = Make AtlasFront repeatable.**

### Repeatability **does** mean (today)

- A developer can **clone or fork** AtlasFront into a separate client repo
- **Customize content** in `src/content/`
- **Customize config** in `src/config/`
- **Add client assets** in documented `public/` locations
- **Preserve framework boundaries** — client work stays in content/config/assets unless a reusable fix belongs in Core
- **Build and review** a client-style site locally (`pnpm lint`, `typecheck`, `build`, route smoke)
- **Avoid hidden framework changes** inside client-only work

Supported by: [`client-site-setup.md`](client-site-setup.md), [`customization-map.md`](customization-map.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`qa-checklist.md`](qa-checklist.md).

### Repeatability **does not yet** mean

| Not included | Why |
| ------------ | --- |
| Published **npm package** | No extraction yet |
| **CLI / generator** | Manual path sufficient; pain threshold not met |
| **CMS** | Getter contracts exist; adapters deferred |
| **Admin UI** | Out of scope |
| **One-click deploy** | Manual runbook only |
| **Automated client onboarding** | Docs + manual process |
| **Contact provider delivery by default** | 501 stub until launch need + provider sprint |

Phase 2 is **not complete** when this doc ships—it defines the **priority lanes** for continuing Phase 2 work.

---

## Priority Lanes

### Lane 1 — Client Delivery Workflow

**Purpose:** Make it easier to use AtlasFront for real client projects without adding platform complexity.

**Done (Sprint 046):**

- [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) — ordered map (Stages 0–8)
- [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) — pre-fork intake, stop conditions, handoff

**Also in place:** fork procedure, local preview, launch readiness, intake packet, recipe adoption dry run.


**Next (not automatic):** Pick via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) and [`framework-backlog.md`](framework-backlog.md). See [`core-backlog-review.md`](core-backlog-review.md) and [`documentation-pruning-report.md`](documentation-pruning-report.md) for source-of-truth map.

**Road Repave:** Plan exists; **execution gated** — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) (Sprint 055: keep gated). Do **not** run repave or Stage D automation by default.

---

### Lane 2 — Contact Delivery Decision Path

**Purpose:** Prepare for real contact delivery without rushing provider lock-in.

**Done (Sprint 045):**

- [`contact-provider-contract.md`](contact-provider-contract.md) — provider-neutral boundary (Sprint 020)
- [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) — how to choose a provider
- [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) — when stub / alternate path / implementation is required

**Next (not automatic):** **Contact provider implementation** in a client fork after launch gate outcome 3 and provider selection.

**Do not:** Implement provider SDKs or delivery in AtlasFront main until a real client launch requires it.

---

### Lane 3 — Asset / Brand Starter Pack

**Purpose:** Improve client readiness around favicon, OG image, logo, and gallery placeholders.

**Completed Sprint 037:**

- [`asset-starter-pack.md`](asset-starter-pack.md) — client fork asset intake, local vs launch requirements, recipe notes
- [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) — favicon and OG/social preview checklist
- Extended [`assets-and-media.md`](assets-and-media.md) — general conventions (not replaced)

**Future candidates (not automatic):**

- Image upload / media pipeline
- Gallery lightbox / filters
- Automated OG generation
- Media CMS

**Do not:** Add copyrighted or heavy generic media to AtlasFront main.

---

### Lane 4 — Starter Quality Without Starter Polish

**Purpose:** Fix only starter issues that improve AtlasFront reuse—not demo aesthetics.

**Possible work:**

- Remove remaining **route-copy leakage** if found ([`feature-content-boundary-audit.md`](feature-content-boundary-audit.md))
- Improve content/config boundary clarity
- Clarify **starter-specific sections** (e.g. `PlannedModulesSection` on reference homepage)
- Document homepage variant candidates and composition roadmap — **done Sprint 028**
- Implement first client homepage recipe (`serviceBusiness`) — **done Sprint 029**
- Implement second client homepage recipe (`studioPortfolio`) — **done Sprint 035**
- Implement third client homepage recipe (`localBusiness`) — **done Sprint 036**
- Implement fourth client homepage recipe (`productBrand`) — **done Sprint 038**
- Implement fifth client homepage recipe (`landingPage`) — **done Sprint 039**
- Implement sixth client homepage recipe (`personalBrand`) — **done Sprint 040** — completes current homepage recipe family
- **Homepage recipe adoption guide** — **done Sprint 041** — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md)
- **Recipe content contract audit** — **done Sprint 042** — [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)
- **Recipe/content validation strategy** — **done Sprint 042** — [`recipe-validation-strategy.md`](recipe-validation-strategy.md)
- Document modular recipe / feature-slot / visual-preset direction — **done Sprint 029** — [`recipe-variant-strategy.md`](recipe-variant-strategy.md)
- Keep starter copy honest about 501 contact and placeholder legal

**Do not:** Redesign the starter for visual polish.

---

### Lane 6 — Modular Recipe / Aesthetic Direction (Future)

**Purpose:** Document and eventually support recipe choice, optional feature slots, and visual presets without building a full template engine too early.

**Possible work (future — not automatic):**

- Maintain [`visual-preset-strategy.md`](visual-preset-strategy.md) — **done Sprint 032** (Stage C0)
- Manual visual preset adoption — **done Sprint 033** — [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`theme-token-audit.md`](theme-token-audit.md) (Stage C1)
- Visual QA + token change safety gate — **done Sprint 034** — [`visual-qa-checklist.md`](visual-qa-checklist.md), [`token-change-safety-gate.md`](token-change-safety-gate.md)
- **localBusiness homepage recipe** — **done Sprint 036** — [`client-homepage-recipes.md`](client-homepage-recipes.md)
- **productBrand homepage recipe** — **done Sprint 038** — [`client-homepage-recipes.md`](client-homepage-recipes.md)
- **landingPage homepage recipe** — **done Sprint 039** — [`client-homepage-recipes.md`](client-homepage-recipes.md)
- **personalBrand homepage recipe** — **done Sprint 040** — [`client-homepage-recipes.md`](client-homepage-recipes.md)
- **Homepage recipe adoption guide** — **done Sprint 041** — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) — manual selection + adoption; config-selected switching remains future-only
- **Recipe content contract audit** — **done Sprint 042** — [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)
- **Recipe/content validation strategy** — **done Sprint 042** — [`recipe-validation-strategy.md`](recipe-validation-strategy.md) — manual TypeScript/preview/local QA; runtime helpers future-only
- Named visual token preset files (Stage C2 — future)
- Config-selected recipe + preset (Stage D — future)

**Do not:** Runtime visual switcher, theme marketplace, drag-and-drop builder, or CMS visual editor.

**Completed:** Sprint 042 — recipe content contract audit + validation strategy. Sprint 041 — homepage recipe adoption guide. Sprint 040 — `personalBrand` recipe completes six-recipe homepage family. Sprint 039 — `landingPage` recipe. Sprint 038 — `productBrand` recipe. Sprint 036 — `localBusiness` recipe. Sprint 035 — `studioPortfolio` recipe. Sprint 032 — visual preset strategy (C0). Sprint 031 — content-driven slots (B partial). Sprint 029 — variant strategy doc.

---

### Lane 5 — Future Extraction Readiness

**Purpose:** Keep package extraction possible later without doing it now.

**Possible work:**

- Maintain [`core-api-stability-review.md`](core-api-stability-review.md) and [`public-usage-matrix.md`](public-usage-matrix.md)
- Avoid accidental provider lock-in in Core
- Avoid broad barrels and unclear module ownership ([`module-governance.md`](module-governance.md))

**Do not:** Extract packages or create `@atlasfront/*` yet.

---

## Recommended Near-Term Sprint Candidates

Select via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) — **not automatic**.

| Candidate | Lane | Why it matters | Scope | Risk | Recommendation |
| --------- | ---- | -------------- | ----- | ---- | -------------- |
| **Client fork procedure hardening + local preview checklist** | 1 | Next real client needs a repeatable, documented fork path | Docs | Low | **Done (Sprint 027)** — [`client-fork-procedure.md`](client-fork-procedure.md), [`local-preview-checklist.md`](local-preview-checklist.md) |
| **Homepage template strategy + layout composition roadmap** | 4 | Prevent every client site inheriting reference homepage rhythm | Docs | Low | **Done (Sprint 028)** |
| **Client starter homepage recipe (`serviceBusiness`)** | 4 | Differentiate client homepages without template engine | Recipe component + content | Medium | **Done (Sprint 029)** |
| **Recipe variant strategy (feature slots + visual presets)** | 6 | Document modular direction without premature abstraction | Docs | Low | **Done (Sprint 029)** |
| **serviceBusiness recipe preview route** | 4 | Local visual inspection without replacing `/` | Route + docs | Low | **Done (Sprint 030)** |
| **serviceBusiness optional feature slots** | 6 | Content-driven section omission | Recipe types + component | Low | **Done (Sprint 031)** |
| **Visual preset strategy + token contract** | 6 | Aesthetic direction without switcher | Docs + concept metadata | Low | **Done (Sprint 032)** |
| **Manual visual preset adoption + theme token audit** | 6 | Stage C1 client fork visual workflow | Docs | Low | **Done (Sprint 033)** |
| **Visual QA checklist + token change safety gate** | 6 | Stage C1 contrast/readability safety before C2 | Docs | Low | **Done (Sprint 034)** |
| **Studio portfolio homepage recipe** | 4 | Gallery-forward / portfolio-led creative businesses | Recipe component + content + preview route | Medium | **Done (Sprint 035)** |
| **Local business homepage recipe** | 4 | Location/contact-forward local shops | Recipe component + content + preview route | Medium | **Done (Sprint 036)** |
| **Product brand homepage recipe** | 4 | Product/catalog-forward — not ecommerce | Recipe component + content + preview route | Medium | **Done (Sprint 038)** |
| **Landing page homepage recipe** | 4 | Single-offer conversion | Recipe component + content + preview route | Medium | **Done (Sprint 039)** |
| **Personal brand homepage recipe** | 4 | Individual/personality-led — not blog/newsletter/booking | Recipe component + content + preview route | Medium | **Done (Sprint 040)** |
| **Homepage recipe adoption guide** | 4 / 6 | Help forks choose and adopt among six homepage recipes | Docs | Low | **Done (Sprint 041)** |
| **Recipe content contract audit** | 4 / 6 | Per-recipe content shape reference for forks | Docs | Low | **Done (Sprint 042)** |
| **Recipe/content validation strategy** | 4 / 6 | Manual validation gates — TypeScript, preview, local QA | Docs | Low | **Done (Sprint 042)** |
| **Recipe preview index** | 4 / 6 | Browse/compare all six recipe previews from one route | Route + content | Low | **Done (Sprint 043)** |
| **Recipe adoption dry run** | 4 / 6 | Validate manual adoption workflow in scratch copy | Docs | Low | **Done (Sprint 044)** — [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md) |
| **Asset starter pack / favicon / OG guidance** | 3 | Launch blockers often missing assets | Docs | Low | **Done (Sprint 037)** |
| Contact provider selection criteria | 2 | How to choose provider when launch needs email | Docs | Low | **Done (Sprint 045)** — [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) |
| Contact delivery launch decision gate | 2 | When stub vs alternate path vs implementation | Docs | Low | **Done (Sprint 045)** — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| Real client kickoff packet | 1 / 6 | Pre-fork intake and stop conditions | Docs | Low | **Done (Sprint 046)** — [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) |
| Client delivery workflow index | 1 / 6 | Ordered map through Phase 2 client docs | Docs | Low | **Done (Sprint 046)** — [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) |
| First real client readiness gate | 1 / 6 | Gate before first real fork | Docs | Low | **Done (Sprint 047)** — [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) — **Ready With Known Limitations** |
| Road Repave Audit plan | 1 / 6 | Placement after first real fork | Docs | Low | **Done (Sprint 047)** — [`road-repave-audit-plan.md`](road-repave-audit-plan.md) — execution deferred |
| Starter freeze enforcement check | 4 | Prevent demo drift | Audit doc pass | Low | Ongoing |
| Public usage matrix maintenance pass | 5 | Keep reuse rules accurate after any Core touch | Docs audit | Low | After Core changes |

---

## Recommended Next Sprint

**Hardening chain closed (Sprint 107).** No mandatory product sprint until user selection. Candidates: real client intake, contact provider (gated), optional recipe preview wiring. Real-client go/no-go **deferred**. Workflow-doc polish **stopped** (097).

| Candidate | Lane | Notes |
| --------- | ---- | ----- |
| **Client implementation handoff template polish** | 1 | **Done (Sprint 068)** — [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) |
| **Client style direction intake polish** | 1 | **Done (Sprint 069)** — [`client-style-direction-intake.md`](client-style-direction-intake.md) |
| **Client proposal scope summary polish** | 1 | **Done (Sprint 070)** — [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) |
| **Client approval and sign-off workflow polish** | 1 | **Done (Sprint 071)** — [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) |
| **Client change request workflow polish** | 1 | **Done (Sprint 072)** — [`client-change-request-workflow.md`](client-change-request-workflow.md) |
| **Client implementation sprint report template polish** | 1 | **Done (Sprint 073)** — [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) |
| **Client preview feedback workflow polish** | 1 | **Done (Sprint 074)** — [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) |
| **Client QA and launch blocker triage workflow polish** | 1 | **Done (Sprint 075)** — [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) |
| **Client launch sign-off and go-live decision polish** | 1 | **Done (Sprint 076)** — [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) |
| **Post-launch client handoff and maintenance intake polish** | 1 | **Done (Sprint 077)** — [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) |
| **Client workflow end-to-end navigation audit** | 1 | **Done (Sprint 078)** — [`client-workflow-end-to-end-navigation-audit-report.md`](client-workflow-end-to-end-navigation-audit-report.md) |
| **Phase 2 repeatability closure review** | 1 | **Done (Sprint 079)** — Phase 2 closed; [`phase-2-repeatability-closure-review.md`](phase-2-repeatability-closure-review.md) |
| **Phase 3 maintenance systems planning** | 1 | **Done (Sprint 080)** — [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md) |
| **Maintenance request workflow refinement** | 1 | **Done (Sprint 081)** — [`maintenance-request-workflow-refinement-report.md`](maintenance-request-workflow-refinement-report.md) |
| **Maintenance sprint template and reporting polish** | 1 | **Done (Sprint 082)** — [`maintenance-sprint-template-reporting-polish-report.md`](maintenance-sprint-template-reporting-polish-report.md) |
| **Known limitation follow-up tracking polish** | 1 | **Done (Sprint 083)** — post-launch §32 |
| **Future-phase request tracking polish** | 1 | **Done (Sprint 084)** — post-launch §33 |
| **Client fork upkeep / upstream update strategy polish** | 1 | **Done (Sprint 085)** — strategy doc + §34 |
| **Framework candidate capture polish** | 1 | **Done (Sprint 086)** — capture workflow doc |
| **Real-client operating readiness dry-run planning** | 1 | **Done (Sprint 087)** — dry-run plan doc |
| **Real-client operating readiness review** | 1 | **Done (Sprint 088)** — Ready with minor follow-up |
| **Real-client engagement preflight packet polish** | 1 | **Done (Sprint 089)** — [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) |
| **Real-client engagement intake packet final review** | 1 | **Done (Sprint 090)** — [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md) |
| **Real-client proposal scope packet final review** | 1 | **Done (Sprint 091)** — [`real-client-proposal-scope-packet-final-review-report.md`](real-client-proposal-scope-packet-final-review-report.md) |
| **Real-client approval sign-off packet final review** | 1 | **Done (Sprint 092)** — [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md) |
| **Real-client fork start gate final review** | 1 | **Done (Sprint 093)** — [`real-client-fork-start-gate-final-review-report.md`](real-client-fork-start-gate-final-review-report.md) |
| **Real-client fork dry-run checklist final review** | 1 | **Done (Sprint 094)** — [`real-client-fork-dry-run-checklist-final-review-report.md`](real-client-fork-dry-run-checklist-final-review-report.md) |
| **Real-client implementation handoff final review** | 1 | **Done (Sprint 095)** — [`real-client-implementation-handoff-final-review-report.md`](real-client-implementation-handoff-final-review-report.md) |
| **Docs/workflow operating system final polish** | 1 | **Done (Sprint 096)** — [`docs-workflow-operating-system-final-polish-report.md`](docs-workflow-operating-system-final-polish-report.md) |
| **Docs/workflow operating system closure review** | 1 | **Done (Sprint 097)** — [`docs-workflow-operating-system-closure-review.md`](docs-workflow-operating-system-closure-review.md) |
| **Real-client readiness / next milestone decision** | 1 | **Done (Sprint 098)** — [`real-client-readiness-next-milestone-decision.md`](real-client-readiness-next-milestone-decision.md) |
| **Authorized real-client start readiness packet** | 1 | **Done (Sprint 099)** — [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md) |
| **Authorized real-client go / no-go review** | 1 | **Deferred** — when a real client is authorized |
| **Audit hygiene fixes + product/code roadmap decision** | 1 | **Done (Sprint 100)** — [`product-code-roadmap-decision.md`](product-code-roadmap-decision.md) |
| **Module and recipe hardening roadmap** | 4 | **Done (Sprint 101)** — [`module-recipe-hardening-roadmap.md`](module-recipe-hardening-roadmap.md) |
| **Gallery module hardening implementation** | 4 | **Done (Sprint 102)** — [`gallery-module-hardening-implementation-report.md`](gallery-module-hardening-implementation-report.md) |
| **Homepage recipe variation hardening** | 4 | **Done (Sprint 103)** — [`homepage-recipe-variation-hardening-report.md`](homepage-recipe-variation-hardening-report.md) |
| **Team and services module UI hardening** | 4 | **Done (Sprint 104)** — [`team-services-module-hardening-implementation-report.md`](team-services-module-hardening-implementation-report.md) |
| **Contact module boundary hardening** | 4 | **Done (Sprint 105)** — [`contact-module-boundary-hardening-implementation-report.md`](contact-module-boundary-hardening-implementation-report.md) |
| **Testimonials and FAQ UI hardening** | 4 | **Done (Sprint 106)** — [`testimonials-faq-module-hardening-implementation-report.md`](testimonials-faq-module-hardening-implementation-report.md) |
| **Module and recipe hardening review** | 4 | **Done (Sprint 107)** — [`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md) |
| **Core docs final alignment** | 6 | Alternative docs-only pass |
| **Road Repave Audit execution** | deferred | **Keep gated** — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) Sprint 055 |
| **Contact provider implementation** | 2 | Deferred until launch need in client fork |


---

## Explicit Deferrals

Do **not** start these without explicit sprint green-light and trigger from backlog:

| Deferred | Notes |
| -------- | ----- |
| Real contact delivery | Provider selection + adapter sprint |
| Provider SDKs (Resend, SendGrid, SMTP, Nodemailer, etc.) | After provider decision |
| Package extraction / monorepo | [`package-extraction-notes.md`](package-extraction-notes.md) |
| Generator / CLI | After 2–3 manual forks document pain |
| CMS / admin / auth / ecommerce / booking / dashboard | Phase 2+ modules |
| AI automation | Phase 4 |
| Starter visual redesign | [`starter-freeze-policy.md`](starter-freeze-policy.md) |
| Fake client content in upstream starter | Client forks only |
| Image upload / media pipeline | Not automatic — see backlog **Now** |
| Gallery lightbox / filters | Not automatic — module maturity |
| Automated OG image generation | Not automatic — static assets + metadata only today |
| Media CMS | Not automatic — CMS adapters Phase 2+ |

---

## Decision Rules

Future sprints must pass:

1. [`sprint-decision-checklist.md`](sprint-decision-checklist.md) — green-light / red-flag
2. [`module-governance.md`](module-governance.md) — work classification
3. [`implementation-rules.md`](implementation-rules.md) — if implementation touches code

**Decision rule (from roadmap):**

> If a task improves AtlasFront as a **reusable system**, prioritize it.
> If a task only makes the starter website nicer, defer it unless it exposes a framework defect.

---

## Review Triggers

Revisit this document:

| When | Why |
| ---- | --- |
| **After a real client project** | Capture fork friction; update lanes |
| **Before contact provider implementation** | Confirm Lane 2 criteria met |
| **Before package extraction** | Confirm Lane 5 stability |
| **Before generator/CLI** | Confirm manual path pain threshold |
| **Before CMS/admin/ecommerce/dashboard** | Confirm product direction shift |

Also revisit [`framework-backlog.md`](framework-backlog.md) and [`framework-roadmap.md`](framework-roadmap.md) when priorities shift.

---

## What “Continue Building AtlasFront” Means (From This Baseline)

From the clean baseline:

1. **Pick one lane** from this doc via sprint decision checklist.
2. **Prefer workflow and boundary improvements** over starter polish.
3. **Keep client-specific work out of upstream Core** unless it benefits all forks.
4. **Treat contact, assets, and legal as launch decisions**—not default framework features.
5. **Document before automating** — CLI, packages, and CMS come after repeatability is boring.

---

*Phase 2 product priorities version: Sprint 093. See [`real-client-fork-start-gate-final-review-report.md`](real-client-fork-start-gate-final-review-report.md) for Sprint 094 recommendation.*
