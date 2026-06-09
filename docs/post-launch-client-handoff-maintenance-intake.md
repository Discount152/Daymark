# Post-Launch Client Handoff And Maintenance Intake

After go-live: record **what launched**, what **limitations and future work** remain, and how **ongoing updates** are submitted — without scope drift or fake support contracts.

Related: [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md), [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md), [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md), [`future-phase-request-tracking-polish-report.md`](future-phase-request-tracking-polish-report.md), [`known-limitation-follow-up-tracking-polish-report.md`](known-limitation-follow-up-tracking-polish-report.md), [`maintenance-request-workflow-refinement-report.md`](maintenance-request-workflow-refinement-report.md), [`maintenance-sprint-template-reporting-polish-report.md`](maintenance-sprint-template-reporting-polish-report.md), [`gated-work-registry.md`](gated-work-registry.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`post-launch-client-handoff-maintenance-intake-polish-report.md`](post-launch-client-handoff-maintenance-intake-polish-report.md).

Sprint 077 — handoff + intake; Sprint 081 — MNT workflow; Sprint 082 — plan/report; Sprint 083 — §32; Sprint 084 — §33; Sprint 085 — §34 upstream; Sprint 086 — §35 framework candidates. No maintenance work, deploy, pricing, legal, or SLA language in these docs.

---

## Mandatory Distinction

```txt
launch sign-off / go-live ≠ post-launch handoff ≠ ongoing maintenance intake ≠ scope change request
```

