# Client Approval And Sign-Off Workflow

Record how the client responded to [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) **before** fork work and implementation.

Related: [`real-client-proposal-scope-packet-final-review-report.md`](real-client-proposal-scope-packet-final-review-report.md), [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), [`client-style-direction-intake.md`](client-style-direction-intake.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`gated-work-registry.md`](gated-work-registry.md).

Sprint 071 — workflow; Sprint 091 — proposal handoff; Sprint 092 — approval stack final review. **Not** legal contract, pricing, SLA, or fake approval in main.

---

## 1. Purpose And Audience

**Audience:** Client decision maker + developer/delivery lead.

**Share with the client:**

> Approval confirms that the website scope, pages, style direction, responsibilities, known limitations, and next step are **understood before build work begins**. It is not a legal contract or a price quote.

**Developer use:** Permission to proceed **only within** the approved scope; everything else needs revision, re-approval, or a separate phase.

**When:** After proposal is **complete for approval** per [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md#17-proposal-complete--ready-for-approval) and client has reviewed sections 2–16; **before** Client Fork Start Gate and [`client-fork-procedure.md`](client-fork-procedure.md).

**Handoff from proposal:** [`client-proposal-scope-summary-template.md` §17c](client-proposal-scope-summary-template.md#17c-handoff-to-approval--sign-off) → this workflow → `CLIENT-SCOPE-APPROVAL.md` in **client fork only**.

**Not launch approval:** This workflow covers **scope approval before fork/implementation** only. **Do not treat scope approval as permission to launch.**

### Approval stack role

| Doc | Role |
| --- | ---- |
| Proposal/scope | Agreed v1 scope candidate — [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) |
| **This workflow** | Client **accepts** that scope — `CLIENT-SCOPE-APPROVAL.md` |
| Fork start gate | Readiness to **create** fork — [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) |
| Implementation handoff | Build plan **after** fork + dry-run — [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) |
| Launch sign-off | **Public go-live** approval — [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) |

### Boundaries

| vs | Rule |
| -- | ---- |
| **Proposal/scope** | Proposal describes work; approval **confirms acceptance** — do not rewrite scope here; return to proposal if scope changes |
| **Implementation handoff** | Approval is not build instructions — handoff after fork dry-run |
| **Launch sign-off** | `CLIENT-SCOPE-APPROVAL.md` ≠ `CLIENT-LAUNCH-SIGNOFF.md` ≠ `CLIENT-GO-LIVE-DECISION.md` |

```txt
Same framework quality system.
Different client visual identity.
```

### Record types (client fork / private PM only)

| File | When | Proves |
| ---- | ---- | ------ |
| `CLIENT-SCOPE-SUMMARY.md` (or equivalent) | Before approval | Proposed v1 scope |
| **`CLIENT-SCOPE-APPROVAL.md`** | After this workflow | **Scope accepted** — may start fork when gate passes |
| `CLIENT-LAUNCH-SIGNOFF.md` | After QA/preview | Launch **candidate** approved for public |
| `CLIENT-GO-LIVE-DECISION.md` | Before deploy | Ready to publish **now** |

---

## 1b. Proposal → approval confirmation

Transfer from proposal [§17c](client-proposal-scope-summary-template.md#17c-handoff-to-approval--sign-off) into §3 sign-off record:

| Confirm in approval | Proposal source |
| ------------------- | --------------- |
| Proposal version / date | Scope summary header |
| Included pages, modules, recipe (internal) | §1e, §3, §5, §6 |
| Excluded / deferred / gated | §1f, §10, §13, §14, §1g |
| Assumptions / dependencies | §1c |
| Missing inputs / Yellow | §1d, §1h |
| Contact outcome (1 / 2 / 3) | §9 |
| Content / asset responsibilities | §7–§8 |
| No-clone / style | §4 |

Client must acknowledge **not-included** items as clearly as included items.

---

## 1c. Gated-work acknowledgment at approval

Per [`gated-work-registry.md`](gated-work-registry.md) — record how each gated signal is handled:

| Gated request | v1 approval treatment |
| ------------- | ------------------- |
| | Excluded / Future phase / Separate discovery / Separate scope if authorized |

Approval does **not** add gated work to v1 without explicit revised proposal/scope.

---

## 1d. Contact outcome approval

| Outcome | Client approves | Build implication |
| ------- | --------------- | ----------------- |
| **1 — Stub honest** | Preview/limitation OK | Not silent public “form works” |
| **2 — Alternate path** | Primary phone/email/social/external | May launch when path clear |
| **3 — Provider required** | Separate provider scope acknowledged | Blocks public launch until fork provider sprint |

AtlasFront main: **501** stub by default — not provider-backed delivery.

---

## 1e. Missing inputs at approval

| Item | Blocks approval? | Yellow OK to proceed? | Deferred to future phase? |
| ---- | ---------------- | --------------------- | ------------------------- |
| | | | |

Yellow at scope approval still needs tracking through build/launch if still true.

---

## 2. Approval Statuses

| Status | Meaning | Implementation may start? | Next action |
| ------ | ------- | ------------------------- | ----------- |
| **Approved to proceed** | Scope understood; no major conflicts | Yes (after start gate) | Fork → dry-run → handoff |
| **Approved with accepted limitations** | Proceed; written limitations recorded | Yes (limitations documented) | Record §11; fork when gate passes |
| **Changes requested** | Client wants edits to scope | No | Classify change (§6); revise proposal |
| **Needs clarification** | Client questions; scope not clear | No | Meeting / written answers; update proposal |
| **Returned to intake** | Business goal / pages / audience changed materially | No | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) |
| **Returned to style discovery** | Visual direction / references conflict | No | [`client-style-direction-intake.md`](client-style-direction-intake.md) |
| **Returned to proposal revision** | Pages, features, contact, or non-goals changed | No | Revise scope summary; re-approve |
| **Blocked / not ready** | Missing decision maker, assets, or contact path | No | Resolve blockers; do not fork |
| **Cancelled / paused** | Project on hold | No | Archive notes; no fork |

Record status in the [sign-off record](#3-sign-off-record-template) below.

---

## 3. Sign-Off Record Template

**Copy into the client fork or private client project** as `CLIENT-SCOPE-APPROVAL.md` — **not** into AtlasFront main (real client details stay out of the framework repo).

```markdown
# Scope Approval Record

- **Client / business:**
- **Proposal / scope version or date:**
- **Reviewer / approver name:**
- **Role:**
- **Date recorded:**
- **Recorded by:**

## Status
- **Approval status:** (from status table §2)

## Confirmed scope
- **Approved v1 site goal / primary CTA:**
- **Approved pages / site structure:** (plain language)
- **Approved sections / features:**
- **Approved homepage direction / recipe (internal):** serviceBusiness | studioPortfolio | localBusiness | productBrand | landingPage | personalBrand
- **Approved style direction / no-clone:** (summary — not logo-swap clone)
- **Approved contact outcome:** 1 | 2 | 3 — (client words)
- **Content responsibilities:** (summary)
- **Asset responsibilities:** (summary)
- **Assumptions / dependencies acknowledged:** (from proposal §1c)
- **V1 non-goals acknowledged:** Yes / No — list:
- **Excluded / deferred / gated acknowledged:** (list — proposal §1f, §1g)
- **Future-phase requests acknowledged:** (list)

## Limitations and blockers
- **Accepted limitations:** (see §11 table or “none”)
- **Launch blockers acknowledged:** (list or “none at approval”)

## Change requests (if any)
| # | Request | Classification | Decision | Next action |
| - | ------- | -------------- | -------- | ----------- |
| 1 | | | | |

## Next step
- **Next action:**
- **Fork authorized:** Yes / No
```

---

## 4. Approved To Proceed

**Requirements before “Approved to proceed”:**

| # | Confirmed |
| - | --------- |
| 1 | Proposal/scope summary reviewed by decision maker |
| 2 | Pages and features understood |
| 3 | Style direction and no-clone approach understood |
| 4 | Contact behavior understood |
| 5 | Content and asset responsibilities assigned |
| 6 | V1 non-goals acknowledged |
| 7 | Launch blockers or limitations listed (may be non-empty) |
| 8 | No unresolved major scope conflict |

**Then:**

1. Pass [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) Client Fork Start Gate  
2. [`client-fork-procedure.md`](client-fork-procedure.md)  
3. [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md)  
4. [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md)  
5. Approved implementation sprints in **client fork only**

---

## 5. Approved With Accepted Limitations

Same as §4, plus **every limitation written** in §11.

**Yellow-style acceptance** — honest documentation, not hidden debt.

| Example limitation | Preview OK? | Launch OK without fix? |
| ------------------ | ----------- | --------------------- |
| Logo pending; text name for preview | Yes | No — unless explicit launch acceptance |
| Favicon pending | Yes | Usually no |
| Gallery partial images | Yes | Depends — document |
| Contact: phone/email only (Outcome 2) | Yes | Yes if path clear |
| Contact form visible, not emailing (Outcome 1) | Yes | **No** for public launch |
| Temporary service copy | Yes | No |

**Rule:** Preview-acceptable ≠ launch-acceptable unless **explicitly** recorded as launch acceptance.

---

## 6. Changes Requested

Classify each client request:

| Classification | Revise proposal before approval? | Examples |
| -------------- | ------------------------------- | -------- |
| Clarification only | No — answer in writing | “What is FAQ?” |
| Small copy/detail | Usually no — note in scope | Wording tweak |
| Scope-neutral adjustment | Maybe — update one section | Reorder two sections |
| Scope expansion | **Yes** | Add gallery, add service pages |
| Scope reduction | **Yes** | Remove team page |
| Future-phase request | No — add to §14 of proposal | Booking later |
| Separate discovery required | **Yes** — do not silently add | Store, CMS, admin |

**Outcome 3 (provider contact):** Always revise proposal + separate implementation plan — not silent v1.

---

## 7. Scope Change Rules

**Pause implementation** and re-approve if already started when:

| Change | Action |
| ------ | ------ |
| Primary site goal changes | Return to intake |
| Primary recipe recommendation changes | Proposal revision + style check |
| Major pages added/removed | Proposal revision |
| Contact → Outcome 3 | Proposal + provider sprint scoped |
| CMS / admin / store / booking / accounts requested | §10 — not silent v1 |
| Launch date changes materially | Update proposal + expectations |
| Client insists on copying another site | Style intake + no-clone plan |
| Visual direction shifts layout/recipe | Style discovery or proposal revision |
| Required content/assets withdrawn | Blockers + client responsibilities |
| Client rejects v1 non-goals | Re-scope or stop |

Goal: **no silent scope drift**.

---

## 8. Return-To-Intake Rules

### Return to business / site-goal intake

- Business goal changes  
- Target audience changes  
- Primary visitor action changes  
- Page/feature needs unclear or contradictory  

→ [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md)

### Return to style direction intake

- Desired look/feel changes materially  
- New references conflict with approved style  
- No-clone / custom identity unresolved  
- “Make it look like [competitor URL]” as copy target  

→ [`client-style-direction-intake.md`](client-style-direction-intake.md)

### Return to proposal / scope revision

- Included pages or sections change  
- Content/asset responsibilities change  
- Contact method changes  
- V1 non-goals or future-phase list changes  

→ [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) — new version; re-approve

---

## 9. Contact Outcome Changes

| Outcome | After approval change | Action |
| ------- | --------------------- | ------ |
| **1 — Stub honest** | Stays 1 | Preview only if honest; not silent public launch |
| **2 — Alternate path** | New or stays 2 | Update proposal: primary phone/email/social/booking link |
| **3 — Provider required** | Changes to 3 | Pause launch assumptions; separate sprint in fork; [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |

Do **not** implement provider delivery in AtlasFront main during approval workflow.

---

## 10. Backoffice / Admin / CMS / Ecommerce / Booking Changes

If requested **after** initial scope approval:

| Classification | Meaning |
| -------------- | ------- |
| Still not included | Remains v1 non-goal |
| Future phase | Add to future-phase table; no implementation now |
| Needs separate discovery | New meeting; not part of public site v1 |
| Added to v1 only with explicit authorization | Separate written scope — not this approval alone |

**Not visual style** — do not fold into color/font intake.

---

## 11. Accepted Limitations Record

Maintain with sign-off record (client fork / private project):

| Limitation | Preview only? | Launch OK? | Accepted by | Fix before launch? | Owner | Date |
| ---------- | ------------- | ---------- | ----------- | ------------------ | ----- | ---- |
| | Yes / No | Yes / No / N/A | | Yes / No | | |

**Examples:**

- “Gallery has 3 of 12 images for preview.”  
- “Favicon pending — use generic until client supplies.”  
- “Contact form disabled; call and email approved.”  
- “Service copy is draft for preview only.”  
- “No booking system in v1 — external link only.”

Related at launch: [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## 12. Change Request Log

Lightweight summary table in the client fork — **no pricing**, **no automation**.

| # | Requested change | By | Date | Classification | Scope impact | Decision | Next action | Proposal § |
| - | ---------------- | -- | ---- | -------------- | ------------ | -------- | ----------- | ---------- |
| 1 | | | | | | | | |

**During implementation:** use full routing in [`client-change-request-workflow.md`](client-change-request-workflow.md) (statuses, small vs scope, proposal revision, defer/reject).

At approval time only: route per §6–§8 in this doc.

---

## 13. Client Responsibilities Confirmation

At approval, reconfirm client still owns:

- [ ] Business details accurate  
- [ ] Copy/content (or approves drafts)  
- [ ] Photos / brand assets (or documented limitations)  
- [ ] Example sites / style feedback provided  
- [ ] Contact method for visitors approved  
- [ ] Final text approval before launch  
- [ ] Legal/privacy/terms review if required  
- [ ] Launch approval when blockers cleared  
- [ ] Domain/DNS when deploy scheduled (if applicable)

---

## 14. Developer / Build Responsibilities Confirmation

After approval, build side will:

- [ ] Create client fork per procedure (when authorized)  
- [ ] Run dry-run checklist  
- [ ] Complete implementation handoff  
- [ ] Implement **only** approved scope  
- [ ] Run `lint` / `typecheck` / `build`  
- [ ] Run [`local-preview-checklist.md`](local-preview-checklist.md)  
- [ ] Run launch readiness before public go-live  
- [ ] Report blockers and limitations each sprint  

**Not promised:** generator, visual builder, unscoped CMS/store/booking.

---

## 15. Approval Record Placement

| Location | Use |
| -------- | --- |
| **AtlasFront main** (`docs/`) | Blank templates + this workflow only |
| **Client fork** `docs/CLIENT-SCOPE-APPROVAL.md` | Filled sign-off + limitations + change log |
| **Private client notes** | Equivalent if no git fork yet |

**Do not** commit real client names, approvals, or private scope details into AtlasFront main.

Historical evidence in `docs/client-kickoffs/` is frozen — not a template to copy for new clients.

---

## 16. Approval complete — ready for fork start gate

Record §3 sign-off when:

| Criterion | Done? |
| --------- | ----- |
| Proposal complete per proposal §17 | |
| Status **Approved to proceed** or **Approved with accepted limitations** | |
| Included + excluded scope confirmed in sign-off | |
| Assumptions / dependencies in sign-off | |
| Contact outcome in sign-off | |
| Gated work routed in sign-off | |
| No-clone / style confirmed | |
| Missing inputs classified (§1e) | |
| §11 limitations written if “with limitations” | |
| `CLIENT-SCOPE-APPROVAL.md` in **client fork / private PM** only | |

**Then:** [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) Client Fork Start Gate → [`client-fork-procedure.md`](client-fork-procedure.md).

---

## 16b. Stop before fork start gate

Do **not** authorize fork when:

| Condition | Action |
| --------- | ------ |
| Proposal not complete | Return to proposal §17 |
| No scope approval recorded | Complete §3 |
| Status not approved (§2) | Resolve or return per §8 |
| Included/excluded unclear | Revise proposal |
| Contact unresolved | §1d + contact gate |
| Gated work in v1 without authorization | §1c + proposal |
| Clone/copy unresolved | Style intake |
| Filled approval in AtlasFront main | §15 — private only |
| Pricing/legal/SLA needed first | Outside repo |

---

## 16c. Handoff to fork start gate

Pass to **[`client-fork-procedure.md` Client Fork Start Gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval)** (canonical) + kickoff field table + Pre-Fork Checklist:

| Handoff | Source |
| ------- | ------ |
| `CLIENT-SCOPE-APPROVAL.md` | §3 |
| Approved scope summary reference | Proposal version in sign-off |
| Contact outcome | §1d |
| Accepted limitations | §11 |
| Open change requests | §12 |
| Fork authorized: Yes | §3 footer |

---

## 16d. Handoff to implementation handoff (later)

**Not** at approval time. After:

```txt
approval → fork → client-fork-dry-run-checklist (sign-off) → client-implementation-handoff-template
```

Approval authorizes **fork and build within scope** — not launch, not deploy.

---

## 17. Implementation Start Gate

Implementation in the **client fork** may begin only when:

| # | True |
| - | ---- |
| 1 | Proposal/scope summary exists (version noted) |
| 2 | Approval status is **Approved to proceed** or **Approved with accepted limitations** |
| 3 | Accepted limitations recorded (or explicitly “none”) |
| 4 | Open change requests resolved or deferred with owner + date |
| 5 | Contact outcome clear (1, 2, or 3 scoped) |
| 6 | V1 non-goals acknowledged |
| 7 | Client responsibilities known |
| 8 | Client Fork Start Gate can pass |

If any fail → stop; use §2 status table and §8 return rules.

---

## 18. Stop Conditions (fork or implement)

**Do not fork or implement** when:

| Condition | Action |
| --------- | ------ |
| No scope approval recorded | Complete §3 sign-off |
| Approval conditional but limitations not written | Complete §11 |
| Major changes requested without proposal update | §6–§7 |
| Contact outcome unresolved | Contact gate |
| Store/CMS/admin/booking slipped into v1 without authorization | §10 |
| Client expects public launch with Outcome 1 form only | Clarify §9 |
| Client expects launch despite documented launch blockers | §5 / launch checklist |
| Copy-another-site requirement | Style intake + no-clone |
| Missing launch-critical assets with no owner | Block or limitation |
| Legal/pricing/contract questions | **Outside** AtlasFront docs — separate business process |

---

## Workflow Placement

```txt
preflight → kickoff/intake → style direction
  → proposal/scope (CLIENT-SCOPE-SUMMARY in private area)
  → approval/sign-off (CLIENT-SCOPE-APPROVAL — this doc)
  → fork start gate → fork → dry-run → implementation handoff → build
  → … preview → QA → CLIENT-LAUNCH-SIGNOFF → CLIENT-GO-LIVE-DECISION → deploy
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client approval and sign-off workflow version: Sprint 092. Evidence: [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md).*
