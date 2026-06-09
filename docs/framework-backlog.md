# AtlasFront framework backlog

Structured backlog for **AtlasFront framework/library** work. **Not implemented here**—tracking only.

Related: [`client-fork-dry-run-checklist-polish-report.md`](client-fork-dry-run-checklist-polish-report.md), [`real-client-intake-packet-readiness-polish-report.md`](real-client-intake-packet-readiness-polish-report.md), [`asset-visual-launch-qa-alignment-report.md`](asset-visual-launch-qa-alignment-report.md), [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md), [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md), [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md), [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md), [`documentation-pruning-report.md`](documentation-pruning-report.md), [`core-backlog-review.md`](core-backlog-review.md), [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`module-roadmap.md`](module-roadmap.md), [`project-direction.md`](project-direction.md), [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md).

**Status key:** `done` | `active` | `planned` | `deferred` | `blocked`

---

## Governance (Sprint 017)

Framework process docs—**not implementation work**.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| Module governance doc | done | Core/feature/starter/client/platform classification | — | Sprint 017 |
| Sprint decision checklist | done | Pre-sprint green-light / red-flag gate | — | Sprint 017 |
| Implementation rules | done | Code/integration/doc verification rules | — | Sprint 017 |
| Provider contract governance | done | Contract-first rule in module-governance | — | Sprint 017 |
| Module advancement process | done | module-maturity-checklist + governance §6 | — | Sprint 015–017 |
| Feature content boundary audit | done | All modules audited; refactor ledger | — | Sprint 022 |
| Phase 1 exit review + repeatability readiness gate | done | Foundation gate + fork checklist | — | Sprint 023 |
| Controlled client fork validation | done | Harbor & Pine scenario; build pass | — | Sprint 024 |
| Route hero eyebrows → page content | done | Eyebrows in content modules | — | Sprint 025 |
| Gallery page CTAs → content | done | `ctaPrimary` / `ctaSecondary` in gallery content | — | Sprint 025 |
| Client intake packet + launch readiness checklist | done | Pre-fork intake + pre-launch gate docs | — | Sprint 026 |
| Phase 2 product priorities doc | done | Priority lanes + next sprint guidance | — | Sprint 026 |
| Client fork procedure + local preview checklist | done | Manual fork path + local draft gate | — | Sprint 027 |
| Homepage template strategy + layout composition roadmap | done | Reference vs client homepage boundary | — | Sprint 028 |
| Client starter homepage recipe (`serviceBusiness`) | done | First client layout recipe | — | Sprint 029 |
| Studio portfolio homepage recipe (`studioPortfolio`) | done | Second client layout recipe — portfolio-led | — | Sprint 035 |
| Local business homepage recipe (`localBusiness`) | done | Third client layout recipe — location/contact-forward | — | Sprint 036 |
| Asset starter pack + favicon / OG guidance | done | Client fork asset checklists — not media system | — | Sprint 037 |
| Product brand homepage recipe (`productBrand`) | done | Fourth client layout recipe — product/category/brand-story; not ecommerce | — | Sprint 038 |
| Landing page homepage recipe (`landingPage`) | done | Fifth client layout recipe — single-offer conversion; not marketing automation | — | Sprint 039 |
| Personal brand homepage recipe (`personalBrand`) | done | Sixth client layout recipe — individual/personality-led; not blog/newsletter/booking | — | Sprint 040 |
| Homepage recipe adoption guide | done | Selection matrix + manual adoption workflow | — | Sprint 041 |
| Recipe content contract audit | done | Per-recipe content shape audit | — | Sprint 042 |
| Recipe/content validation strategy | done | Manual validation gates — TypeScript, preview, local QA | — | Sprint 042 |

**Before any implementation sprint:** run [`sprint-decision-checklist.md`](sprint-decision-checklist.md) and pick a candidate from **Now** or **Next** below—not an assumed default. See [`phase-2-product-priorities.md`](phase-2-product-priorities.md) for Phase 2 lanes.

Future module-specific boundary cleanups from [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md) must be **green-lit individually**—not automatic.

### Framework candidate intake (Sprint 086)

Signals from client forks and maintenance → [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md). **Capture** in fork report or private PM first; **promote** to this backlog only after review — no private client PII in main rows. Statuses: Captured → evidence → backlog → checklist → planned sprint. **Not** automatic Core work.

---

## Now

