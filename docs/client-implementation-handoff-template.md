# Client Implementation Handoff Template

Translates **approved scope + dry-run readiness** into implementation-ready build instructions — after [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) sign-off (not AtlasFront main, not a fake client).

Related: [`real-client-implementation-handoff-final-review-report.md`](real-client-implementation-handoff-final-review-report.md), [`real-client-fork-dry-run-checklist-final-review-report.md`](real-client-fork-dry-run-checklist-final-review-report.md), [`client-implementation-handoff-template-polish-report.md`](client-implementation-handoff-template-polish-report.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-style-direction-intake.md`](client-style-direction-intake.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

Sprint 068 — template; Sprint 095 — final review. **Template only** — Sprint 095 does **not** create filled handoff records or start implementation.

---

## Purpose

Bridge from **dry-run-ready fork** → **build instructions** → **implementation sprints** → **launch** without scope drift.

| Phase | Doc |
| ----- | --- |
| Intake + approved scope | Kickoff + style + proposal + [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) (`CLIENT-SCOPE-APPROVAL` — **not** launch sign-off) |
| Fork + dry-run | [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) |
| **This template** | What to build / not build + verification + sprint report-back |
| Implementation sprints | [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) |
| Preview feedback | [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) — **after** previewable output exists |
| Launch | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |

**Not:** implementation itself; dry-run; approval; deploy; maintenance; pricing/legal/SLA; work in AtlasFront main.

### Boundaries

| vs | Rule |
| -- | ---- |
| **Fork dry-run** | Dry-run validates fork; handoff **plans** build — requires Ready (or accepted Needs follow-up) |
| **Implementation sprint** | Handoff is instructions; sprint report is proof of work — handoff ≠ completed build |
| **Preview feedback** | Handoff sets preview expectations; feedback logs **after** client/stakeholder sees preview |
| **Gated work** | Per [`gated-work-registry.md`](gated-work-registry.md) — excluded/deferred unless re-scoped |

```txt
Same framework quality system.
Different client visual identity.
```

Filled `CLIENT-IMPLEMENTATION-HANDOFF.md` → **client fork** `docs/` or private PM — **not** AtlasFront main.

---

## 0. Required handoff inputs (from dry-run)

Copy from [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) §14 before filling this template:

| Input | Recorded |
| ----- | -------- |
| Client fork / private repo path | |
| Branch (if any) | |
| Dry-run result + date | Ready \| Needs follow-up (accepted) |
| `CLIENT-SCOPE-APPROVAL.md` + proposal/scope reference | |
| Private record locations in fork | |
| Approved recipe + pages/routes/modules | |
| Included scope (build list) | |
| Excluded / deferred / gated (non-build list) | |
| Contact outcome 1 / 2 / 3 | |
| Gated-work routing | |
| No-clone / style summary | |
| Content / asset readiness | |
| Missing inputs / Yellow | |
| Command + route smoke results | |
| Known blockers / follow-ups | |

**Cannot proceed** if dry-run is **Blocked** or **Not ready** — return to dry-run, fork start gate, or approval.

---

## 1. Dry-Run Sign-Off Prerequisite

**Stop — return to intake or dry-run** if any item is missing:

| # | Confirmed |
| - | --------- |
| 1 | Scope approved + [`client-fork-procedure.md` fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) complete |
| 2 | Client fork created per [`client-fork-procedure.md`](client-fork-procedure.md) |
| 3 | Post-copy `pnpm install`, `lint`, `typecheck`, `build` pass |
| 4 | Local preview baseline works |
| 5 | Route smoke done or deferred with reason |
| 6 | Dry-run sign-off with result **Ready for implementation handoff** (or **Needs follow-up** with owners) — see checklist §11–§14 |
| 7 | Known blockers / follow-ups listed (may be non-empty) |

**Dry-run result rules:**

| Result | Handoff |
| ------ | ------- |
| **Ready for implementation handoff** | Proceed — fill §2–§15 |
| **Needs follow-up** | Proceed only if each item has owner + acceptance in fork notes |
| **Blocked** | Stop — fix in fork first |
| **Not ready** (gate / approval) | Stop — return upstream |

---

## 2. Approved scope translation

Translate `CLIENT-SCOPE-APPROVAL.md` + proposal ([`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md)) into explicit build instructions.

### Build list (v1 — implement)

