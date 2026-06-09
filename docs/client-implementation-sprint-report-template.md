# Client Implementation Sprint Report Template

Fill **after each client-specific implementation sprint** in the **client fork** — so the next sprint (human, planning, or engineering) can continue without guessing.

Related: [`docs-workflow-operating-system-final-polish-report.md`](docs-workflow-operating-system-final-polish-report.md), [`real-client-implementation-handoff-final-review-report.md`](real-client-implementation-handoff-final-review-report.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`gated-work-registry.md`](gated-work-registry.md), [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md), [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md), [`client-implementation-sprint-report-template-polish-report.md`](client-implementation-sprint-report-template-polish-report.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

Sprint 073 — blank template; Sprint 096 — whole-system polish (boundaries, scope comparison, gated/Yellow). **Template only** — no filled `SPRINT-###` in AtlasFront main.

---

## Boundaries

| vs | Rule |
| -- | ---- |
| **Implementation handoff** | Handoff = plan; this report = proof of one sprint’s work |
| **Preview feedback** | Log PF-### after preview rounds — not a substitute for this report |
| **Maintenance sprint** | Post-launch MNT work may use **§12e only** for small sprints — see post-launch doc |
| **AtlasFront main** | Filled reports in client fork `docs/sprint-reports/` only |

Per [`gated-work-registry.md`](gated-work-registry.md): no provider/CMS/ecommerce/automation implied by default.

---

## 1. Purpose And Audience

**Primary audience:** Developer + AI contributors continuing work in the client fork.

**Optional:** Derive a short client-facing summary from sections 5, 13–15 (no legal/pricing language).

**This report captures:**

- What changed and what was verified  
- What remains blocked or preview-only  
- Change requests received or resolved  
- What the client still owes  
- **Exactly one** recommended next step  

**Not:** A contract, invoice, or guarantee of launch date.

---

## 2. Report Placement

| Location | Content |
| -------- | ------- |
| **AtlasFront `docs/`** | This blank template + workflow docs |
| **Client fork** `docs/sprint-reports/SPRINT-###.md` | Filled reports per sprint |
| **Private PM** | Optional copy |

**Do not** commit real client sprint details into AtlasFront main.

---

## 3. Sprint Context

| Field | Value |
| ----- | ----- |
| Client / business | |
| Client fork path / repo | |
| Sprint title / lane | (e.g. content pass, assets, gallery) |
| Sprint label | SPRINT-001 |
| Starting commit | |
| Ending commit | |
| Branch | |
| Primary recipe | |
| Modules in scope | services, gallery, faq, testimonials, team, contact |
| Approved scope ref | `CLIENT-SCOPE-APPROVAL.md` date/version |
| Handoff ref | `CLIENT-IMPLEMENTATION-HANDOFF.md` |

---

## 4. Preflight

| Check | Value |
| ----- | ----- |
| Working tree clean before sprint | Yes / No |
| Pull status | |
| Docs reviewed for this lane | |
| Source areas touched (planned) | `content` / `config` / `public` / `app` / other |
| Baseline `lint` / `typecheck` / `build` | Pass / Fail / Not run |
| Known blockers before start | |
| Stayed inside approved scope | Yes / No — notes |

---

## 4b. Approved Scope Comparison

Compare this sprint to `CLIENT-SCOPE-APPROVAL.md` + [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) build/non-build lists:

| Item | In approved v1? | Built this sprint? | Notes |
| ---- | --------------- | ------------------ | ----- |
| | Yes / No / CR | Yes / No / Partial | |

**Out of scope attempted?** Yes / No — if yes, stop and route to [`client-change-request-workflow.md`](client-change-request-workflow.md).

---

## 5. Summary Of Changes

Plain-language summary (bullets):

- **Content:**
- **Recipe / homepage:**
- **Pages / routes:**
- **Modules:**
- **Assets / visual:**
- **Contact:**
- **QA / preview:**
- **Client fork docs** (approval, change log, handoff updates):

---

## 6. Files Changed

| Path | Change type | Why | Client-only? | Framework candidate? | Preview impact | Launch impact |
| ---- | ----------- | --- | ------------ | -------------------- | -------------- | ------------- |
| | add / edit / delete | | Yes / No | Yes / No | | |

**Zones:** `src/content/`, `src/config/`, `src/app/`, `public/`, `docs/` (fork only).

---

## 7. Pages / Routes Affected

| Route | Change | In v1 scope? | Route smoke | Notes |
| ----- | ------ | ------------ | ----------- | ----- |
| `/` | | | Pass / Fail / N/A | |
| `/about` | | | | |
| `/services` | | | | |
| `/services/[slug]` | | | | |
| `/gallery` | | | | |
| `/faq` | | | | |
| `/testimonials` | | | | |
| `/team` | | | | |
| `/contact` | | | | |
| `/privacy` | | | | |
| `/terms` | | | | |
| Invalid (404) | | | Expect 404 | |

Manual smoke only — no automated tooling.

---

## 8. Recipe / Section / Module Impact

| Item | Impact |
| ---- | ------ |
| Primary recipe | |
| Borrowed sections/patterns | |
| Sections changed | |
| Modules changed | |
| Modules added/removed from v1 | |
| Custom behavior (client fork only) | |
| Possible AtlasFront backlog candidate | |

Log candidates via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) — do not patch AtlasFront main from fork silently.

