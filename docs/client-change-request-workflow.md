# Client Change Request Workflow

Log, classify, and route **client-requested changes** after scope approval — during implementation sprints in the **client fork**.

Related: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) (routine post-launch updates — not CR), [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) (preview notes — convert to CR when scope changes), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`client-change-request-workflow-polish-report.md`](client-change-request-workflow-polish-report.md).

Sprint 072 — **workflow only**; no pricing, legal terms, automation, or fake change requests.

---

## 1. Purpose And Audience

**Audience:** Developer/delivery lead + client decision maker (when explaining impact).

**Share with the client:**

> A change request is any update asked for **after** the approved scope. Some changes are small and can fit the current work; others are large enough that we pause, update the plan, or move them to a later phase.

**Developer rules:**

- Changes are normal — still **write them down**.
- Small changes may continue in the current sprint if safe.
- Scope changes need proposal revision, handoff update, or return to intake/style.
- Future-only work must not silently enter v1.
- **Filled change logs live in the client fork** — not AtlasFront main.

**Not:** Commercial contract amendments or repricing (outside these docs).

**After launch:** Routine updates use **`MNT-###`** per post-launch §14–§30. **Known limitations** that need scope change → **this** workflow (`CR-###`) per post-launch **§32** (not silent MNT). **Future-phase items** → post-launch **§33**; if promoted into active scope-changing work, route through **`CR-###`** here (some promotions need **new phase / re-intake** instead). **Upstream updates** from AtlasFront main that change scope, contact outcome, or modules → **CR-###** before implement — see [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) + post-launch §34. When converting: MNT **Converted to change request** + **CR-###**; update §32/§33 register status.

---

## 2. Change Request Record Template

Copy per request into client fork `docs/CLIENT-CHANGE-REQUESTS.md` (append) or one file per request.

```markdown
## Change Request — [short title]

- **Client / business:**
- **Proposal / scope version:**
- **Approval record date:**
- **Requested by:**
- **Date requested:**
- **Recorded by:**

### Request (client language)
- **Description:**
- **Affected pages/sections:**
- **Affected content / assets / contact / style / functionality:**

### Processing
- **Classification:** (see §4)
- **Status:** (see §3)
- **Impact summary:**
- **Decision:**
- **Required follow-up:**
- **Owner:**
- **Date resolved / deferred:**
```

No pricing or legal fields.

---

## 3. Change Request Statuses

| Status | Meaning | Implementation may continue? | Next action |
| ------ | ------- | ------------------------------ | ----------- |
| **New** | Logged; not triaged | Yes (unaffected areas only) | Classify §4 |
| **Needs clarification** | Unclear ask | Pause affected work | Ask client; update record |
| **Accepted into current scope** | Fits approved v1 | Yes | Implement in current sprint |
| **Accepted with limitation** | Accepted; documented limit | Yes | Update limitations table |
| **Deferred to later sprint** | Valid; not this sprint | Yes (other lanes) | Handoff § lanes |
| **Deferred to future phase** | Post-v1 | Yes (v1 scope) | Future-phase table |
| **Rejected / not included** | Out of v1 or not accepted | Yes (v1 scope) | Record reason §14 |
| **Returned to intake** | Goal/audience changed | **Pause** | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) |
| **Returned to style discovery** | Major visual shift | **Pause** visual lanes | [`client-style-direction-intake.md`](client-style-direction-intake.md) |
| **Returned to proposal revision** | Scope document stale | **Pause** until re-approved | [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) |
| **Returned to implementation handoff** | Lanes/blockers changed | Pause until handoff updated | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) |
| **Blocked** | Depends on external input | Pause affected work | Owner + date |
| **Resolved** | Done | Yes | Close record |

Also maintain summary log in [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) §12 (table rows).

---

## 4. Change Classifications