| Page / route | Purpose | Sections / modules | Content owner | Assets | Metadata / OG | Contact / CTA | Verification notes |
| ------------ | ------- | ------------------ | ------------- | ------ | ------------- | --------------- | ------------------ |
| `/` | | recipe + slots | | | | | |
| `/about` | | | | | | | |
| `/services` | | services module | | | | | |
| `/services/[slug]` | | | | | | | |
| `/gallery` | | gallery | | | | | |
| `/faq` | | faq | | | | | |
| `/testimonials` | | testimonials | | | | | |
| `/team` | | team | | | | | |
| `/contact` | | contact | | | | Outcome 1/2/3 | |
| `/privacy` | | | | | | | |
| `/terms` | | | | | | | |
| Other (approved) | | | | | | | |

### Non-build list (do not implement in v1)

| Item | Classification |
| ---- | -------------- |
| | Excluded \| Deferred \| Future phase \| Gated — separate scope \| CR-only |
| | |

Recipe direction: primary + borrowed sections (§8). Provider contact only if Outcome 3 approved.

---

## 3. Client Fork Identity

Capture once per project (update on major scope changes):

| Field | Value |
| ----- | ----- |
| Client / business name | |
| Fork path / repo | |
| AtlasFront source commit at copy | |
| Current fork commit (if tracking) | |
| Selected recipe | `serviceBusiness` \| `studioPortfolio` \| `localBusiness` \| `productBrand` \| `landingPage` \| `personalBrand` |
| Routes in v1 | |
| Feature modules in v1 | services, gallery, faq, testimonials, team, contact |
| Excluded modules/routes | |
| Primary site goal | |
| Primary CTA | |
| Preview target | |
| Launch target / date | |

---

## 4. Implementation Sprint Plan

Not every lane is required. Mark each:

| Lane | Status | Notes |
| ---- | ------ | ----- |
| Content replacement | Needed now \| Needed later \| Not needed \| Blocked \| Future phase | |
| Recipe / homepage customization | | |
| Page / route customization | | |
| Feature-module content | | |
| Asset / visual branding | | |
| Gallery / media | | |
| Contact outcome (provider if Outcome 3) | | |
| QA / preview refresh | | |
| Launch readiness | | |
| Deploy prep | | |

**Order hint:** content + recipe often first; assets + visual QA before launch; contact provider sprint **only** if Outcome 3.

---

## 5. Content Implementation Plan

| Area | Ready | Missing | Owner | Preview OK? | Launch-blocking? |
| ---- | ----- | ------- | ----- | ----------- | ---------------- |
| Homepage / recipe | | | | | |
| About | | | | | |
| Services + details | | | | | |
| Gallery copy | | | | | |
| FAQ | | | | | |
| Testimonials | | | | | Permission? |
| Team | | | | | |
| Contact | | | | | |
| Metadata / SEO | | | | | |
| Privacy / terms | | | | | |

**Replace** starter/reference copy — do not launch AtlasFront demo language. Temporary copy must be labeled in fork notes.

---

## 6. Asset / Visual Implementation Plan

Per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md):

| Asset | State | Preview OK? | Launch-blocking? | Yellow accepted? |
| ----- | ----- | ----------- | ---------------- | ---------------- |
| Logo / text brand | | | | |
| Favicon | | | | |
| OG / social | | | | |
| Gallery images | | | | |
| Other imagery | | | | |
| Brand colors / tokens | | | | |
| Typography | | | | |

Overall visual readiness: **Local Client Preview** \| **Public Launch Candidate**

---

## 7. Visual Differentiation / No-Clone Check

Populate from [`client-style-direction-intake.md`](client-style-direction-intake.md) §9 translation if not already in kickoff notes.

| Question | Answer |
| -------- | ------ |
| Intended visual direction (calm, bold, luxury, local, etc.) | |
| Brand personality / industry notes | |
| Reference sites (positioning only — no copying) | |
| Section order vs base recipe | |
| Hero / CTA / gallery presentation differences | |
| Typography, color, image treatment | |
| Borrowed sections from other recipes? (which, why) | |
| What must change before launch if still looks like starter? | |

**Borrowed recipe elements:** Allowed when intentional — document in handoff. Not “component soup.” Config recipe switcher remains **future-only**.

---

## 8. Recipe / Section Composition Plan

| Item | Value |
| ---- | ----- |
| Primary recipe | |
| Borrowed sections (if any) | |
| Why borrowed | |
| Client-specific vs framework candidate | |
| Routes included | |
| Routes excluded | |
| Manual adoption only | Yes — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |

