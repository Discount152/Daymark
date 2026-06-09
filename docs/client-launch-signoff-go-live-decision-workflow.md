# Client Launch Sign-Off And Go-Live Decision Workflow

Final **launch approval** and **go-live decision** after QA, preview feedback, and launch blockers are resolved or Yellow-accepted — before public deploy.

Related: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) §32, §33, [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md), [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`deployment-runbook.md`](deployment-runbook.md), [`client-launch-signoff-go-live-decision-polish-report.md`](client-launch-signoff-go-live-decision-polish-report.md).

Sprint 076 — **decision layer only**; links to checklists/logs. No deploy, no fake records, no legal/pricing fields.

---

## Scope Approval ≠ Launch Approval (Required)

**Sprint 071 scope approval is not the same as Sprint 076 launch approval.**

| Record (client fork / private PM) | Meaning |
| --------------------------------- | ------- |
| **`CLIENT-SCOPE-APPROVAL.md`** | Client approved **project scope** before fork/implementation ([`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md)) |
| **`CLIENT-LAUNCH-SIGNOFF.md`** | Client approved the **finished launch candidate** to go **public** |
| **`CLIENT-GO-LIVE-DECISION.md`** | Build/deployment side confirmed **ready to deploy/publish now** |

- **Do not merge** these records.
- **Do not** store launch approval inside `CLIENT-SCOPE-APPROVAL.md`.
- **Scope approval is not permission to launch.**

**After go-live:** Yellow acceptances → handoff §9 → **§32**; acknowledged future-phase items → handoff §10 snapshot → **§33** (MNT/CR as routing requires).

AtlasFront `docs/` = blank templates + workflow only. **Filled records stay in the client fork or private client area** — not AtlasFront main.

---

## Mandatory Distinction Block

| Stage | What it means | This doc? |
| ----- | ------------- | --------- |
| **Preview approval** | Client OK with a **draft** for internal review | No — [`local-preview-checklist.md`](local-preview-checklist.md) |
| **Implementation complete** | Approved v1 work done in fork | No — sprint reports / handoff |
| **QA complete** | Defects logged/triaged | No — [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) |
| **Launch sign-off** | Client/build agree site is **approved to go public** | **Yes — `CLIENT-LAUNCH-SIGNOFF.md`** |
| **Go-live decision** | Ready to **actually deploy/publish now** | **Yes — `CLIENT-GO-LIVE-DECISION.md`** |
| **Deploy execution** | Hosting/DNS/production publish | No — [`deployment-runbook.md`](deployment-runbook.md) |

```txt
preview approval ≠ implementation complete ≠ QA complete ≠ launch sign-off ≠ go-live decision ≠ deploy execution
```

---

## 1. Purpose And Audience

**Audience:** Client decision maker + developer/delivery lead + deployment owner.

**Share with the client:**

> Launch sign-off confirms that you and the build side agree the site is ready to go public, any remaining accepted limitations are written down, and launch blockers have been resolved or explicitly accepted.

**Not:** Binding legal acceptance of all deliverables or commercial terms ([`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) already states scope approval is not a legal contract).

**Developer rules:**

- Unresolved **P0/P1** blockers must be fixed or **Yellow-accepted** before go-live.
- **Red** launch readiness prevents go-live.
- Filled launch records live in the **client fork** only.

---

## 2. Launch Decision Statuses

| Status | Meaning | Deploy? | Next step | Record in |
| ------ | ------- | ------- | --------- | --------- |
| **Approved for go-live** | Green; no blocking issues | Yes, after go-live record | `CLIENT-GO-LIVE-DECISION.md` | Launch sign-off |
| **Approved for go-live with Yellow acceptances** | Launch with written limitations | Yes, after go-live record | Document each Yellow in both records | Launch sign-off + LB log |
| **Not approved — blockers remain** | Red or open P0/P1 | **No** | QA triage / fix | `CLIENT-LAUNCH-BLOCKERS.md` |
| **Not approved — client input needed** | Waiting on client | **No** | Client task | Launch sign-off notes |
| **Not approved — scope changed** | v1 scope no longer matches | **No** | CR / proposal revision | Change request log |
| **Returned to QA** | Verification failed | **No** | [`qa-checklist.md`](qa-checklist.md) | QA log |
| **Returned to preview feedback** | Client review incomplete | **No** | Preview feedback workflow | PF log |
| **Returned to change request workflow** | Open scope-impacting CR | **No** | Change request workflow | CR log |
| **Returned to proposal revision** | Scope must be re-approved | **No** | Proposal template | Scope approval |
| **Paused / not ready** | Intentionally holding launch | **No** | Set date/owner | Launch sign-off |
| **Launch cancelled / project paused** | **Launch attempt** cancelled, or **whole project** on hold — **state which** in the record | **No** | Archive notes; do not treat as go-live approval | Launch sign-off |