---

## 9. Content Status

| Area | Status | Notes |
| ---- | ------ | ----- |
| Homepage | Complete / Partial / Temporary / Missing / Client needed / Launch-blocking / N/A | |
| About | | |
| Services list | | |
| Service details | | |
| Gallery copy | | |
| FAQ | | |
| Testimonials | | |
| Team | | |
| Contact | | |
| Metadata / SEO | | |
| Privacy / terms | | |

**Temporary** = OK for preview if labeled; not OK for silent launch.

---

## 10. Asset / Visual Status

| Asset | Status | Readiness | Notes |
| ----- | ------ | --------- | ----- |
| Logo | | Draft / Preview / Launch | |
| Favicon | | | |
| OG / social | | | |
| Gallery images | | | |
| Other imagery | | | |
| Brand colors / tokens | | | |
| Typography | | | |
| Visual QA run | Yes / No | [`visual-qa-checklist.md`](visual-qa-checklist.md) | |

**No-clone:** Improved / Same / Worse — what still looks like starter?

States: **Local Client Preview** | **Public Launch Candidate** — [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md).

---

## 11. Contact Outcome Status

| Field | Value |
| ----- | ----- |
| Current outcome | 1 / 2 / 3 |
| Changed this sprint? | Yes / No |
| Behavior tested | |
| Public launch impact | |
| Provider sprint needed? | Yes / No |

Reference: [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

---

## 12. Change Request Status

Per [`client-change-request-workflow.md`](client-change-request-workflow.md):

| CR ID | Summary | Classification | Status this sprint |
| ----- | ------- | -------------- | ------------------ |
| | | | New / Accepted / Deferred / Rejected / Resolved / Revision needed |

**Counts:** New __ | Accepted __ | Deferred __ | Rejected __ | Resolved __ | Needs proposal revision __

---

## 12b. Preview Feedback Status

Per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md):

| PF ID | Summary | Classification | Status this sprint |
| ----- | ------- | -------------- | ------------------ |
| | | | New / Accepted / QA / CR / Blocker / Deferred / Rejected / Resolved |

**Counts:** New __ | Accepted into sprint __ | → CR __ | → QA __ | → Launch blocker __ | Deferred __ | Rejected __ | Resolved __

**Preview round:** Date/version __ | Feedback logged before next sprint? Yes / No

---

## 12c. QA And Launch Blocker Triage Status

Per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md):

| QA ID | Summary | Severity | Status |
| ----- | ------- | -------- | ------ |
| | | P0–P3 | |

| LB ID | Summary | Severity | Status | Yellow accepted? |
| ----- | ------- | -------- | ------ | ---------------- |
| | | P0/P1 | | Yes / No |

**Counts:** New QA __ | Resolved QA __ | New LB __ | Resolved LB __ | Yellow accepted __ | Open P0/P1 __

**Launch gate this sprint:** Green / Yellow / Red — notes: _______________________________________________

**QA pass run:** Yes / No — [`qa-checklist.md`](qa-checklist.md) + visual QA if applicable

---

## 12f. Gated Work / Out-Of-Scope (implementation sprints)