| Stage | Meaning |
| ----- | ------- |
| **Launch sign-off / go-live** | Site approved and ready to go public ([`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md)) |
| **Post-launch handoff** | One-time snapshot of **what actually went live** |
| **Maintenance intake** | Future updates, fixes, and client requests **after** launch |
| **Scope change request** | Changes that alter approved v1 scope ([`client-change-request-workflow.md`](client-change-request-workflow.md)) |

**Launch is not maintenance.** Filled records stay in the **client fork** or private PM — **not** AtlasFront main.

---

## Client Fork Record Ladder (Do Not Merge)

| Workflow stage | Client fork / private record |
| -------------- | ---------------------------- |
| Scope approval before build | `docs/CLIENT-SCOPE-APPROVAL.md` |
| Launch sign-off | `docs/CLIENT-LAUNCH-SIGNOFF.md` |
| Go-live decision | `docs/CLIENT-GO-LIVE-DECISION.md` |
| **Post-launch handoff** | `docs/CLIENT-POST-LAUNCH-HANDOFF.md` |
| **Ongoing maintenance / updates** | `docs/CLIENT-MAINTENANCE-REQUESTS.md` |
| Scope-changing requests | `docs/CLIENT-CHANGE-REQUESTS.md` |
| Preview feedback | Per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) |
| QA findings / launch blockers | `CLIENT-QA-FINDINGS.md` / `CLIENT-LAUNCH-BLOCKERS.md` per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) |

Optional per request: `docs/maintenance-requests/MNT-###.md`.

---

## Yellow Vs Post-Launch Update

| Label | Meaning |
| ----- | ------- |
| **Yellow accepted at launch** | Known limitation **explicitly accepted** for launch (written; often in `CLIENT-LAUNCH-BLOCKERS.md` + launch sign-off) |
| **Needs post-launch update** | **Planned follow-up** after handoff — may address a Yellow item or be separate improvement |

These labels are **not identical**. Full lifecycle (statuses, routing to MNT/CR/future phase, closeout): **§32 Known Limitation Follow-Up Tracking**.

---

## 1. Purpose And Audience

**Audience:** Client + developer/delivery lead after production deploy.

**Share with the client:**

> Post-launch handoff confirms what went live, what limitations or future items remain, what you should keep track of, and how to submit future update requests.

**Not:** Legal support obligations, paid maintenance terms, response-time guarantees, or pricing.

**Developer rules:**

- Complete handoff **once** (or on major relaunch) in `CLIENT-POST-LAUNCH-HANDOFF.md`.
- Route routine post-launch work through `CLIENT-MAINTENANCE-REQUESTS.md`.
- Route scope changes through change requests — do not blur with maintenance.

---

## 2. Post-Launch Handoff Record Template

**One-time snapshot** in client fork: `docs/CLIENT-POST-LAUNCH-HANDOFF.md`.

```markdown
# Post-Launch Handoff

- **Client / business:**
- **Client fork / repo:**
- **Launch / go-live date:**
- **Launch candidate commit:**
- **Deployed commit (if known):**
- **Production URL:**
- **Launch sign-off ref:** CLIENT-LAUNCH-SIGNOFF.md
- **Go-live decision ref:** CLIENT-GO-LIVE-DECISION.md
- **Handoff completed by / date:**

## Delivered at launch
- **Site goal:**
- **Scope approval ref:** CLIENT-SCOPE-APPROVAL.md
- **Primary recipe:**
- **Modules live:**
- **Pages/routes live:**
- **Routes excluded:**
- **V1 non-goals still excluded:**

## Contact at launch
- **Outcome:** 1 / 2 / 3
- **Behavior summary:**
- **Limitations:**

## Content / assets / identity (summary)
- **Content state:** (see §6–§8 tables in workflow)
- **Asset/visual state:**
- **No-clone confirmation:**

## Limitations & future
- **Yellow acceptances:** (list or none)
- **Post-launch follow-ups:**
- **Future-phase table:** (list or none)

## Responsibilities
- **Client after launch:**
- **Build after launch:**
- **Maintenance request path:** CLIENT-MAINTENANCE-REQUESTS.md

## Post-launch checks
- **Checklist used:** client-launch-readiness-checklist.md § Post-Launch
- **Results summary:** (copy/summarize here — checklist owns operational ticks)

## Next follow-up
- **Recommended:**
```

No legal signature, pricing, or invoice fields.

---

## 3. Delivered Scope Summary

Summarize from scope approval, handoff, sprint reports, and launch sign-off:

- Site goal delivered  
- Approved scope version  
- Live pages/routes, sections, modules  
- Primary recipe + borrowed patterns  
- Intentionally excluded pages/features  
- v1 non-goals still excluded  

Helps future maintainers know what **actually** launched.

---

## 4. Launched Routes / Pages / Modules Summary

List what is **live** (in-scope only):

`/`, `/about`, `/services`, `/services/[slug]`, `/gallery`, `/faq`, `/testimonials`, `/team`, `/contact`, `/privacy`, `/terms`, recipe-specific sections, excluded routes.

**Post-launch smoke (manual):** Pass / Partial / Fail / Not run — homepage, key routes, 404 on invalid slug. No automated tooling.

---

## 5. Contact Behavior At Launch

Outcomes per [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md):

| Outcome | At launch |
| ------- | --------- |
| **1** | Honest stub/limitation — document; no misleading success |
| **2** | Approved phone/email/social/external path |
| **3** | Only if provider separately scoped **and** implemented |

Post-launch contact **changes** → maintenance request; outcome change → change request + contact gate.

---

## 6. Content State At Launch

Per area classify:

```txt
Final at launch | Yellow accepted | Needs post-launch update | Future phase | Not included
```

Areas: homepage, about, services, details, gallery copy, FAQ, testimonials, team, contact, metadata, privacy/terms.

---

## 7. Asset / Visual State At Launch

Per asset classify:

```txt
Public Launch Candidate | Yellow accepted | Needs post-launch follow-up | Future phase | Not included
```

Areas: logo, favicon, OG, gallery, imagery, colors, fonts, tokens, visual QA, licensing.

Readiness states: [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md).

---

## 8. No-Clone / Custom Identity Confirmation

**Rule:** Same framework quality system. Different client visual identity.

Record: differences from starter; brand visible; key copy/asset/section choices; remaining visual limits; post-launch visual follow-up if any.

---

## 9. Known Limitations At Launch (snapshot)

**One-time launch snapshot** in `CLIENT-POST-LAUNCH-HANDOFF.md` — copy rows from launch sign-off / blocker log. **After launch**, track and route items in **§32** (not only this table).

Classify each row at handoff:

```txt
Yellow accepted at launch | Post-launch follow-up needed | Future phase | Not included | Resolved before launch
```

Minimum snapshot fields: limitation, why it launched, who accepted, follow-up owner, visitor impact. Use **reference-first** IDs (handoff row, LB/QA ref) — no required `KL-###` format in Sprint 083.

Examples: temp favicon, partial gallery, pending OG, Outcome 2 contact path — **no legal contract language**.

---

## 10. Future-Phase Items (launch snapshot)

**One-time / launch handoff snapshot** in `CLIENT-POST-LAUNCH-HANDOFF.md` — copy rows from proposal §14, scope non-goals, QA “future phase” deferrals, and launch sign-off acknowledgments. **After launch**, track and route items in **§33** (not only this table).

Examples deferred at launch: CMS, admin, ecommerce, booking, portal, provider form, gallery lightbox, blog, motion, extra pages, automation.

Minimum snapshot fields: request summary, why deferred, blocks launch? (Y/N), who acknowledged. Use **reference-first** IDs (handoff §10 row, LB/QA ref, proposal line) — **no required `FP-###`** in Sprint 084.

```txt
Future phase at launch ≠ approved for current work.
Future phase at launch ≠ forgotten after handoff.
```

**Canonical post-launch lifecycle:** **§33 Future-Phase Request Tracking**.

---

## 11. Client Responsibilities After Launch

Examples: review live site; report broken links; supply future copy/images; approve contact changes; maintain domain/DNS/provider access; external legal review of privacy/terms; prioritize future phases; submit requests via `CLIENT-MAINTENANCE-REQUESTS.md`.

**Not** legal obligations or SLA commitments.

---

## 12. Developer / Build Responsibilities After Launch

Examples: complete handoff record; document limitations; run agreed post-launch checks; classify requests; route urgent vs normal; maintain fork history; recommend next sprint; keep private records out of AtlasFront main.

**Does not** define paid support, response times, or maintenance contracts.

---

## 13. Post-Launch Check Summary

1. Run operational checks in [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) § **Post-Launch Checks**.  
2. **Copy or summarize results** into `CLIENT-POST-LAUNCH-HANDOFF.md` — do not duplicate the full checklist here.

Typical checks: production homepage, key routes, contact as approved, nav/footer, responsive spot-check, no starter/demo copy, sitemap/robots if relevant, Yellow items still documented.

No deployment automation or automated monitoring.

---

## 14. Maintenance Request Purpose

A **maintenance request** is a post-launch ask for an update, correction, follow-up, fix, or review after the site is live.

A maintenance request is **not** automatically:

- a scope expansion or new phase,
- a framework/Core change in AtlasFront main,
- an emergency with legal/SLA meaning,
- a support contract or priced estimate,
- approval to build CMS/admin/ecommerce/booking/provider systems.

**Guardrails:** [`gated-work-registry.md`](gated-work-registry.md) — repeat only items relevant to the request.

---

## 15. Maintenance Request Record / Log

| Record | Use |
| ------ | --- |
| **`docs/CLIENT-MAINTENANCE-REQUESTS.md`** | Ongoing append log in **client fork** |
| **`docs/maintenance-requests/MNT-###.md`** | Optional one file per request when the log row is not enough |

| Rule | Detail |
| ---- | ------ |
| **Filled records** | Client fork or private PM only — **never** AtlasFront main |
| **`MNT-###`** | Post-launch maintenance/update IDs only |
| **`CR-###` / `CLIENT-CHANGE-REQUESTS.md`** | Scope-changing requests — [`client-change-request-workflow.md`](client-change-request-workflow.md) |
| **Do not merge** | Maintenance log into launch sign-off, go-live, or scope approval records |

**No separate `docs/maintenance-request-workflow.md`** — this section is the durable workflow (Sprint 081); avoids a fourth post-launch doc surface.

---

## 16. Maintenance Request Intake Fields

Copy into the log or `MNT-###` file:

```markdown
## Maintenance Request — MNT-### — [title]

- **Request ID:** MNT-###
- **Client / business:**
- **Requested by:**
- **Date requested:**
- **Title:**
- **Description (client language):**
- **Affected page/route:**
- **Affected section/module:**
- **Affected area:** content / asset / contact / style / functionality / build
- **Request type:** (see §17)
- **Priority / urgency:** (see §19)
- **Status:** (see §18)
- **Decision:** accepted / deferred / rejected / → CR / future phase / discovery
- **Owner:**
- **Related Yellow acceptance:** (ID or handoff §9 reference)
- **Related change request:** CR-### if converted
- **Related future-phase item:** (§33 / handoff §10 row ref)
- **Related maintenance sprint:** SPRINT-### or report filename
- **Date resolved / deferred / rejected:**
```

**Do not add:** pricing, cost, legal contract, SLA, or response-time fields.

---

## 17. Maintenance Request Types And Routing

| Type | Route | Next action |
| ---- | ----- | ----------- |
| **Small content update** | Normal maintenance sprint | Classify → plan → implement in fork |
| **Asset/image update** | Maintenance sprint; client supplies assets | Verify asset rights/size per asset docs |
| **Contact/hours/business info** | Maintenance if same outcome; **→ CR** if Outcome 1/2/3 changes | See contact launch gate |
| **Bug/regression report** | Urgent if live-critical (§20); else normal | Capture expected/actual; verify after fix (§24) |
| **QA follow-up** | Link `CLIENT-QA-FINDINGS.md` | May be urgent if launch-related regression |
| **Yellow acceptance follow-up** | Planned MNT; may close Yellow (§23) | Reference launch sign-off / handoff §9 |
| **Future-phase request** | **§33** register (from handoff §10 snapshot); **not** current maintenance unless reclassified or **CR** | Log in §33; discovery before commitment — see §22 |
| **Scope expansion** | **→ Change request** (§21) | Do not implement as silent MNT |
| **Provider/service change** | Future phase / discovery / **→ CR** | Provider not in Core by default — registry §4 |
| **Framework/Core candidate** | Log; backlog via sprint checklist | Client fix stays in fork unless framework sprint authorized |
| **Not included / rejected** | Document reason in log | Status → Rejected |
| **Needs separate discovery** | Pause implementation | Meeting before estimate or scope |

---

## 18. Request Statuses

| Status | Meaning | What happens next |
| ------ | ------- | ----------------- |
| **New** | Logged; not triaged | Classify §17; set priority §19 |
| **Needs clarification** | Unclear ask | Ask client; update record |
| **Accepted for maintenance** | In scope; normal priority | Queue maintenance sprint §27 |
| **Accepted for urgent fix** | Live issue; triage first | Implement/verify before normal queue |
| **Accepted for later maintenance sprint** | Valid; not this sprint | Keep in log; plan next sprint |
| **Converted to change request** | Scope changed | Open CR-###; close or link MNT |
| **Deferred to future phase** | Post-v1 / gated platform | Open or update **§33** register (handoff §10 or source ref); not current work |
| **Rejected / not included** | Out of scope or declined | Record reason |
| **Needs separate discovery** | Too large/unclear | Pause; discovery meeting |
| **Client input needed** | Blocked on assets/copy/approval | List in sprint report §12e |
| **Blocked** | Access/credentials/gate | Resolve blocker or escalate |
| **Resolved** | Fix shipped; verified | Update Yellow/future tables if needed |
| **Closed** | No further action | Archive note in log |

---

## 19. Priority / Urgency Model

**Classification only** — not SLA, response-time guarantee, or maintenance contract language.

| Priority | Meaning |
| -------- | ------- |
| **Urgent live fix** | Live site has a practical problem to triage before normal updates (§20) |
| **Normal maintenance** | Approved post-launch update within existing scope |
| **Later maintenance** | Accepted but scheduled for a future maintenance sprint |
| **Future phase** | Not current maintenance scope |
| **Rejected / not included** | Will not be done (or not now) |

Urgent items should still get an **`MNT-###`** ID even if handled immediately.

---

## 20. Routine Update Vs Urgent Fix

| Routine (normal maintenance) | Urgent live fix |
| ---------------------------- | --------------- |
| Copy change, FAQ/service wording | Live contact path broken |
| Image swap, testimonial add | Wrong phone/email on public site |
| Hours/business info (same behavior) | Critical route broken |
| Metadata/SEO tweak | Severe layout break on key pages |
| Minor visual polish inside scope | Build/deploy regression on production |
| Yellow follow-up when not live-critical | Primary CTA unusable |
| | Serious accessibility/usability on primary flows |

**Urgent** means operational triage priority — **not** a legal or support-SLA term.

---

## 21. Maintenance Request Vs Change Request

**Stay MNT** when the request:

- Updates existing approved content or assets,
- Fixes a bug/regression inside approved scope,
- Follows up on a Yellow accepted limitation,
- Updates business/contact info **without** changing contact outcome,
- Does not add pages, modules, or gated platform behavior.

**Convert or route to CR** ([`client-change-request-workflow.md`](client-change-request-workflow.md)) when the request:

- Adds a page/route or module/feature,
- Changes contact **outcome** (Outcome 1/2/3),
- Adds provider implementation, CMS, admin, ecommerce, booking, or client portal,
- Changes visual direction or site goal materially,
- Requires AtlasFront Core changes in main,
- Turns a future-phase item into current work without approval.

Log the conversion: MNT status **Converted to change request** + new **CR-###**.

---

## 22. Maintenance Request Vs Future-Phase Request

**Boundary only** — full post-launch lifecycle: **§33**.

**MNT** handles **approved** post-launch maintenance/update work inside existing scope. **Future-phase** captures work that is **not** current maintenance scope.

| Rule | Detail |
| ---- | ------ |
| Do not call it MNT if | Discovery unclear, gated platform (CMS/admin/ecommerce/booking/portal/provider), new features/modules/pages, or major scope expansion |
| Future phase ≠ approved now | Snapshot in handoff §10; ongoing tracking in **§33** |
| Wrong bucket | If routine maintenance was misfiled as future-phase → **Reclassified as MNT** in §33 with note — do not silently ship gated/future work as maintenance |
| May need discovery | §33 status **Needs discovery** |
| Operation-critical gated ask | **CR** + explicit authorization — not silent MNT |

**Future-phase examples** (not current maintenance unless reclassified or **CR** + approval): CMS/admin/backoffice, ecommerce, booking, client portal, provider-backed contact, advanced gallery, blog/news, major new page groups, motion, new integrations, client self-editing.

---

## 23. Provider / CMS / Admin / Ecommerce / Booking Requests

Per [`gated-work-registry.md`](gated-work-registry.md) — these systems are **not** in AtlasFront Core by default.

| Classification | When to use |
| -------------- | ----------- |
| **Future phase** | Client wants capability later |
| **Needs separate discovery** | Size/impact unknown |
| **Converted to change request** | Client wants it in current scope |
| **Not included / rejected** | Out of agreement or v1 |
| **Explicitly authorized separate scope** | User/Bronson authorized a dedicated sprint |

Do **not** imply CMS/ecommerce/provider exists because the site is live.

---

## 24. Yellow Acceptance Follow-Up

**Canonical lifecycle:** **§32 Known Limitation Follow-Up Tracking** — routing, statuses, MNT/CR/future phase, closeout.

Yellow items from launch are copied into the handoff §9 snapshot, then managed in the §32 register after go-live.

---

## 25. Bug / Regression Handling

A **bug or regression** may create a **known limitation**, go directly to **urgent `MNT-###`**, or behave like a **launch/blocker-style** issue by impact — **not every bug was Yellow-accepted at launch**. Do not mash Yellow, blocker, bug, and MNT language; use §32 when the item becomes a tracked limitation.

For **Bug/regression report** type, record:

| Field | Purpose |
| ----- | ------- |
| Expected behavior | What should happen |
| Actual behavior | What happens now |
| Affected route/page/module | Scope of fix |
| Primary CTA/contact impact | Urgent vs normal |
| Severity | Team judgment — not SLA |
| Client input needed? | Assets, copy, repro steps |
| Verification after fix | lint/typecheck/build + route smoke |

Do not implement fixes in AtlasFront main during workflow-only sprints.

---

## 26. Framework / Core Candidate Handling

**Canonical capture workflow:** [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md). **Post-launch pointer:** §35.

A maintenance request may **signal** a framework candidate when patterns repeat (2+ forks/MNTs, QA class, doc gap, fork/upstream friction). **One MNT ≠ automatic Core.** Log in §12e; promote via backlog + sprint checklist only.

---

## 27. Maintenance Sprint Planning Handoff

**Ready for a maintenance sprint** when:

- Request classified (§17) and status accepted (§18),
- Owner assigned,
- Affected routes/modules known,
- Scope approved (not unresolved CR/future-phase),
- Required client input available or listed as pending,
- Priority clear (§19),
- Verification expectations defined (lint/typecheck/build + route smoke).

**Not ready** when:

- Unclear ask, missing client input, needs discovery,
- Scope expansion unresolved,
- Belongs to future phase or gated platform without CR,
- Would require Core/main work without framework sprint,
- Stop conditions (§29) apply.

### Plan → report split

| Phase | When | Where |
| ----- | ---- | ----- |
| **Maintenance sprint plan** | **Before** work starts | Client fork / private PM notes — copy §27a below |
| **Maintenance sprint report** | **After** work completes | [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12e (or maintenance-only path §12e intro) |

Do not start fork implementation without a written plan when scope spans multiple MNTs, urgent fixes, or unclear boundaries.

---

## 27a. Maintenance Sprint Plan Template

Copy into the **client fork** (or private PM) **before** the maintenance sprint. Not in AtlasFront main.

```markdown
# Maintenance Sprint Plan — [sprint title]

- **Client fork / project reference:**
- **Branch name (if relevant):**
- **Related MNT-### IDs:**
- **Related CR-### IDs (if any):**
- **Request classification summary:** (types from §17 — urgent / normal / multi-MNT per §27b)
- **Approved maintenance scope:**
- **Out-of-scope items:**
- **Affected pages/routes/modules:**
- **Expected files/areas:** (content, config, public assets, components)
- **Required client inputs:** (copy, assets, approvals — or “pending: …”)
- **Known limitations addressed this sprint:** (§32 refs — resolved / in progress)
- **Known limitations still open after sprint:** (§32 refs)
- **Yellow acceptances being followed up:** (handoff §9 / LB ref)
- **Client input needed for limitations:** (pending list)
- **Future-phase items addressed this sprint:** (§33 refs — promoted / reclassified / closed)
- **Future-phase items still open:** (§33 refs)
- **Future-phase items converted to CR:** (CR-### per §33)
- **Future-phase items reclassified as MNT:** (MNT-### — miscategorized only)
- **Client input needed for future-phase items:** (pending list)
- **Framework/Core candidate logged:** (backlog note — not silent Core)
- **Upstream update this sprint?** (Y/N — if Y: AtlasFront source commit, method, §34)
- **Upstream conflicts resolved:** (file list or none)
- **Related limitation → MNT links:** (MNT-### per §32)
- **Verification plan:** lint / typecheck / build + manual route/content checks (§12e)
- **Commit/push expectation:** fork commits; push when client/process allows
- **Report-back expectation:** §12e after sprint (maintenance-only path if small scope)
- **Stop conditions triggered?** (§30 — if yes, pause)
```

No pricing, cost, legal contract, or SLA/response-time fields.

---

## 27b. Urgent, Normal, And Multi-MNT Maintenance Sprints

**Urgent** is a **practical classification only** — not a support SLA or guaranteed response time.

### Urgent fix sprint

Use when priority is **Urgent live fix** (§19) — e.g. live contact path broken, wrong public phone/email, critical route broken, severe layout break, primary CTA unusable, serious usability on primary flows, deploy regression.

| Rule | Detail |
| ---- | ------ |
| Plan | May be short (often single `MNT-###`) but still recorded |
| Queue | Triage before normal maintenance backlog |
| Report | Full §12e verification; document what was fixed |

### Normal maintenance sprint

Use for **Normal maintenance** / **Later maintenance** priority — copy, images, FAQ, testimonials, hours/contact within same outcome, metadata, minor polish, non-critical Yellow follow-up.

| Rule | Detail |
| ---- | ------ |
| Scope | Explicit approved scope — no silent new features |
| Report | Standard §12e; do not skip verification for “small” edits |

### Multi-request maintenance sprint

**OK to group** `MNT-###` when:

- Requests are small and related (same area or same content pass),
- Combined scope stays clear,
- No unresolved CR, future-phase, or gated platform work is bundled in,
- Verification remains manageable in one sprint.

**Do not group** when:

- One request is **urgent** — handle urgent first (separate sprint or first in plan with explicit order),
- One request is scope-changing → **CR** first,
- One request needs **separate discovery**,
- Grouping hides complexity or mixes gated provider/CMS/ecommerce/booking work,
- One request would require AtlasFront Core without authorization.

---

## 28. Maintenance Sprint Reporting Handoff

Use [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) **§12e** — no separate maintenance report doc.

**After work:** fill §12e in the client fork. For very small sprints, use the **maintenance-only report path** described in the template (minimal header + §12e) — not every launch-era section.

Reporting must support **MNT / CR / future-phase** boundaries (see template §12e):

| Outcome | Report shows |
| ------- | ------------ |
| MNT completed as maintenance | MNT ID → **Resolved** / **Closed** |
| MNT converted to CR | MNT → **Converted to change request** + **CR-###** |
| MNT deferred to future phase | Status + **§33** register updated (handoff §10 ref) |
| MNT rejected / not included | Reason in log |
| Framework/Core candidate | Logged in §12e — **not** implemented in Core unless authorized |

Do not blur **MNT** (routine post-launch) with **CR** (scope change).

---

## 29. Post-Launch Record Placement

| Location | Content |
| -------- | ------- |
| AtlasFront `docs/` | This workflow + templates only |
| Fork `CLIENT-POST-LAUNCH-HANDOFF.md` | One-time handoff |
| Fork `CLIENT-MAINTENANCE-REQUESTS.md` | Ongoing requests |
| Fork `maintenance-requests/MNT-###.md` | Optional per-request detail |
| Private PM | Optional mirror |

Never commit filled client post-launch or maintenance details to AtlasFront main.

---

## 30. Stop Conditions

**Pause or escalate** before accepting or planning maintenance when:

- Pricing/legal/support agreement needed outside these docs,
- CMS/admin/ecommerce/booking/provider requested without scope/CR ([`gated-work-registry.md`](gated-work-registry.md)),
- Provider credentials or access unavailable,
- AtlasFront **Core** change required in main without framework sprint,
- Site goal changes materially → new phase / intake,
- Copy-another-site / no-clone conflict,
- **Urgent live fix** should be triaged before normal queue,
- Private client data would be stored in AtlasFront main,
- Request is really scope expansion disguised as a “small tweak.”

---

## 32. Known Limitation Follow-Up Tracking

**Canonical lifecycle** for limitations after launch. **Snapshot at launch:** handoff §9. **Maintenance work:** §14–§30. **No `KL-###` required** — use reference-first tracking (handoff row, LB/QA ref, `MNT-###`, `CR-###`, handoff §10 row, framework candidate note).

### Purpose — known limitation

A **known limitation** is a documented issue, incomplete item, accepted gap, deferred improvement, or client-visible constraint **known at launch or discovered after launch**.

It is **not** automatically: a bug, launch blocker, change request, emergency, future phase, support obligation, priced estimate, or legal/SLA commitment.

### Yellow acceptance

**Yellow accepted at launch** means:

- the limitation was known,
- it was **explicitly accepted** for launch or continued operation,
- it is documented (sign-off + blocker log),
- follow-up risk is understood,
- it may still need tracking after launch.

```txt
Yellow accepted at launch ≠ resolved.
Yellow accepted at launch ≠ ignored forever.
Yellow accepted at launch ≠ automatically urgent.
Yellow may → tracked limitation, MNT-###, future-phase row, or accepted-as-is.
```

### Vs launch blocker

| Concept | Meaning |
| ------- | ------- |
| **Launch blocker** | Blocks launch unless fixed or **Yellow-accepted** — [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) |
| **Known limitation** | Documented **after** a launch decision; may remain open post-launch |

A blocker becomes a tracked limitation when **Yellow-accepted**. A limitation can **become blocking again** if context changes (e.g. contact path breaks).

### Vs bug / regression

See §25. Bugs may spawn urgent MNT or a new limitation row — not every bug was Yellow at launch.

### Known limitation register (client fork)

Maintain in `CLIENT-POST-LAUNCH-HANDOFF.md` (§9 table) and/or a living **§32 register** section in the fork. **Not** in AtlasFront main.

```markdown
| Ref | Source record | Description | Page/route/module | Category | Status | Owner | Client input? | Visitor impact | Launch/post-launch impact | Related MNT | Related CR | Future-phase ref | Framework candidate | Decision | Target follow-up | Closed date |
| --- | ------------- | ----------- | ----------------- | -------- | ------ | ----- | ------------- | --------------- | ------------------------- | ----------- | ---------- | ---------------- | ------------------- | -------- | ---------------- | ----------- |
```

**Ref examples:** Handoff §9 row 2 · LB-003 · QA-2024-06-01-contact · (no new KL-### unless later proven necessary)

No pricing, legal contract, SLA, or response-time columns.

### Categories and routing

| Category | Typical route |
| -------- | ------------- |
| Content limitation | MNT or accepted-as-is |
| Asset/visual limitation | MNT; client assets |
| Contact limitation | MNT if same outcome; **CR** if outcome changes |
| Gallery/media limitation | MNT / future phase (lightbox/CMS) |
| Technical/route limitation | MNT urgent or normal |
| Accessibility/usability limitation | MNT; urgent if primary flow |
| No-clone/brand identity limitation | MNT / style clarification |
| Provider/service limitation | Future phase / discovery / **CR** |
| Future-phase limitation | Handoff §10 — not current scope |
| Framework/Core candidate | Backlog only — not silent Core |
| Not included / accepted as-is | Close with reason |

### Statuses — what happens next

| Status | Next action |
| ------ | ----------- |
| **Known / accepted** | Track; decide follow-up priority |
| **Client input needed** | List owner; block MNT until input or explicit pending plan |
| **Converted to MNT** | Open `MNT-###`; link ref |
| **In maintenance sprint** | Plan §27a; report §12e |
| **Resolved** | Verify; update §9/§32; optional QA note |
| **Deferred to future phase** | Open or update **§33** register (handoff §10 row or limitation ref) |
| **Converted to CR** | [`client-change-request-workflow.md`](client-change-request-workflow.md) |
| **Accepted as-is** | Close when no further follow-up planned |
| **Rejected / not an issue** | Document reason |
| **Blocked** | Resolve blocker (access, gate, discovery) |
| **Closed** | Archive |

### Follow-up priority (not SLA)

| Priority | Meaning |
| -------- | ------- |
| Follow up before next public update | High visibility |
| Follow up in next maintenance sprint | Normal queue |
| Track as known limitation | Monitor only |
| Defer to future phase | Not current work |
| Accepted as-is | No planned work |
| Closed | Done |

Urgent public impact → use maintenance **Urgent live fix** (§19) via `MNT-###`, not a separate SLA.

### → MNT-### (when)

Convert when: work is planned; routine maintenance scope; area known; client input available or tracked; verification definable.

**Do not** convert when: accepted-as-is; future phase; scope change (**CR**); needs discovery; gated platform without CR; too vague to plan.

### → CR (when)

When fixing would: add page/route/module; change contact outcome; add provider/CMS/admin/ecommerce/booking/portal; change visual direction or site goal; require Core in main; promote future-phase item to current work.

### → Future phase (when)

e.g. lightbox, CMS, ecommerce, booking, provider contact, major pages, motion, client self-editing — open or update **§33** register (handoff §10 row or limitation ref); not approved now. A known limitation **can** become a future-phase item; the two are **not** identical.

### Client input and owners

**Client input examples:** missing photo, hours, phone/email, copy approval, external legal review of placeholders, logo, provider decision.

| Owner label | Note |
| ----------- | ---- |
| Client | Supplies copy/assets/approval |
| Developer/build side | Implementation |
| External provider | DNS, email vendor, etc. |
| Future discovery | Not ready to plan |
| Not assigned | Triage first |

Owner = workflow tracking — **not** legal obligation or SLA.

### Closeout — when to close

**Close** when: resolved and verified; MNT completed; CR owns remainder; deferred to future phase and recorded; accepted-as-is with no planned follow-up; rejected with reason.

**Do not close** when: client input missing; verification missing; owner unclear; public impact undocumented; gated work undecided.

### Stop conditions (limitations)

Pause before advancing a limitation when: pricing/legal/SLA outside docs; gated provider/CMS/ecommerce/booking without authorization; credentials/assets missing; Core change without framework sprint; item is scope change; too vague; private data would land in AtlasFront main.

### Doc ownership (avoid duplication)

| Surface | Owns |
| ------- | ---- |
| Handoff §9 | Launch snapshot |
| **§32** | Post-launch lifecycle |
| §14–§30 | `MNT-###` workflow |
| Change request doc | Scope changes |
| Handoff §10 | Launch snapshot of deferred items |
| **§33** | Post-launch future-phase lifecycle |
| §27a / §12e | Sprint plan and report |

---

## 33. Future-Phase Request Tracking

**Canonical lifecycle** for future-phase requests after launch. **Snapshot at launch:** handoff §10. **Maintenance work:** §14–§30 (`MNT-###`). **Scope changes:** [`client-change-request-workflow.md`](client-change-request-workflow.md) (`CR-###`). **No `FP-###` required** — use reference-first tracking (handoff §10 row, §32 ref, `MNT-###`, `CR-###`, LB/QA ref, framework backlog note).

### Purpose — future-phase request

A **future-phase request** is client or team-identified work **acknowledged as not in current v1/maintenance scope** — deferred capability, gated platform, later phase, or “not now” improvement.

It is **not** automatically: routine maintenance (`MNT-###`), a change request (`CR-###`), a known limitation (§32), a launch blocker, framework/Core work in main, a priced estimate, or legal/SLA commitment.

### Vs maintenance request (MNT)

| Concept | Meaning |
| ------- | ------- |
| **MNT** | Approved post-launch update/fix **within** existing scope |
| **Future-phase** | **Not** current maintenance — log in §33; do not implement as silent MNT |

**Reclassified as MNT** only when the item was **miscategorized** (actually small content/asset/contact-with-same-outcome maintenance). Future-phase work must **not** silently ship as maintenance.

### Vs change request (CR)

| Outcome | When |
| ------- | ---- |
| **Converted to CR** | Client wants the deferred item in **current** scope-changing work |
| **New phase / re-intake** | Site goal changes materially — not a normal CR alone |
| **Deferred / tracked** | Still not current work — stay in §33 |
| **Rejected / not included** | Declined with reason |

Many promotions become **`CR-###`**; some need **new phase / intake** instead.

### Vs known limitation (§32)

| Concept | Meaning |
| ------- | ------- |
| **Known limitation** | Documented gap accepted or tracked post-launch (§32) |
| **Future-phase** | Deferred **capability or phase** — may originate from a limitation route |

When §32 status is **Deferred to future phase**, open or update the **§33** register using the handoff §10 row or limitation reference as source.

### Vs launch blocker / QA issue

Pre-launch: QA triage may defer to future-phase table — [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md). After launch, **blockers are resolved or Yellow/limitation tracked**; new “future” asks from clients log in **§33**, not as open launch blockers.

### Vs framework / Core candidate

| Concept | Meaning |
| ------- | ------- |
| **Future-phase item** | **This client’s** possible later work (client fork / handoff) |
| **Framework/Core candidate** | Reusable **AtlasFront** improvement signal — [`framework-backlog.md`](framework-backlog.md) via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) |

**One client request does not automatically become Core.** Repeated need across clients may be recorded for backlog/governance review (see §26). A row may be **both** §33 (client deferral) and a backlog **candidate note** — not the same as approving a framework sprint.

### Vs gated work

Gated lanes (CMS, ecommerce, booking, provider, automation, extraction, etc.) are **not** in Core by default — see [`gated-work-registry.md`](gated-work-registry.md) §4.

If a future-phase item involves gated work (provider, CMS/admin, ecommerce, booking, automation, extraction, generator/CLI, etc.), **stop** and route through the **gated-work registry** before planning — do not treat as routine MNT.

### Vs new phase / project

When the ask changes **primary site goal**, adds a new product line, or replatforms the engagement → **new phase / re-intake** (not only §33 deferral or a small CR). Document in §33 with decision **New phase / re-intake** and pause maintenance scope creep.

### Future-phase register (client fork)

Maintain in `CLIENT-POST-LAUNCH-HANDOFF.md` (§10 snapshot) and/or a living **§33 register** in the fork. **Not** in AtlasFront main.

```markdown
| Future-phase ID or reference | Source record | Description | Page/route/module | Category | Status | Owner | Client input? | Discovery needed? | Related MNT | Related CR | Related limitation (§32) | Framework/Core candidate | Gated registry ref | Decision | Target phase/sprint | Closed/deferred/promoted date |
| ---------------------------- | ------------- | ----------- | ----------------- | -------- | ------ | ----- | ------------- | ----------------- | ----------- | ---------- | ------------------------ | ------------------------ | ------------------ | -------- | ------------------- | ------------------------------ |
```

**Ref examples:** Handoff §10 row 1 · LB-005 · Proposal §14 line 3 · §32 ref row 4 · (no new `FP-###` unless later proven necessary)

No pricing, legal contract, SLA, or response-time columns.

### Categories (examples)

| Category | Typical route |
| -------- | ------------- |
| CMS / admin / backoffice | §33 + gated registry; **CR** if in current scope |
| Ecommerce / booking / portal | §33 + gated registry |
| Provider-backed contact | §33 / **CR** / provider sprint (gated) |
| Gallery advanced (lightbox, upload) | §33 or MNT if in-scope polish only |
| Extra pages / major modules | **CR** or new phase |
| Motion / integrations / automation | §33 + gated registry |
| Client self-editing | §33 — not silent v1 |
| Framework/Core candidate | Backlog note only |
| Not included / rejected | Close with reason |

### Canonical statuses

| Status | Meaning |
| ------ | ------- |
| **Captured** | Logged in §33; not yet triaged |
| **Needs discovery** | Size/impact unknown — pause commitment |
| **Needs client decision / approval** | Client must choose defer vs promote vs reject |
| **Deferred / tracked** | Acknowledged; not current work |
| **Converted to CR** | Promoted to scope-changing work — link `CR-###` |
| **Reclassified as MNT** | Was miscategorized; actually routine maintenance — link `MNT-###` |
| **Framework/Core candidate** | Logged for AtlasFront backlog review — not client build now |
| **Not included** | Out of agreement / v1 non-goals |
| **Rejected** | Declined with reason |
| **Closed** | No further tracking needed (archived) |

**Converted to CR** = future item entering **active** scope-changing work. **Reclassified as MNT** = wrong bucket only — not a license to ship gated/future work as maintenance.

### Routing summary

```txt
Incoming ask → MNT (§17) if routine approved maintenance
            → CR if scope change now
            → §33 if deferred / gated / later phase
            → §32 if documented limitation (may later → §33)
            → Reject / not included with reason
```

### Client input and owners

Same owner labels as §32 (client, developer/build, external provider, future discovery, not assigned). Owner = workflow tracking — **not** legal obligation or SLA.

### Closeout — when to close

**Close** when: rejected/not included with reason; promoted to CR and CR owns remainder; reclassified to MNT and completed; accepted deferral with no planned follow-up; merged into new phase/intake record.

**Do not close** when: gated work undecided; discovery incomplete; client decision pending; promotion to CR started but CR open.

### Stop conditions

Pause before advancing when: item needs **gated-work registry** §4 review; pricing/legal/SLA outside docs; scope is really **CR** or **new phase** disguised as deferral; credentials/assets missing for any promoted work; Core change in main without framework sprint; private client data would land in AtlasFront main; would implement gated platform as silent MNT.

### Doc ownership (with §32)

| Surface | Owns |
| ------- | ---- |
| Handoff §10 | Launch snapshot |
| **§33** | Post-launch future-phase lifecycle |
| §32 | Known limitations (may route → §33) |
| §14–§30 | `MNT-###` |
| Change request doc | `CR-###` |
| §27a / §12e | Sprint plan and report |

---

## 34. Client Fork Upkeep And Upstream Updates

**Canonical strategy:** [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) — full decision model, protection rules, conflict reporting, verification, stop conditions.

**Post-launch summary:**

| Topic | Rule |
| ----- | ---- |
| Purpose | Keep forks maintainable; protect client customization |
| Upstream update | Deliberate port from AtlasFront main — not automatic sync |
| When to sprint | Fork `src/` or behavior change → §27a + §12e |
| MNT | May request upstream fix; classify §17 |
| CR | Scope/contact/module change from upstream → **CR-###** first |
| §32 / §33 | Update registers if limitation/future-phase affected |
| Framework candidate | Repeated fork pain → backlog — not silent Core |
| Gated work | [`gated-work-registry.md`](gated-work-registry.md) §4 — reference only |

**Never** blindly overwrite client copy, assets, brand, contact outcome, or filled records with starter defaults.

Planning checklist and conflict table: strategy doc §7–§9. Verification: strategy doc §10.

---

## 35. Framework Candidate Capture

**Canonical workflow:** [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md).

| Topic | Rule |
| ----- | ---- |
| Purpose | Capture **possible** reusable AtlasFront improvements from MNT/CR/§32/§33/fork/QA signals |
| Not | Client deliverable, MNT fix, CR scope, automatic Core, repave, automation |
| First capture | Maintenance sprint report §12e (fork) |
| Promotion | Evidence → [`framework-backlog.md`](framework-backlog.md) → [`sprint-decision-checklist.md`](sprint-decision-checklist.md) |
| Gated | Registry §4–§7; repave gate when architecture-adjacent |

```txt
One client request is evidence, not approval.
```

---

## 31. Phase 3 Workflow Placement

```txt
Phase 2 (closed): intake → … → launch → deploy → handoff
Phase 3 (operating): CLIENT-POST-LAUNCH-HANDOFF.md (once)
  → CLIENT-MAINTENANCE-REQUESTS.md / MNT-### (ongoing)
  → §32 known limitation register (ongoing)
  → §33 future-phase register (ongoing)
  → optional §34 upstream update (planned maintenance sprint)
  → classify → plan (§27a) → maintenance sprint OR → CR OR → §33 deferral
  → report via implementation sprint template §12e
```

| Doc | Role |
| --- | ---- |
| [`phase-3-maintenance-systems-planning.md`](phase-3-maintenance-systems-planning.md) | Phase 3 lanes and operating model |
| [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) | Pre-launch canonical path (steps 1–12) |
| This doc | Post-launch handoff + **maintenance request workflow** |

**Lane C (Sprint 083):** known limitation §32 — [`known-limitation-follow-up-tracking-polish-report.md`](known-limitation-follow-up-tracking-polish-report.md).

**Lane D (Sprint 084):** future-phase §33 — [`future-phase-request-tracking-polish-report.md`](future-phase-request-tracking-polish-report.md).

**Lane E (Sprint 085):** fork upkeep / upstream — [`client-fork-upkeep-upstream-update-strategy-polish-report.md`](client-fork-upkeep-upstream-update-strategy-polish-report.md).

**Lane F (Sprint 086):** framework candidate capture — [`framework-candidate-capture-polish-report.md`](framework-candidate-capture-polish-report.md).

**Lane G (087–099):** start readiness packet — [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md). **Default next:** Sprint 101 module/recipe hardening roadmap (Sprint 100 product/code decision — [`product-code-roadmap-decision.md`](product-code-roadmap-decision.md)). Real-client go/no-go deferred until a client is authorized.

---

## Workflow Placement (summary)

```txt
… → launch sign-off → go-live decision → deploy (runbook)
  → post-launch checks (launch readiness checklist)
  → CLIENT-POST-LAUNCH-HANDOFF.md
  → CLIENT-MAINTENANCE-REQUESTS.md / MNT-### (ongoing)
  → change requests when scope changes
```

**Pre-launch map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Post-launch handoff and maintenance intake version: Sprint 086 — §35 framework candidates. §32–§34; capture workflow doc.*