Implementation **candidates** for upcoming sprints (select via sprint decision checklist—not automatic).

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| Gallery image pattern (`src` + `<Image>`) | done | Level 2 components + type | — | Sprint 016 |
| Gallery feature component (`GalleryGrid` / `GalleryCard`) | done | Route uses feature UI | — | Sprint 016 |
| Contact provider adapter decision | done | Contract documented; provider not selected | Real delivery sprint | Client launch or explicit provider sprint |
| Contact provider selection criteria | done | How to choose provider — [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) | — | Sprint 045 |
| Contact delivery launch decision gate | done | When stub vs implementation required — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) | — | Sprint 045 |
| Real client kickoff packet | done | Pre-fork intake + decisions — [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) | — | Sprint 046 |
| Client delivery workflow index | done | Ordered client-delivery doc map — [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) | — | Sprint 046 |
| First real client readiness gate | done | Gate before first real fork — [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) | — | Sprint 047 |
| Road Repave Audit plan | done | Placement + triggers — [`road-repave-audit-plan.md`](road-repave-audit-plan.md); **audit not executed** | Execution gated | Sprint 047 |
| Road Repave Audit decision gate | done | Go/no-go: **keep gated** — [`road-repave-decision-gate.md`](road-repave-decision-gate.md) | Audit execution deferred | Sprint 055 |
| Docs start-here + documentation map | done | Entry points — [`start-here.md`](start-here.md), [`documentation-map.md`](documentation-map.md) | — | Sprint 056 |
| Core backlog review | done | Next-work selection — [`core-backlog-review.md`](core-backlog-review.md) | — | Sprint 057 |
| Framework docs pruning pass | done | Source-of-truth map — [`documentation-pruning-report.md`](documentation-pruning-report.md) | — | Sprint 058 |
| Manual workflow polish | done | Stop/continue cues + stage order — [`manual-workflow-polish-report.md`](manual-workflow-polish-report.md) | — | Sprint 059 |
| Core API / public usage matrix sync | done | Source sync — [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md) | — | Sprint 060 |
| Feature module maturity sync | done | HEAD sync — [`feature-module-maturity-sync-report.md`](feature-module-maturity-sync-report.md) | — | Sprint 062 |
| Contact module launch boundary polish | done | Outcomes 1/2/3 aligned — [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md) | — | Sprint 063 |
| Gallery optional image / asset workflow polish | done | Optional `image` workflow — [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md) | — | Sprint 064 |
| Asset / visual launch QA alignment | done | Visual launch hub — [`asset-visual-launch-qa-alignment-report.md`](asset-visual-launch-qa-alignment-report.md), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) | — | Sprint 065 |
| Real client intake packet readiness polish | done | Kickoff start gate + handoff — [`real-client-intake-packet-readiness-polish-report.md`](real-client-intake-packet-readiness-polish-report.md) | — | Sprint 066 |
| Client fork dry-run checklist polish | done | Post-intake checklist — [`client-fork-dry-run-checklist-polish-report.md`](client-fork-dry-run-checklist-polish-report.md), [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) | — | Sprint 067 |
| Client implementation handoff template polish | done | Post dry-run implementation planning — [`client-implementation-handoff-template-polish-report.md`](client-implementation-handoff-template-polish-report.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) | — | Sprint 068 |
| Client style direction intake polish | done | Plain-language style questionnaire — [`client-style-direction-intake-polish-report.md`](client-style-direction-intake-polish-report.md), [`client-style-direction-intake.md`](client-style-direction-intake.md) | — | Sprint 069 |
| Client proposal scope summary polish | done | Client-facing v1 scope — [`client-proposal-scope-summary-polish-report.md`](client-proposal-scope-summary-polish-report.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) | — | Sprint 070 |
| Client approval and sign-off workflow polish | done | Post-scope approval — [`client-approval-signoff-workflow-polish-report.md`](client-approval-signoff-workflow-polish-report.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) | — | Sprint 071 |
| Client change request workflow polish | done | Post-approval change log/routing — [`client-change-request-workflow-polish-report.md`](client-change-request-workflow-polish-report.md), [`client-change-request-workflow.md`](client-change-request-workflow.md) | — | Sprint 072 |
| Client implementation sprint report template polish | done | Per-sprint fork report — [`client-implementation-sprint-report-template-polish-report.md`](client-implementation-sprint-report-template-polish-report.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) | — | Sprint 073 |
| Client preview feedback workflow polish | done | Post-preview feedback routing — [`client-preview-feedback-workflow-polish-report.md`](client-preview-feedback-workflow-polish-report.md), [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) | — | Sprint 074 |
| Client QA and launch blocker triage workflow polish | done | QA + launch blocker triage — [`client-qa-launch-blocker-triage-workflow-polish-report.md`](client-qa-launch-blocker-triage-workflow-polish-report.md), [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) | — | Sprint 075 |
| Client launch sign-off and go-live decision polish | done | Launch sign-off + go-live — [`client-launch-signoff-go-live-decision-polish-report.md`](client-launch-signoff-go-live-decision-polish-report.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) | — | Sprint 076 |
| Post-launch client handoff and maintenance intake polish | done | Handoff + MNT log — [`post-launch-client-handoff-maintenance-intake-polish-report.md`](post-launch-client-handoff-maintenance-intake-polish-report.md), [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) | — | Sprint 077 |
| Client workflow end-to-end navigation audit | done | Audit — [`client-workflow-end-to-end-navigation-audit-report.md`](client-workflow-end-to-end-navigation-audit-report.md); navigation docs aligned to full 066–077 chain | — | Sprint 078 |
| Phase 2 repeatability closure review | done | Phase 2 closed at docs layer — [`phase-2-repeatability-closure-review.md`](phase-2-repeatability-closure-review.md) | Road Repave remains gated | Sprint 079 |
| Phase 3 maintenance systems planning | done | Operating model + registry — [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md), [`gated-work-registry.md`](gated-work-registry.md) | — | Sprint 080 |
| Maintenance request workflow refinement | done | Lane A — [`maintenance-request-workflow-refinement-report.md`](maintenance-request-workflow-refinement-report.md); workflow §14–§31 in post-launch doc | — | Sprint 081 |
| Maintenance sprint template and reporting polish | done | Plan §27a–§27b + report §12e — [`maintenance-sprint-template-reporting-polish-report.md`](maintenance-sprint-template-reporting-polish-report.md) | — | Sprint 082 |
| Known limitation follow-up tracking polish | done | §32 lifecycle — [`known-limitation-follow-up-tracking-polish-report.md`](known-limitation-follow-up-tracking-polish-report.md) | Reference-first; no KL-### | Sprint 083 |
| Future-phase request tracking polish | done | §33 lifecycle — [`future-phase-request-tracking-polish-report.md`](future-phase-request-tracking-polish-report.md) | Reference-first; no FP-### | Sprint 084 |
| Client fork upkeep / upstream update strategy polish | done | [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) — [`client-fork-upkeep-upstream-update-strategy-polish-report.md`](client-fork-upkeep-upstream-update-strategy-polish-report.md) | Planning-only | Sprint 085 |
| Framework candidate capture polish | done | [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) — [`framework-candidate-capture-polish-report.md`](framework-candidate-capture-polish-report.md) | Lane F | Sprint 086 |
| Real-client operating readiness dry-run planning | done | [`real-client-operating-readiness-dry-run-plan.md`](real-client-operating-readiness-dry-run-plan.md) — [`real-client-operating-readiness-dry-run-planning-report.md`](real-client-operating-readiness-dry-run-planning-report.md) | Lane G | Sprint 087 |
| Real-client operating readiness review | done | [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md) — Ready with minor follow-up | No fake records | Sprint 088 |
| Real-client engagement preflight packet polish | done | [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) | Before real engagement | Sprint 089 |
| Real-client engagement intake packet final review | done | [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md) | After preflight | Sprint 090 |
| Real-client proposal scope packet final review | done | [`real-client-proposal-scope-packet-final-review-report.md`](real-client-proposal-scope-packet-final-review-report.md) | After intake stack | Sprint 091 |
| Real-client approval sign-off packet final review | done | [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md) | After proposal/scope | Sprint 092 |
| Real-client fork start gate final review | done | [`real-client-fork-start-gate-final-review-report.md`](real-client-fork-start-gate-final-review-report.md) | After approval | Sprint 093 |
| Real-client fork dry-run checklist final review | done | [`real-client-fork-dry-run-checklist-final-review-report.md`](real-client-fork-dry-run-checklist-final-review-report.md) | After fork start gate | Sprint 094 |
| Real-client implementation handoff final review | done | [`real-client-implementation-handoff-final-review-report.md`](real-client-implementation-handoff-final-review-report.md) | After dry-run readiness | Sprint 095 |
| Docs/workflow operating system final polish | done | [`docs-workflow-operating-system-final-polish-report.md`](docs-workflow-operating-system-final-polish-report.md) | Whole-chain closure (096); includes sprint report review | Sprint 096 |
| Docs/workflow operating system closure review | done | [`docs-workflow-operating-system-closure-review.md`](docs-workflow-operating-system-closure-review.md) — closed with minor caveats | Stop workflow-doc polish | Sprint 097 |
| Real-client readiness / next milestone decision | done | [`real-client-readiness-next-milestone-decision.md`](real-client-readiness-next-milestone-decision.md) — Path A chosen | Post-closure direction | Sprint 098 |
| Authorized real-client start readiness packet | done | [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md) | Before preflight; no fake client | Sprint 099 |
| Authorized real-client go / no-go review | deferred | When a real client is authorized | Apply packet in private workspace | Not a numbered sprint yet |
| Audit hygiene fixes + product/code roadmap decision | done | [`product-code-roadmap-decision.md`](product-code-roadmap-decision.md) | Docs-only audit repair + decision | Sprint 100 |
| Module and recipe hardening roadmap | done | [`module-recipe-hardening-roadmap.md`](module-recipe-hardening-roadmap.md) | Planning only; no implementation | Sprint 101 |
| Gallery module hardening implementation | done | [`gallery-module-hardening-implementation-report.md`](gallery-module-hardening-implementation-report.md) | Readiness helper, card/grid a11y — no images added in main | Sprint 102 |
| Homepage recipe variation hardening | done | [`homepage-recipe-variation-hardening-report.md`](homepage-recipe-variation-hardening-report.md) | `recipe-variation.ts` + `/recipes` index | Sprint 103 |
| Team and services module UI hardening | done | [`team-services-module-hardening-implementation-report.md`](team-services-module-hardening-implementation-report.md) | ServiceCard, TeamGrid, optional photo | Sprint 104 |
| Contact module boundary hardening | done | [`contact-module-boundary-hardening-implementation-report.md`](contact-module-boundary-hardening-implementation-report.md) | 501 preserved; shared API codes | Sprint 105 |
| Testimonials and FAQ UI hardening | done | [`testimonials-faq-module-hardening-implementation-report.md`](testimonials-faq-module-hardening-implementation-report.md) | Card + accordion components | Sprint 106 |
| Module and recipe hardening review | done | [`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md) | Maturity audit + matrix sync | Sprint 107 |
| Contact provider implementation planning | done | [`contact-provider-implementation-planning-report.md`](contact-provider-implementation-planning-report.md) | Ownership B+A; main stays 501 | Sprint 108 |
| Recipe preview feature component parity | done | [`recipe-preview-feature-component-parity-report.md`](recipe-preview-feature-component-parity-report.md) | FaqList + TestimonialsGrid in recipes | Sprint 109 |
| Strategic roadmap realignment + builder architecture | done | [`strategic-roadmap-realignment-and-architecture-report.md`](strategic-roadmap-realignment-and-architecture-report.md) | Platform pivot; tag framework-era-final | Sprint 110 |
| Page schema and render registry scaffold | done | [`page-schema-render-registry-scaffold-report.md`](page-schema-render-registry-scaffold-report.md) | `src/platform/*`, `/platform/schema-demo` | Sprint 112 |
| Multi-section schema rendering expansion | done | [`multi-section-schema-rendering-expansion-report.md`](multi-section-schema-rendering-expansion-report.md) | Five registry types + presentation shell | Sprint 113 |
| Builder module metadata scaffold | done | [`builder-module-metadata-scaffold-report.md`](builder-module-metadata-scaffold-report.md) | `src/platform/builder/*` paired to render registry | Sprint 114 |
| Schema defaults and builder seed data scaffold | done | [`schema-defaults-builder-seed-data-scaffold-report.md`](schema-defaults-builder-seed-data-scaffold-report.md) | `basic-business-home`, `lead-generation-home` | Sprint 115 |
| Site schema and page collection scaffold | done | [`site-schema-page-collection-scaffold-report.md`](site-schema-page-collection-scaffold-report.md) | `basic-business-site` + `homePageId` | Sprint 116 |
| Schema demo navigation and page preview scaffold | done | [`schema-demo-navigation-page-preview-scaffold-report.md`](schema-demo-navigation-page-preview-scaffold-report.md) | `?page=` read-only preview | Sprint 117 |
| Schema preview shell and site chrome scaffold | done | [`schema-preview-shell-site-chrome-scaffold-report.md`](schema-preview-shell-site-chrome-scaffold-report.md) | `SchemaPreviewShell` on schema demo | Sprint 118 |
| Schema preview module controls metadata review | done | [`schema-preview-module-controls-metadata-review-report.md`](schema-preview-module-controls-metadata-review-report.md) | Registry/parser/metadata/defaults aligned | Sprint 119 |
| Read-only builder panel model scaffold | done | [`read-only-builder-panel-model-scaffold-report.md`](read-only-builder-panel-model-scaffold-report.md) | `src/platform/builder/panel/*` on schema demo | Sprint 120 |
| Platform foundation cutline and layout direction review | done | [`platform-foundation-cutline-layout-direction-review-report.md`](platform-foundation-cutline-layout-direction-review-report.md) | Replaced section-selection plan; layout zones next | Sprint 121 |
| Read-only section selection model scaffold | deferred | After editor shell + layout schema | Demo polish — not next | Deferred from Sprint 121 |
| Layout zone schema scaffold | done | [`layout-zone-schema-scaffold-report.md`](layout-zone-schema-scaffold-report.md) | `layout-schema.ts`, implicit main zone, renderer traversal | Sprint 122 |
| Layout-aware schema rendering refinement | done | [`layout-aware-schema-rendering-refinement-report.md`](layout-aware-schema-rendering-refinement-report.md) | `schema-layout-shell`, `layout-integrity`, demo summary | Sprint 123 |
| Layout placement rules and constraints scaffold | done | [`layout-placement-rules-constraints-scaffold-report.md`](layout-placement-rules-constraints-scaffold-report.md) | `layout-placement-rules.ts`, placement audit | Sprint 124 |
| Layout constraint defaults and responsive rules scaffold | done | [`layout-constraint-defaults-responsive-rules-scaffold-report.md`](layout-constraint-defaults-responsive-rules-scaffold-report.md) | `layout-responsive-rules.ts`, responsive audit | Sprint 125 |
| Platform layout foundation review | done | [`platform-layout-foundation-review-report.md`](platform-layout-foundation-review-report.md) | Layout 122–125 ready for editor-shell planning | Sprint 126 |
| Editor shell architecture planning | done | [`editor-shell-architecture-planning-report.md`](editor-shell-architecture-planning-report.md) | `/platform/editor` vs schema-demo; regions + deferrals | Sprint 127 |
| Read-only editor shell route scaffold | done | [`read-only-editor-shell-route-scaffold-report.md`](read-only-editor-shell-route-scaffold-report.md) | `/platform/editor` read-only shell | Sprint 128 |
| Editor shell page selection and layout tree planning | done | Sprint 129 | Docs-only: selection + tree boundaries | [`editor-shell-page-selection-layout-tree-planning.md`](editor-shell-page-selection-layout-tree-planning.md) |
| Read-only editor layout tree scaffold | done | Sprint 130 | Left rail: pages + zones/containers/sections | [`read-only-editor-layout-tree-scaffold-report.md`](read-only-editor-layout-tree-scaffold-report.md) |
| Editor shell section selection planning | done | Sprint 131 | Docs-only: `?section=` + tree + panel highlight plan | [`editor-shell-section-selection-planning.md`](editor-shell-section-selection-planning.md) |
| Read-only editor section selection scaffold | done | Sprint 132 | `?section=`, tree links, panel highlight | [`read-only-editor-section-selection-scaffold-report.md`](read-only-editor-section-selection-scaffold-report.md) |
| Editor shell selection and panel alignment review | done | Sprint 133 | Docs-only cutline after selection scaffold | [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md) |
| Editor chrome navigation cleanup | done | Sprint 134 | `showPageNav` on preview shell; editor hides nav | [`editor-chrome-navigation-cleanup-report.md`](editor-chrome-navigation-cleanup-report.md) |
| Builder panel layout order alignment | done | Sprint 135 | `sectionOrder="layout"` on editor; `getOrderedPageSections` | [`editor-panel-layout-order-alignment-report.md`](editor-panel-layout-order-alignment-report.md) |
| Read-only selected preview feedback planning | done | Sprint 136 | Docs-only: `SchemaSectionShell` + passive outline boundary | [`read-only-selected-preview-feedback-planning.md`](read-only-selected-preview-feedback-planning.md) |
| Read-only selected preview feedback scaffold | done | Sprint 137 | Passive ring/label via `selectedSectionId` on editor only | [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md) |
| First editable panel architecture planning | done | Sprint 138 | Docs-only: hero draft + client island boundary | [`first-editable-panel-architecture-planning.md`](first-editable-panel-architecture-planning.md) |
| First editable hero panel scaffold | done | Sprint 139 | Local draft hero text on `/platform/editor` only | [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md) |
| Editable hero panel review and draft boundary | done | Sprint 140 | Docs-only review; boundary healthy | [`editable-hero-panel-review-draft-boundary.md`](editable-hero-panel-review-draft-boundary.md) |
| Editable page-hero panel scaffold | done | Sprint 141 | Local draft page-hero text on `/platform/editor` | [`editable-page-hero-panel-scaffold-report.md`](editable-page-hero-panel-scaffold-report.md) |
| Editable text panels review and persistence cutline | done | Sprint 142 | Docs-only; plan persistence next | [`editable-text-panels-review-persistence-cutline.md`](editable-text-panels-review-persistence-cutline.md) |
| Draft persistence architecture planning | done | Sprint 143 | Page draft snapshot model; auth dependency | [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md) |
| Auth and site ownership architecture planning | done | Sprint 144 | User → site → page draft; owner-only v1 | [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md) |
| Site and page draft data model planning | done | Sprint 145 | SiteRecord + PageDraftRecord shapes | [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md) |
| Auth provider and session strategy planning | done | Sprint 146 | Auth.js direction; session → ownerUserId | [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md) |
| Draft save boundary planning | done | Sprint 147 | PUT draft API contract; dirty state | [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md) |
| Database and storage strategy planning | done | Sprint 148 | PostgreSQL + Prisma + Auth.js adapter direction | [`database-storage-strategy-planning.md`](database-storage-strategy-planning.md) |
| Database schema architecture planning | done | Sprint 149 | Prisma models, relations, indexes, migration plan | [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md) |
| Prisma schema scaffold | done | Sprint 150 | `prisma/schema.prisma`; client generated; migration pending env | [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) |
| Prisma migration environment setup | done | Sprint 151 | Initial migration + local Postgres docs | [`prisma-migration-environment-setup-report.md`](prisma-migration-environment-setup-report.md) |
| Auth foundation scaffold | done | Sprint 152 | next-auth + Prisma adapter; no providers yet | [`auth-foundation-scaffold-report.md`](auth-foundation-scaffold-report.md) |
| Auth foundation review and route boundary | done | Sprint 153 | Review confirms healthy scope; no provider/login/middleware | [`auth-foundation-review-route-boundary-report.md`](auth-foundation-review-route-boundary-report.md) |
| First auth provider planning | done | Sprint 154 | Google OAuth chosen; implementation deferred to Sprint 155 | [`first-auth-provider-planning-report.md`](first-auth-provider-planning-report.md) |
| Google auth provider scaffold | done | Sprint 155 | Google in auth.ts; env placeholders; no login UI/protection | [`google-auth-provider-scaffold-report.md`](google-auth-provider-scaffold-report.md) |
| Google auth runtime verification | done | Sprint 156 | Session/sign-in OK; full OAuth blocked on missing Google env | [`google-auth-runtime-verification-report.md`](google-auth-runtime-verification-report.md) |
| Google auth runtime setup repair | done | Sprint 157 | Human Google creds still missing; partial runtime re-verified | [`google-auth-runtime-setup-repair-report.md`](google-auth-runtime-setup-repair-report.md) |
| Auth provider review and sign-in boundary | done | Sprint 158 | Google sign-in verified; User/Account/Session; no Site/PageDraft | [`auth-provider-review-sign-in-boundary-report.md`](auth-provider-review-sign-in-boundary-report.md) |
| Auth entry UI planning | done | Sprint 159 | /sign-in planned (shipped Sprint 160); no nav links yet | [`auth-entry-ui-planning-report.md`](auth-entry-ui-planning-report.md) |
| Minimal auth entry route scaffold | done | Sprint 160 | `/sign-in` minimal Atlas page; `pages.signIn` configured; sign-out, `callbackUrl`, `pages.error` added | [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md) |
| Auth entry route review and navigation boundary | done (planning) | Sprint 161 | Nav-link + post-login destination decisions; destination roadmap to persisted editor | [`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md) |
| Persisted editor route architecture planning | done (planning) | Sprint 162 | `/app/sites/[siteId]/editor` design; auth/ownership + Prisma load; read-only-first | [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md) |
| Minimal signed-in landing scaffold | done | Sprint 163 | Protected `/app` landing; sign-out; no Site/PageDraft reads | [`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md) |
| First site onboarding architecture planning | done (planning) | Sprint 164 | `/app/sites/new` design; template copy; transaction; no implementation | [`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md) |
| Persisted editor route read-only scaffold | done | Sprint 165 | `/app/sites/[siteId]/editor` auth/ownership + DB load; no save | [`persisted-editor-route-read-only-scaffold-report.md`](persisted-editor-route-read-only-scaffold-report.md) |
| First site onboarding scaffold | done | Sprint 166 | `/app/sites/new` + transactional Site/PageDraft create; redirect to editor | [`first-site-onboarding-scaffold-report.md`](first-site-onboarding-scaffold-report.md) |
| App site list scaffold | done | Sprint 167 | `/app` lists owned sites; links to persisted editor; no PageDraft query | [`app-site-list-scaffold-report.md`](app-site-list-scaffold-report.md) |
| Draft save API architecture planning | done (planning) | Sprint 168 | `PUT /api/sites/[siteId]/pages/[pageId]/draft` design | [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md) |
| Draft save API scaffold | done | Sprint 169 | PUT route + auth/ownership + PageDraft update; no save UI | [`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md) |
| Editor save UI | done | Sprint 170 | Save button + dirty state + PUT fetch on persisted editor; no autosave/publish | [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md) | Sprint 170 |
| Editor save flow review | done (review) | Sprint 171 | Full save loop verified; healthy enough to build on | [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md) | Sprint 171 |
| Unsaved navigation warning planning | done (planning) | Sprint 172 | Tree-link intercept + Save/Discard/Stay dialog design | [`unsaved-navigation-warning-planning.md`](unsaved-navigation-warning-planning.md) | Sprint 172 |
| Unsaved navigation warning scaffold | shipped | Sprint 173 | Tree intercept + Save/Discard/Stay dialog on persisted editor | [`unsaved-navigation-warning-scaffold-report.md`](unsaved-navigation-warning-scaffold-report.md) | Sprint 173 |
| Editor save and navigation safety review | done (review) | Sprint 174 | Combined save + warning loop verified healthy | [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md) | Sprint 174 |
| Publish architecture planning | done (planning) | Sprint 175 | Site-level PublishedSnapshot blueprint; save ≠ publish | [`publish-architecture-planning.md`](publish-architecture-planning.md) | Sprint 175 |
| PublishedSnapshot data model scaffold | done | Sprint 176 | Prisma model + migration + typed helpers; no publish API | [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md) | Sprint 176 |
| Publish validation architecture planning | done (planning) | Sprint 177 | Server-side publish readiness rules; blockers vs warnings | [`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md) | Sprint 177 |
| Publish validation scaffold | done | Sprint 178 | Pure `validatePublishReadiness()` module; no API/writes | [`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md) | Sprint 178 |
| Publish API architecture planning | done (planning) | Sprint 179 | POST publish route + transaction + response contract | [`publish-api-architecture-planning.md`](publish-api-architecture-planning.md) | Sprint 179 |
| Publish API scaffold | done | Sprint 180 | `POST /api/sites/[siteId]/publish` — validation + transaction | [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md) | Sprint 180 |
| Publish API review | done | Sprint 181 | Auth/422/publish/re-publish E2E; healthy enough to build on | [`publish-api-review-report.md`](publish-api-review-report.md) | Sprint 181 |
| Publish validation test harness | done | Sprint 182 | Vitest + 11 `validatePublishReadiness()` tests | [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md) | Sprint 182 |
| Owner published preview planning | done (planning) | Sprint 183 | `/app/sites/[siteId]/published-preview` blueprint | [`owner-published-preview-planning.md`](owner-published-preview-planning.md) | Sprint 183 |
| Owner published preview scaffold | done | Sprint 184 | `/app/sites/[siteId]/published-preview` | [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md) | Sprint 184 |
| Owner published preview review | done | Sprint 185 | Runtime QA + source review; healthy enough | [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md) | Sprint 185 |
| Publish UI planning | done (planning) | Sprint 186 | Editor publish control blueprint | [`publish-ui-planning.md`](publish-ui-planning.md) | Sprint 186 |
| Publish UI scaffold | done | Sprint 187 | Persisted editor Publish snapshot control | [`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md) | Sprint 187 |
| Publish UI review | done | Sprint 188 | Runtime + source review; healthy enough | [`publish-ui-review-report.md`](publish-ui-review-report.md) | Sprint 188 |
| Public route model planning | done | Sprint 189 | `/sites/[siteSlug]` blueprint | [`public-route-model-planning.md`](public-route-model-planning.md) | Sprint 189 |
| Site slug data model scaffold | done | Sprint 190 | `Site.slug` migration + backfill + create flow | [`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md) | Sprint 190 |
| Public route scaffold planning | done (Daymark) | Daymark Sprint 2 | Combined surface + route strategy | [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md) | Daymark Sprint 2 |
| Public route scaffold | done | Daymark Sprint 4 | `/sites/[siteSlug]` implementation | Product surface planning + slug scaffold | Daymark Sprint 4 |
| Public route review | done | Daymark Sprint 5 | Customer journey QA + public route verification | Public route scaffold | Daymark Sprint 6 repair |
| Customer journey repair pass | done | Daymark Sprint 6 | Copy, branding, public URL surfacing | Sprint 5 QA findings | Daymark Sprint 7 review |
| Customer journey repair review | done | Daymark Sprint 7 | Verify Sprint 6 repairs end-to-end | Repair pass | Daymark Sprint 8 layout |
| Tenant route layout isolation | done | Daymark Sprint 8 | `/sites/*` without product chrome | Repair review | Daymark Sprint 9 review |
| Tenant route layout review | superseded | Daymark Sprint 9 | Replaced by preview/export reframe | Layout isolation | — |
| Preview and export model reframe | done | Daymark Sprint 9 | Delivery model planning | Sprint 8 layout | Daymark Sprint 10 |
| Preview copy and button scaffold | done | Daymark Sprint 10 | Customer copy reframe + Preview site editor action | Sprint 9 planning | Daymark Sprint 11 |
| Contact provider contract in source (optional seam) | deferred | After Outcome 3 + fork decision | Not main default provider | Gated |
| Second real client intake | planned | Strengthen repave triggers | Business decision | Business decision |
| Asset / visual / contact docs refinement | planned | Tighten Lane 3 + contact gates from evidence | — | Backlog |
| Road Repave Audit execution | deferred | Foundation hardening — `phase-2-road-repave-audit.md` | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — **keep gated** | Not now |
| First full real client (new intake) | planned | Launch-ready client when business ready | Business authorization | Business decision |
| Contact provider implementation | deferred | Selection + gate documented Sprint 045 | Provider chosen in client fork | First client requires email |
| Decouple `ContactPageModel` from content `typeof` | done | Explicit feature-owned types | — | Sprint 021 |
| Header/footer config-coupling decision | done | Prop injection from root layout | — | Sprint 018 |
| Header/footer prop-injection refactor | done | Components no longer import `@/config/` | — | Sprint 018 |
| Core API stability review | done | Stability review + usage matrix | — | Sprint 019 |
| Public usage matrix | done | Developer-facing reuse guide | — | Sprint 019 |
| Client fork procedure hardening + local preview checklist | done | Phase 2 Lane 1 | — | Sprint 027 |
| Client starter homepage recipe (`serviceBusiness`) | done | Phase 2 Lane 4 — first client layout recipe | — | Sprint 029 |
| Recipe variant strategy doc (feature slots + visual presets) | done | Future modular direction without implementation | — | Sprint 029 |
| serviceBusiness recipe preview route | done | Local inspection at `/recipes/service-business` | — | Sprint 030 |
| serviceBusiness optional feature slots | done | Content-driven section omission | — | Sprint 031 |
| Visual preset strategy + token contract | done | Stage C0 — [`visual-preset-strategy.md`](visual-preset-strategy.md) | — | Sprint 032 |
| Manual visual preset adoption + theme token audit | done | Stage C1 — [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) | — | Sprint 033 |
| Visual QA checklist + token change safety gate | done | Stage C1 safety layer — [`visual-qa-checklist.md`](visual-qa-checklist.md), [`token-change-safety-gate.md`](token-change-safety-gate.md) | — | Sprint 034 |
| Studio portfolio homepage recipe | done | Gallery-forward / portfolio-led clients | — | Sprint 035 |
| Local business homepage recipe | done | Location/hours/visit emphasis | — | Sprint 036 |
| Asset starter pack + favicon / OG guidance | done | Phase 2 Lane 3 — [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) | — | Sprint 037 |
| Product brand homepage recipe | done | Product/catalog-forward — not ecommerce | — | Sprint 038 |
| Landing page homepage recipe | done | Single-offer conversion — not marketing automation | — | Sprint 039 |
| Personal brand homepage recipe | done | Individual/personality-led — not blog/newsletter/booking | — | Sprint 040 |
| Homepage recipe adoption guide | done | Selection matrix + manual adoption workflow | — | Sprint 041 |
| Recipe content contract audit | done | Per-recipe content shape audit | — | Sprint 042 |
| Recipe/content validation strategy | done | Manual validation gates — no runtime helpers yet | — | Sprint 042 |
| Recipe preview index | done | Browse all previews at `/recipes` | — | Sprint 043 |
| Recipe adoption dry run | done | Manual serviceBusiness adoption validated — [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md) | — | Sprint 044 |
| Runtime recipe/content validation helpers | planned | Automated mismatch detection in forks | Road Repave Audit; validation strategy Sprint 042 | Repeated fork errors despite manual gates |
| Optional feature-slot controls (config) | planned | Global toggles — Stage B+ | Content-driven slots done Sprint 031–040 | Repeated fork need for config flags |
| Static visual preset token files | planned | Stage C2 | Manual adoption patterns repeat | 2+ forks same aesthetic |
| Config-selected visual preset | planned | Stage C3 | Static preset files | Repeated manual application |
| Contrast/accessibility review pass | planned | Before C2 preset files | Manual adoption in use | Preset file sprint |
| Config-selected homepage recipe strategy | planned | Stage D — repeatability | Road Repave Audit + 2+ forks with similar composition edits | After repave audit; repeated friction |
| Image upload / media pipeline | planned | Client asset workflow | Not automatic | Repeated fork need |
| Gallery lightbox / filters | planned | Gallery module maturity | Image pattern stable | Client portfolio need |
| Automated OG image generation | planned | Social preview automation | Not automatic | Design/marketing workflow |
| Media CMS | planned | Non-dev asset editing | CMS adapters | 3+ clients or CMS requirement |
| Motion / interactive homepage sections | planned | Optional animation or interactive bands | Not automatic | Client design need beyond static recipes |

---

## Next

After Now items or when a **client launch** forces priority.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| Real contact delivery | deferred | Production need | Provider selection + adapter implementation | First client requires email |
| Gallery client assets in content | deferred | Starter omits `image` by design | Client supplies files | Fork with `public/images/gallery/` |
| Services `ServiceCard` component | deferred | Route UI sufficient today | Second consumer need | Homepage or embed reuse |
| FAQ / testimonials shared components | done | Sprint 106 | Recipe previews wired Sprint 109 | — |
| Optional page model types (gallery/faq page intro) | deferred | Record types already clean | Reuse need | See feature-content-boundary-audit |
| Optional `satisfies` consistency on content arrays | deferred | `: Type[]` already correct direction | Low priority | Per-module cleanup sprint |
| Favicon/OG asset baseline in starter | deferred | Guidance docs exist Sprint 037 | Client supplies files | Client fork launch |
| Second **real** client fork (new intake) | planned | Validate repeatability in prod | Business decision | **Actual client** when ready |
| Versioning / changelog basics | planned | Multi-fork maintenance | Release process | 2+ active client forks |
| Service detail rich body fields | deferred | Optional long copy per service | Type design | Content-heavy client |
| Team photo fields on `TeamMember` | deferred | No asset pattern yet | Asset conventions | Client headshots supplied |

---

## Later

Phase 2+ / Phase 3 items—documented, not scheduled.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| CMS adapters (content getters) | deferred | Non-dev editing | Stable getter contracts (Sprint 015: services/faq/testimonials/team ready) | 3+ clients or CMS requirement |
| Admin / backoffice | deferred | Out of starter scope | Product direction | Enterprise client |
| Auth / client portal | deferred | Not marketing starter | — | Portal requirement |
| Booking / scheduling | deferred | Integration complexity | — | Client need |
| Ecommerce | deferred | Out of scope | — | Explicit requirement |
| Analytics integration | deferred | Vendor + consent | — | Measurement requirement |
| Contact rate limit / spam hardening | deferred | Production abuse risk | Provider exists | Post-launch need |
| Package extraction pilot | deferred | [`package-extraction-notes.md`](package-extraction-notes.md) | Stable APIs + multi-client pain | 2–3 production forks |
| Monorepo evaluation | deferred | Overhead | Package decision | Team scale |
| Generator / CLI scaffold | deferred | Manual path works | 2–3 manual forks documented | Repeatability pain threshold |
| Maintenance workflows (deps, audits) | deferred | Phase 3 | Processes exist | Phase 3 start |
| Optional nav feature flags doc | deferred | Hide team/testimonials | — | Client without team page |

---

## Parking Lot

Ideas to remember—not roadmap commitments.

| Item | Status | Reason | Blocked by | Trigger |
| ---- | ------ | ------ | ---------- | ------- |
| AI automation (content, upgrades) | deferred | Phase 4 | Human processes | Phase 4 |
| Autonomous update contributors | deferred | Risk + immaturity | — | Never without human review |
| Multi-client maintenance dashboard | deferred | No fleet yet | Client count | Many active forks |
| Enterprise automation | deferred | Scope creep | — | — |
| Advanced CI/CD orchestration | deferred | Single-repo sufficient | Monorepo | — |
| MDX / rich legal workflow | deferred | TS content sufficient | — | Legal team demand |
| Theme toggle / dark mode UI | deferred | System preference only | — | Client brand requirement |
| Lightbox / gallery filters | deferred | Module not mature | Image pattern | After gallery Level 2 |
| Case study route template | deferred | Optional module | — | Portfolio client |
| Client handoff PDF export | deferred | Markdown checklists exist | — | Agency workflow ask |
| Gallery/FAQ route hardcoded CTAs | deferred | Starter leakage in routes | Low priority | Client fork cleanup |

---

## Known limitations (backlog context)

These remain **accurate** until a Now/Next item closes them:

- Contact: **501** stub — no email delivery
- Gallery: **placeholder when `image` omitted** — `<Image>` when `image.src` set; no lightbox/filters/upload
- Legal: **placeholder** — not counsel-approved
- Assets: no default client **favicon/OG files** in main — see [`asset-starter-pack.md`](asset-starter-pack.md)
- Packages: **none** — single repo
- `PlannedModulesSection`: **reference-specific** by design

See [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) for per-module gaps. Contact contract: [`contact-provider-contract.md`](contact-provider-contract.md). Content/type boundaries: [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md).

---

## How to use this backlog

1. Run [`sprint-decision-checklist.md`](sprint-decision-checklist.md) before starting a sprint.
2. Pick from **Now** when checklist green-lights an item (see [`module-governance.md`](module-governance.md)).
3. Use [`module-maturity-checklist.md`](module-maturity-checklist.md) before promoting a module level.
4. Follow [`implementation-rules.md`](implementation-rules.md) during implementation sprints.
5. Move items to **Next** when a client launch or fork forces them.
6. Do **not** pull Parking Lot items without explicit product decision.
7. Mark items `done` in sprint report-backs; update this file in the sprint that completes them.

**Decision rule:** Improve a module when it increases AtlasFront reuse—not when it only makes the starter website prettier ([`module-governance.md`](module-governance.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md)).

---

*Framework backlog version: Sprint 190 (AtlasFront platform era). **Daymark forward work** uses Daymark Sprint numbers. Daymark Sprint 10 — preview copy and button scaffold complete. Next recommended: **Daymark Sprint 11 — Preview Route Source Planning**.*