**Cancelled wording:** Use **Launch cancelled / project paused** and document whether only this launch window is cancelled or the entire client project is paused. Do not imply full project cancellation unless that is explicit.

---

## 3. Launch Sign-Off Record Template

**Copy into client fork:** `docs/CLIENT-LAUNCH-SIGNOFF.md` (not AtlasFront main; not `CLIENT-SCOPE-APPROVAL.md`).

```markdown
# Client Launch Sign-Off

- **Client / business:**
- **Client fork / repo:**
- **Launch candidate commit / tag:**
- **Launch review date:**
- **Client approver / role:**
- **Build recorder:**
- **Launch decision status:** (from §2)

## What the client approves
- **Pages/routes in scope:**
- **Visible content state:** Green / Yellow / Red — notes
- **Contact path approved:** Outcome 1 / 2 / 3 — summary
- **Visual / style direction:**
- **Asset state:** Draft / Preview / Launch candidate — notes
- **Known limitations client accepts:**
- **V1 non-goals still excluded:** Yes / No

## Upstream status (links)
- **Scope approval ref:** `CLIENT-SCOPE-APPROVAL.md` date/version
- **Open Yellow acceptances:** (list or none)
- **Resolved launch blockers:** (LB IDs or none)
- **Unresolved blockers:** (must be empty for Green)
- **Preview feedback:** Closed / routed — summary
- **Change requests:** Closed / deferred — summary
- **QA / blocker triage:** Open P0/P1 count: __

## Launch readiness
- **Launch gate:** Green / Yellow / Red
- **Launch target window (optional):**

## Next action
- **After sign-off:**

- **Date recorded:**
```

No legal signature block. No pricing or invoice fields.

---

## 4. Go-Live Decision Record

**Answers:** “Are we ready to **deploy/publish now**?” — distinct from launch sign-off.

**Copy into client fork:** `docs/CLIENT-GO-LIVE-DECISION.md`.

```markdown
# Go-Live Decision

- **Client / business:**
- **Related launch sign-off date:**
- **Launch sign-off status:** (must allow deploy)
- **Go-live decision:** Proceed now / Hold / Launch cancelled / project paused
- **Decision by / role:**
- **Date:**

## Preconditions confirmed
- [ ] Launch sign-off is Green or Yellow-accepted
- [ ] [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) complete for decision
- [ ] [`first-deploy-checklist.md`](first-deploy-checklist.md) reviewed
- [ ] No unresolved P0/P1 in `CLIENT-LAUNCH-BLOCKERS.md`
- [ ] Yellow acceptances written (launch sign-off + blocker log)
- [ ] `pnpm lint` / `typecheck` / `build` pass on launch candidate
- [ ] Route smoke done for in-scope routes (manual)
- [ ] Contact behavior matches approved outcome (tested if applicable)
- [ ] Deployment owner and environment noted (domain/DNS if known)

## Deploy
- **Deploy per:** [`deployment-runbook.md`](deployment-runbook.md) — **do not deploy from this template**

## Post-launch
- **Post-launch checks:** launch readiness checklist § Post-Launch
- **Next workflow:** Sprint 077 post-launch handoff (future doc)
```

Do **not** perform deployment from this sprint. Do **not** add deployment automation.

---

## 5. Green / Yellow / Red At Final Launch

Use the same meanings as [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md):

| Gate | Meaning |
| ---- | ------- |
| **Green** | Ready; verified; no known blocking issue |
| **Yellow** | Launch with **written** accepted limitation; owner/follow-up known |
| **Red** | **Do not launch** until fixed, re-scoped, or returned to QA/CR |

**Rules:** Red prevents go-live. Yellow requires explicit acceptance (not hidden). Hidden Red or Yellow is not acceptable. Details: launch readiness checklist + [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) §9.

---

## 6. Required Pre-Launch Checks

Minimum verification on **launch candidate** in client fork:

```bash
git status
pnpm lint
pnpm typecheck
pnpm build
```

**Manual route smoke** (in-scope routes only): `/`, `/about`, `/services`, `/services/[slug]`, `/gallery`, `/faq`, `/testimonials`, `/team`, `/contact`, `/privacy`, `/terms`, invalid route (404).

Also confirm: contact outcome, no-clone check, blocker logs current, preview feedback routed, change requests closed/deferred, [`first-deploy-checklist.md`](first-deploy-checklist.md) reviewed.

No automated smoke tooling.

---

## 7. Client Approval Checklist

Client launch approval confirms (not new scope):

- Pages/routes, visible copy, business details, contact path, visual direction, assets/gallery, known limitations, blockers resolved or accepted, v1 non-goals excluded, future-phase items acknowledged.

**Does not mean:** new unscoped features, CMS/admin/ecommerce/booking, provider contact unless scoped, future-phase work now, or legal/pricing handled by AtlasFront docs.

---

## 8. Developer / Build Confirmation Checklist