| Classification | Typical routing |
| -------------- | --------------- |
| Clarification only | Answer; update notes; continue |
| Small copy/content edit | Current sprint if safe |
| Asset replacement | Asset/visual workflow; current sprint |
| Style/visual adjustment | Minor → sprint; major → style intake §11 |
| Section/order adjustment | Scope-neutral → handoff; else proposal §7 |
| Route/page change | Proposal revision |
| Feature/module change | Proposal or future phase |
| Contact outcome change | Contact gate §9 |
| Launch requirement change | Proposal + launch checklist |
| Backoffice/admin/CMS/ecommerce/booking | §10 — not silent v1 |
| Future-phase request | §13 defer table |
| Framework/Core candidate | §12 — backlog only |
| Out of scope / not accepted | §14 reject |

---

## 5. Small Change Vs Scope Change

### Small changes (record + often continue)

- Copy correction on approved page  
- Swap approved image  
- Minor CTA label  
- FAQ answer tweak  
- Testimonial swap (with permission)  
- Phone/email/social link update  
- Clarify existing service text  

**Usually:** no proposal revision; log in change request + sprint report.

### Scope changes (pause + revise plan)

- New page or route  
- New module (gallery, team, etc.)  
- Primary site goal change  
- Recipe direction change  
- Major visual direction change  
- Contact Outcome 2 → **3**  
- Booking, store, CMS, admin, accounts  
- Framework/Core change in main  

**Usually:** proposal revision and/or re-approval before continuing affected work.

---

## 6. Routing Rules

```txt
Clarification only          → notes; continue
Small copy/content          → current sprint
Asset replacement           → visual/asset docs + sprint
Style/visual (minor)        → sprint + visual QA if tokens
Style/visual (major)        → style intake
Section/order (neutral)     → update handoff lanes
Section/order (scope)       → proposal revision
Route/page                  → proposal revision
Feature/module              → proposal or future phase
Contact outcome             → §9
CMS/store/booking/admin     → §10
Core reuse idea             → §12 backlog candidate
```

When in doubt, treat as **scope change** and pause.

---

## 7. Proposal Revision Triggers

**Revise proposal and re-approve** before continuing affected implementation when:

| Trigger | Example |
| ------- | ------- |
| Pages/routes added or removed | Add `/gallery` |
| Sections/features change materially | Add testimonials module |
| Contact behavior changes | Form must email (Outcome 3) |
| v1 non-goals change | Client wants blog in v1 |
| Future-phase item moves into v1 | Store in v1 |
| Client/developer responsibilities shift | Client will not supply copy |
| Launch requirements change | Hard launch date with missing assets |
| Accepted limitations change | Limitation removed without replacement |
| Approval assumptions invalidated | “Ignore previous non-goals” |

Update [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) sign-off after re-approval.

---

## 8. Return-To-Intake / Style / Handoff Rules

### Return to intake

- Primary goal, audience, or visitor action changes  
- Feature set no longer matches original intent  

→ [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md)

### Return to style discovery

- Substantial visual direction change  
- No-clone requirement changes  
- Conflicting new references  
- “Copy competitor site” request  

→ [`client-style-direction-intake.md`](client-style-direction-intake.md)

### Return to implementation handoff

- Approved scope still valid  
- Sprint lanes, sequencing, or blockers changed  

→ [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md)

---

## 9. Contact Outcome Change Handling