Per [`gated-work-registry.md`](gated-work-registry.md) — confirm this sprint did **not** silently add:

| Category | Touched? | Authorized? | Notes |
| -------- | -------- | ----------- | ----- |
| CMS / admin / backoffice | | | |
| Ecommerce / payments | | | |
| Booking / client portal | | | |
| Provider contact (non–Outcome 3) | | | |
| Automation / route smoke tooling | | | |
| Generator / CLI / package extraction | | | |
| Visual builder | | | |
| Road Repave execution | | | |

---

## 12g. Missing Inputs / Yellow / Future-Phase (implementation)

| Input / item | Status | Blocks next sprint? | Yellow? | → CR | → Future phase (§33) |
| ------------ | ------ | ------------------- | ------- | ---- | --------------------- |
| | | | | | |

Post-launch registers: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) §32–§33 (after go-live).

---

## 12d. Launch Sign-Off / Go-Live Status (final sprints only)

Per [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) — not scope approval (`CLIENT-SCOPE-APPROVAL.md`):

| Field | Value |
| ----- | ----- |
| Launch sign-off recorded | Yes / No / N/A — `CLIENT-LAUNCH-SIGNOFF.md` |
| Launch decision status | Approved / Yellow / Not approved / Paused |
| Go-live decision | Proceed / Hold / N/A |
| Launch gate | Green / Yellow / Red |

---

## 12e. Maintenance Sprint Report (post-launch maintenance sprints only)

Per [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) §27–§28, **§32** (plan §27a **before** work; this section **after** work).

### Maintenance-only report path

For **very small** maintenance sprints (e.g. single copy line, one image swap), you may file:

- **Minimal header:** sprint title, client fork reference, dates, commits (below)
- **This §12e block only**

You do **not** need to paste every launch-era section (§7–§12d, §13–§17) when they do not apply. Still run verification and scope control. Larger or multi-MNT sprints should use more of the full template as relevant.

---

### Header

- **Sprint title:**
- **Client fork / project reference:**
- **Branch:**
- **Starting commit:**
- **Ending commit:**

### MNT / CR / future-phase summary

| MNT ID | Summary | Outcome (§18) | Notes |
| ------ | ------- | ------------- | ----- |
| | | Resolved / Closed / → CR / Deferred / Rejected | |

- **Related CR-###:** (if any; link MNT conversions)
- **Future-phase summary:** (see §33 register below — deferred / CR / reclassified only)
- **Rejected / deferred MNT (not done this sprint):**

**Boundaries:** MNT = routine post-launch work. CR = scope change. Do not blur.

### Changes

- **Summary of changes:**
- **Files changed:** (paths or categories)
- **Pages/routes affected:**
- **Modules/features affected:** (services, gallery, contact, recipe, etc.)
- **Contact path touched?** Yes / No — outcome unchanged per launch approval
- **Metadata/SEO touched?** Yes / No
- **Assets/images touched?** Yes / No

### Known limitations / Yellow (§32)

Align with post-launch **§32** register. Use **reference-first** refs (handoff row, LB/QA) — not required `KL-###`.

| Ref | Description | Status after sprint | Resolved? | Still open? | → MNT | → CR | → Future phase | Accepted as-is | Client input pending |
| --- | ------------- | ------------------- | --------- | ----------- | ----- | ---- | -------------- | -------------- | ---------------------- |
| | | | | | | | | | |

**Summary counts (optional):** Resolved __ | Still open __ | Converted to MNT __ | Converted to CR __ | Deferred to future phase __ | Accepted as-is __

**Yellow follow-up:** List Yellow items addressed or still open; link launch sign-off / LB log.

### Future-phase requests (§33)

Align with post-launch **§33** register. Use **reference-first** refs (handoff §10 row, LB/QA, §32 ref) — not required `FP-###`.

| Future-phase reference | Description | Status after sprint | Newly captured? | Converted to CR | Still deferred | Reclassified as MNT | Framework/Core candidate | Client input needed | Verification / note |
| ---------------------- | ------------- | ------------------- | --------------- | --------------- | -------------- | ------------------- | ------------------------ | ------------------- | ------------------- |
| | | | | | | | | | |