---

## 9. Feature Module Implementation Plan

| Module | In v1? | Content | Preview | Launch | Blockers |
| ------ | ------ | ------- | ------- | ------ | -------- |
| services | | | | | |
| gallery | | | | | [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| faq | | | | | |
| testimonials | | | | | |
| team | | | | | |
| contact | | | | | Outcome 1/2/3 |

Custom behavior beyond current module → **separate scope** or **future phase** (not silent v1 creep).

---

## 10. Contact Outcome Implementation Plan

| Outcome | Selected? | Implementation |
| ------- | ----------- | -------------- |
| **1 — Stub honest** | | 501 OK for preview; **not** silent public-launch success path |
| **2 — Alternate path** | | Mailto/tel/social/external primary; form honest |
| **3 — Provider required** | | **Separate sprint** in client fork — [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) after gate |

Do **not** start provider work without Outcome 3 sign-off and pre-implementation checklist in [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

**Default:** AtlasFront main has **no** provider-backed form delivery — POST may return **501** `CONTACT_DELIVERY_NOT_CONFIGURED` when honest (Outcomes 1–2).

---

## 11. Gated-Work / Out-Of-Scope (v1)

Per [`gated-work-registry.md`](gated-work-registry.md) — record what implementation **must not** build:

| Category | v1 status | Notes |
| -------- | --------- | ----- |
| CMS / admin / backoffice | Excluded \| Future \| Separate scope | |
| Ecommerce / cart / checkout / Stripe | | |
| Booking / client portal | | |
| Provider contact (if not Outcome 3) | | |
| Automation / generator / CLI / package extraction | | |
| Visual builder / drag-and-drop | | |
| Road Repave execution | Gated | |

If client requests any row as normal v1 work → **stop** and re-scope via proposal/approval.

---

## 12. Back Office / Admin / CMS / Ecommerce Requests (detail)

| Request | Classification |
| ------- | -------------- |
| Admin / backoffice | Not requested \| v1 (needs auth) \| Future \| Out of scope \| Needs discovery |
| CMS | |
| Ecommerce / cart / checkout | |
| Stripe / payments | |
| Booking | |
| Customer accounts / portal | |
| Self-managed gallery/media | |
| Analytics dashboard | |
| Inventory / orders | |

**v1 public site scope** must not silently include these. If **Requested for v1**, flag **separate scope** + explicit authorization — not this handoff template alone.

---

## 13. Missing Inputs / Yellow Assumptions

| Input | Status | Blocks implementation? | Yellow accepted? | Owner | Track in |
| ----- | ------ | ---------------------- | ---------------- | ----- | -------- |
| | Missing \| Partial \| Ready | Yes / No | Yes / No | | Sprint report / CR |

- **Blocks implementation** — do not start lane until resolved or re-scoped.
- **Yellow** — may proceed with documented assumption; note in each [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md).
- **Deferred to future phase** — non-build list only.

---

## 14. Launch Blockers / Preview Limitations

| Type | Item | Owner | Target date |
| ---- | ---- | ----- | ----------- |
| **Launch blocker** | | | |
| **Preview limitation** (documented OK for internal review) | | | |
| **Yellow acceptance** (written) | | | |
| Pending client decision | | | |

**Preview limitation** ≠ **launch blocker** unless client treats it as such at go-live.

---

## 15. Explicit V1 Non-Goals

Record agreed exclusions (future-scoped, not impossible forever):

- Ecommerce, cart, checkout, Stripe
- CMS, admin, backoffice
- Booking, accounts, client portal
- Blog / newsletter in Core
- Provider-backed contact (unless Outcome 3 scoped)
- Gallery lightbox / filters / upload
- Runtime content validation
- Config-selected recipe switching
- Core/framework refactors from client fork
- Package extraction, generator, CLI
- Visual builder / Wix-style editor
- Road Repave execution

---

## 16. Verification / Report-Back (per implementation sprint)

Run in **client fork** during/after each implementation sprint:

```bash
git status
pnpm lint
pnpm typecheck
pnpm build
```

Route smoke on **approved pages/modules** from §2 build list (manual — same as dry-run; no new automation).

After **each** sprint, fill [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) in the fork (`docs/sprint-reports/SPRINT-###.md`).

**Minimum checklist** (full detail in sprint report template):

| Item | Included? |
| ---- | --------- |
| Sprint context + starting/ending commit | |
| Summary of changes | |
| Files changed + client vs framework candidate | |
| Routes / route smoke | |
| Content / asset / contact status | |
| Change requests ([`client-change-request-workflow.md`](client-change-request-workflow.md)) | |
| Preview limitations vs launch blockers | |
| No-clone / visual differentiation | |
| `pnpm lint` / `typecheck` / `build` | |
| Scope control + commit/push | |
| **One** recommended next step | |

Use [`sprint-decision-checklist.md`](sprint-decision-checklist.md) before porting patterns to AtlasFront main.

---

## 17. Stop Conditions

### Before starting implementation

**Do not fill handoff or start sprints** if:

| Condition | Action |
| --------- | ------ |
| Dry-run **Blocked** or **Not ready** | Return to dry-run / gate / approval |
| No `CLIENT-SCOPE-APPROVAL` or proposal ref | Approval workflow |
| Fork path unclear | Dry-run §2 |
| Handoff would be committed to AtlasFront main | Private fork only |
| Contact outcome unresolved | Contact gate |
| Gated work treated as normal v1 | Re-scope |
| No-clone / style unresolved | Style intake |
| Missing inputs block build with no Yellow | Resolve or defer |
| Clone/copy of competitor site requested | Re-scope |
| Work outside approved scope | Change request or proposal |
| Pricing/legal/SLA needed before work | Business process — not this template |

### During implementation — pause and return to planning if:

- Client goal or recipe changes materially
- Contact outcome changes to **3** without provider sprint planned
- Client requests ecommerce/admin/CMS/booking without re-scope
- Unlogged post-approval change requests — use [`client-change-request-workflow.md`](client-change-request-workflow.md)
- Required content or assets missing with no owner/date
- Site still reads as starter clone near launch deadline
- Lint/typecheck/build fails
- Work belongs in AtlasFront Core (not one-off client hack)
- Scope exceeds v1 non-goals

---

## 18. Handoff to implementation sprint

When handoff is complete in fork `docs/CLIENT-IMPLEMENTATION-HANDOFF.md`, start **one** lane with:

| Field | Value |
| ----- | ----- |
| Sprint title / lane | e.g. content pass, homepage recipe |
| Fork path / branch | |
| Dry-run result | |
| Approved scope refs | |
| Build list (from §2) | |
| Non-build list (from §2) | |
| Contact outcome | |
| Gated-work summary | |
| No-clone / style summary | |
| Content / asset readiness | |
| Yellow / missing inputs | |
| Verification plan | §16 commands + routes |
| Report-back | `docs/sprint-reports/SPRINT-###.md` |

Preview: after sprint produces previewable output → [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) (not before).

---

## Fillable Handoff Record

Copy into **client fork** `docs/CLIENT-IMPLEMENTATION-HANDOFF.md` only:

```markdown
# Client Implementation Handoff

- **Date:**
- **Client:**
- **Fork:**
- **Branch:**
- **AtlasFront source commit:**
- **Dry-run result + date:**
- **Scope approval ref:**

## Build / non-build
- **Build list:** (routes/pages/modules)
- **Non-build / gated / deferred:**

## Identity
- **Recipe:**
- **Routes / modules:**
- **Goal / primary CTA:**
- **Launch target:**

## Visual differentiation
- **Direction:**
- **Must change before launch (no-clone):**

## Plans
| Lane | Status |
| ---- | ------ |
| Content | |
| Assets / visual | |
| Gallery | |
| Contact | |
| QA / launch | |

## Contact outcome
- **Outcome:** (1 | 2 | 3)
- **Implementation note:**

## Yellow / missing inputs
- 

## Blockers / limitations
- **Launch blockers:**
- **Preview limitations:**

## V1 non-goals
- 

## First implementation sprint
- **Title:**
- **Verification plan:**
- **Rationale:**
```

---

## After Handoff

1. Execute **one** approved implementation sprint lane at a time in the **client fork**
2. Report back per §16
3. Re-run [`local-preview-checklist.md`](local-preview-checklist.md) and [`visual-qa-checklist.md`](visual-qa-checklist.md) when visuals change
4. Before public launch: [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) → [`first-deploy-checklist.md`](first-deploy-checklist.md)

---

*Client implementation handoff template version: Sprint 095. Evidence: [`real-client-implementation-handoff-final-review-report.md`](real-client-implementation-handoff-final-review-report.md).*