| Change | Action |
| ------ | ------ |
| Stays **Outcome 1** | Honest preview limitation; not silent launch |
| To **Outcome 2** | Update proposal + handoff; confirm primary path |
| To **Outcome 3** | Pause launch; provider sprint scoped; [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |

Do not implement provider in AtlasFront main in this workflow.

---

## 10. Backoffice / Admin / CMS / Ecommerce / Booking Changes

| Decision | Meaning |
| -------- | ------- |
| Still not included | v1 unchanged |
| Future phase | Defer §13 |
| Needs separate discovery | Meeting; architecture outside public site |
| Added to v1 only with explicit authorization | New scope doc + re-approval |
| Rejected / not included | §14 |

May inform long-term [`framework-backlog.md`](framework-backlog.md) — not automatic Core work.

---

## 11. Visual Differentiation / No-Clone Changes

| Request type | Route |
| ------------ | ----- |
| Minor color/image tweak | Current sprint + [`visual-qa-checklist.md`](visual-qa-checklist.md) if tokens |
| Major style shift | Style intake |
| “Look like starter” / copy competitor | Stop; clarify no-clone |
| Borrow another recipe section | Update handoff borrowed patterns |
| “Too generic” near launch | Asset + copy + layout plan |

**Rule:** Same framework quality system. Different client visual identity.

---

## 12. Framework / Core Candidate Handling

If a change suggests **reusable** AtlasFront improvement:

1. Implement in **client fork** only for this client unless authorized.  
2. Log candidate per [`framework-candidate-capture-workflow.md`](framework-candidate-capture-workflow.md) → [`framework-backlog.md`](framework-backlog.md) via [`sprint-decision-checklist.md`](sprint-decision-checklist.md).  
3. Do **not** silently patch AtlasFront main from client fork.  

Examples: recurring section variant, intake field, gallery friction, contact provider pattern, admin pattern.

**Future-gated:** package extraction, generator, CLI, runtime validation, config recipe switcher.

---

## 13. Deferred / Future-Phase Requests

| Field | Value |
| ----- | ----- |
| Request | |
| Why deferred | |
| Target phase (post-v1 / after launch / TBD) | |
| Dependencies | |
| Blocks current launch? | Yes / No |
| Recorded in | Proposal §14 + change log |

Deferred ≠ included now. Deferred ≠ forgotten.

**After launch:** Track deferred and promoted items in post-launch **§33** ([`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md)). Promotion into current scope usually → **`CR-###`**; some items → new phase/re-intake; some remain deferred or rejected.

---

## 14. Rejected / Not Included Requests

Record plainly (no legal dispute language):

| Reason | Example |
| ------ | ------- |
| Outside v1 non-goals | Online store |
| Outside AtlasFront product | Custom mobile app |
| Conflicts with approved scope | Second homepage |
| Duplicate | Already in scope |
| Copy-another-site | Rejected; offer style intake |
| Pricing/legal/business | Outside AtlasFront docs — separate process |

Status: **Rejected / not included**.

---

## 15. Change Request Log Placement

| Location | Content |
| -------- | ------- |
| **AtlasFront `docs/`** | This workflow + blank templates only |
| **Client fork `docs/CLIENT-CHANGE-REQUESTS.md`** | Filled requests + summary table |
| **Private PM tool** | Optional mirror |

**Do not** commit real client change details into AtlasFront main.

---

## 16. Implementation Sprint Report Integration

Each client implementation sprint report must include:

| Item | Notes |
| ---- | ----- |
| New change requests received | Link to CR IDs |
| Accepted into this sprint | |
| Deferred (sprint / future phase) | |
| Requiring proposal revision | Pause note |
| Returned to intake/style/handoff | |
| Rejected / not included | |
| Impact on launch blockers | |
| Impact on preview limitations | |

Fill in [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12 (and handoff §13 summary).

---

## 17. Stop Conditions

**Pause implementation** when:

| Condition | Action |
| --------- | ------ |
| Primary site goal changes | Return to intake |
| Major unapproved feature | Proposal revision |
| CMS/store/booking/admin without authorization | §10 |
| Contact → Outcome 3 without provider plan | §9 |
| No-clone / copy-site conflict | §11 |
| Requires Core change in main | §12 — governed sprint |
| New launch blocker | Launch checklist |
| Conflicts with v1 non-goals | Re-scope or reject |
| Pricing/legal/payment ask | Outside docs |

---

## Master Log Table (Client Fork)

Append to `CLIENT-CHANGE-REQUESTS.md`:

| ID | Date | Title | Classification | Status | Owner | Blocks launch? |
| -- | ---- | ----- | -------------- | ------ | ----- | -------------- |
| CR-001 | | | | New | | |

---

## Workflow Placement

```txt
approval sign-off
  → fork → dry-run → implementation handoff
  → implementation sprints (this doc active)
  → local preview → preview feedback (classify; convert to CR when needed)
  → each sprint: log changes → route → report
  → launch when blockers clear
  → post-launch: maintenance log; CR when scope changes
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client change request workflow version: Sprint 072.*