**Summary counts (optional):** Newly captured __ | Converted to CR __ | Still deferred __ | Reclassified as MNT __ | Framework candidate logged __ | Closed __

### Upstream update (§34)

If this sprint applied AtlasFront main improvements to the client fork — see [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md).

| Field | Value |
| ----- | ----- |
| Upstream applied? | Yes / No |
| AtlasFront source commit(s) | |
| Method | manual port / cherry-pick / merge / rebase / docs-only |
| Related MNT / CR / §32 / §33 | |
| Conflicts (file + decision) | |
| Verification | lint / typecheck / build + manual routes (pass/fail) |
| Client input needed | |
| Next action | |

### Client input

- **Content received:**
- **Assets received:**
- **Approvals received:**
- **Client input still pending:**
- **Blocked by missing client input:**

### Verification

```bash
git status
pnpm lint
pnpm typecheck
pnpm build
```

| Check | Result |
| ----- | ------ |
| lint | Pass / Fail |
| typecheck | Pass / Fail |
| build | Pass / Fail |

**Manual checks (when relevant):** affected routes load; contact works as approved; changed content/images visible; responsive spot-check; no starter/demo copy on touched pages.

### Framework / Core candidates

Align with [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md). Capture in **fork** first; promote to main backlog only after review (no private client PII in main).

| Candidate reference | Source signal | Category | Evidence (1 / 2+ forks / repeated MNT) | Status | Related MNT/CR/§32/§33 | Recorded in backlog? | Gated? | Implemented in Core? |
| ------------------- | ------------- | -------- | ---------------------------------------- | ------ | ---------------------- | -------------------- | ------ | -------------------- |
| | | | | Captured / Watchlist / Ready… | | No — candidate only | Y/N | **No** unless separate framework sprint |

One MNT does **not** automatically become Core work.

### Commit / push

- **Commits in fork:**
- **Pushed to remote:** Yes / No / N/A

### Closeout — recommended next action (pick one)