Build side confirms:

- [ ] Work stayed in approved scope  
- [ ] Sprint reports current  
- [ ] `CLIENT-QA-FINDINGS.md` / `CLIENT-LAUNCH-BLOCKERS.md` current  
- [ ] Preview feedback + change request status current  
- [ ] lint / typecheck / build pass  
- [ ] Route smoke + contact test where relevant  
- [ ] Launch readiness + first-deploy checklists reviewed  
- [ ] No filled client private records in AtlasFront main  

---

## 9. Contact Launch Approval

Outcomes per [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) — **1** stub/honest, **2** alternate path, **3** provider required.

- **Outcome 1:** Not silent launch success; only if limitation explicit and accepted; no misleading public form.  
- **Outcome 2:** Launch OK if approved path clear.  
- **Outcome 3:** Provider scoped and verified before launch — do not implement provider in this doc sprint.

---

## 10. Content Launch Approval

Confirm homepage, about, services, details, gallery copy, FAQ, testimonials, team, contact, metadata, privacy/terms if relevant. Remaining issues: Green / Yellow accepted / Red / future / not included. Details: launch readiness **Content** section.

---

## 11. Asset / Visual Launch Approval

Confirm logo, favicon, OG, gallery, imagery, colors, fonts, visual QA, licensing if relevant. States: Draft/Starter, Local Client Preview, Public Launch Candidate — [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md). Launch usually requires **Public Launch Candidate** or Yellow acceptance.

---

## 12. No-Clone / Custom Identity Launch Approval

**Rule:** Same framework quality system. Different client visual identity.

Confirm site is not starter-with-logo-swap, not another client clone, not direct competitor copy; brand visible. High no-clone risk → **Red** unless resolved. Direct copy request → stop; style clarification. Details: sprint report §17 + QA triage §15.

---

## 13. QA / Launch Blocker Review

Before sign-off:

- No unresolved **P0/P1**  
- P2 resolved or accepted/deferred  
- Yellow acceptances in `CLIENT-LAUNCH-BLOCKERS.md`  
- Resolved blockers verified  

Full process: [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md), [`qa-checklist.md`](qa-checklist.md).

---

## 14. Preview Feedback Review

Confirm feedback classified; resolved/deferred/rejected/converted; no silent launch-critical items. Link: [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md).

---

## 15. Change Request Review

Confirm no unresolved v1-impacting CRs; deferred/future/rejected recorded; scope matches implementation. Link: [`client-change-request-workflow.md`](client-change-request-workflow.md).

---

## 16. Deployment Readiness Review

Confirm first-deploy checklist and deployment runbook reviewed; deploy target known; domain/DNS noted if applicable; post-launch checks understood. **Deploy only after** Green or Yellow-accepted launch sign-off + go-live decision per [`deployment-runbook.md`](deployment-runbook.md).

---

## 17. Accepted Limitations / Yellow Review

Each Yellow item records: limitation, why launch OK, who accepted, date, risk/follow-up, post-launch work needed, client-facing impact. Tie to LB IDs in blocker log. Examples: favicon deferral, partial gallery, OG pending, Outcome 2 contact path, minor polish deferred.

---

## 18. Launch Stop Conditions

**Do not sign off or go live** when:

- build / lint / typecheck fails  
- critical route smoke fails  
- contact path unresolved or misleading  
- open P0/P1 blocker  
- Red readiness row  
- client has not approved launch  
- Yellow not written  
- high no-clone risk  
- launch-critical content/assets missing  
- unresolved v1 change request  
- CMS/store/booking requested without scope  
- Core change needed in main without governance  
- legal/pricing/payment outside AtlasFront docs  

---

## 19. Record Placement

| Location | Content |
| -------- | ------- |
| **AtlasFront `docs/`** | This workflow + blank template structure |
| **Client fork `docs/CLIENT-LAUNCH-SIGNOFF.md`** | Filled launch sign-off |
| **Client fork `docs/CLIENT-GO-LIVE-DECISION.md`** | Filled go-live decision |
| **Private PM** | Optional mirror |

Never commit real client launch details to AtlasFront main.

---

## 20. Post-Launch Handoff Trigger

After **go-live decision = proceed** and deploy per runbook:

1. Run **Post-Launch Checks** in [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).  
2. Complete **post-launch handoff** per [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) — `CLIENT-POST-LAUNCH-HANDOFF.md`, then route ongoing work via `CLIENT-MAINTENANCE-REQUESTS.md`.

---

## Workflow Placement

```txt
… → QA/blocker triage → launch readiness checklist
  → CLIENT-LAUNCH-SIGNOFF.md
  → CLIENT-GO-LIVE-DECISION.md
  → deployment-runbook (if Green/Yellow)
  → post-launch handoff — post-launch-client-handoff-maintenance-intake.md
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client launch sign-off and go-live decision workflow version: Sprint 076.*