- Close completed MNT(s)
- Continue same maintenance lane (another small sprint)
- Plan another maintenance sprint
- Convert open item to change request (CR-###)
- Defer item to future phase
- Return to client for input
- Run QA/regression check
- Log framework backlog candidate (no Core implementation here)
- Stop — blocker (describe)

---

## 13. Preview Limitations / Launch Blockers

| Type | Description | Owner | Client input? | Blocks further impl? |
| ---- | ----------- | ----- | ------------- | -------------------- |
| Preview limitation | | | | No |
| Launch blocker | | | | Yes |
| Accepted limitation | | | | |
| Resolved this sprint | | | | |
| New blocker | | | | |

**Preview limitation** ≠ **launch blocker** unless documented at go-live.

---

## 14. Client Responsibilities Pending

- [ ] Copy: _______________________________________________
- [ ] Images / gallery: _______________________________________________
- [ ] Logo / brand assets: _______________________________________________
- [ ] Contact method approval: _______________________________________________
- [ ] Change request decisions: _______________________________________________
- [ ] Legal / privacy review: _______________________________________________
- [ ] Launch approval (when ready): _______________________________________________
- [ ] Domain / DNS (when deploy): _______________________________________________

---

## 15. Developer / Build Responsibilities Pending

- [ ] Replace starter/reference copy: _______________________________________________
- [ ] Wire remaining assets: _______________________________________________
- [ ] Section/page adjustments: _______________________________________________
- [ ] Metadata: _______________________________________________
- [ ] Route / build fix: _______________________________________________
- [ ] QA / preview refresh: _______________________________________________
- [ ] Launch readiness pass: _______________________________________________
- [ ] Document blockers in next report: _______________________________________________

---

## 16. Verification Results

```bash
git status
pnpm lint
pnpm typecheck
pnpm build
```

| Check | Result |
| ----- | ------ |
| git status | |
| lint | Pass / Fail |
| typecheck | Pass / Fail |
| build | Pass / Fail (route count: ) |

**Route smoke:** Pass / Partial / Fail / Deferred — list routes checked in §7.


---

## 17. Visual Differentiation / No-Clone Check

| Question | Answer |
| -------- | ------ |
| What changed visually this sprint? | |
| More client-specific brand? | Yes / Partial / No |
| Copy/assets/section order more specific? | |
| Still too close to starter? | Yes / No — fix before launch: |
| Rule | Same framework quality. Different client visual identity. |

---

## 18. Scope Control

Confirm for this sprint:

- [ ] Work stayed inside approved v1 scope  
- [ ] No silent CMS/store/admin/booking/provider in Core  
- [ ] No unlogged change requests  
- [ ] Preview feedback from last round logged and routed  
- [ ] QA findings and launch blockers triaged (no hidden P0/P1)  
- [ ] No AtlasFront main edits for client work  
- [ ] No real client private data committed to AtlasFront main  
- [ ] Future-only items not implemented without authorization  

---

## 19. Commit / Push Status

| Field | Value |
| ----- | ----- |
| Commit created | Yes / No |
| Commit hash | |
| Commit message | |
| Pushed | Yes / No |
| Reason if not committed | |
| Working tree after sprint | Clean / Dirty |

---

## 20. Recommended Next Step

**Recommend exactly one:**

```txt
(e.g. continue content lane | assets sprint | contact provider sprint | QA/preview | launch readiness | revise proposal | update handoff | return to style intake | defer future-phase X | stop — blockers)
```

**Do not recommend automatically as next sprint:**

- Contact provider in AtlasFront main (unless Outcome 3 scoped in fork)  
- Config recipe switcher, generator, package extraction  
- CMS/admin/ecommerce modules, visual builder  
- Starter visual polish in main without governance  

Use [`sprint-decision-checklist.md`](sprint-decision-checklist.md) before Core work.

---

## 21. Stop Conditions

**Stop before next sprint** if:

| Condition | Action |
| --------- | ------ |
| Unresolved scope change | [`client-change-request-workflow.md`](client-change-request-workflow.md) |
| Unlogged change request | Log first |
| Unlogged preview feedback | [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) |
| Unresolved P0/P1 launch blocker | [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) |
| Contact → Outcome 3 without plan | Contact gate |
| CMS/store/booking without authorization | Re-scope |
| High no-clone risk near launch | Visual + asset plan |
| Launch blocker unresolved | Launch checklist |
| lint/typecheck/build fail | Fix |
| Client input required, none scheduled | Block |
| Next work belongs in Core | Governed sprint |
| Pricing/legal outside docs | Separate business process |

---

## Fillable Report (Copy Per Sprint)

Save as `docs/sprint-reports/SPRINT-001.md` in the **client fork** (increment number).

Use sections 3–20 above. Title format:

```markdown
# Client Implementation Sprint Report — [Sprint Title]

## 1. Sprint Context
(paste §3)

## 2. Preflight
(paste §4)

## 3. Summary Of Changes
(paste §5)

## 4. Files Changed
(paste §6)

## 5. Pages / Routes Affected
(paste §7)

## 6. Recipe / Section / Module Impact
(paste §8)

## 7. Content Status
(paste §9)

## 8. Asset / Visual Status
(paste §10)

## 9. Contact Outcome Status
(paste §11)

## 10. Change Request Status
(paste §12)

## 10b. Preview Feedback Status
(paste §12b)

## 10c. QA And Launch Blocker Triage
(paste §12c)

## 10d. Launch Sign-Off / Go-Live (if final sprint)
(paste §12d)

## 10e. Maintenance Sprint (if post-launch maintenance sprint)
(paste full §12e — or maintenance-only path: minimal header + §12e only; see §12e intro)

## 11. Preview Limitations / Launch Blockers
(paste §13)

## 12. Client Responsibilities Pending
(paste §14)

## 13. Developer Responsibilities Pending
(paste §15)

## 14. Verification Results
(paste §16)

## 15. Visual Differentiation / No-Clone
(paste §17)

## 16. Scope Control
(paste §18)

## 17. Commit / Push Status
(paste §19)

## 18. Recommended Next Step
(paste §20)

## 19. Stop Conditions (if any triggered)
(paste §21 notes)
```

---

## Workflow Placement

```txt
handoff → implementation sprint(s) → this report → … → launch → post-launch handoff → maintenance requests (§12e) → next sprint decision
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client implementation sprint report template version: Sprint 096. Evidence: [`docs-workflow-operating-system-final-polish-report.md`](docs-workflow-operating-system-final-polish-report.md).*
