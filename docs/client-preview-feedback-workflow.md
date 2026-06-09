# Client Preview Feedback Workflow

Collect, classify, and route **client feedback after a local or internal preview** — without silent scope creep.

Related: [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-change-request-workflow.md`](client-change-request-workflow.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`qa-checklist.md`](qa-checklist.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`client-preview-feedback-workflow-polish-report.md`](client-preview-feedback-workflow-polish-report.md).

Sprint 074 — **workflow only**; no fake preview, feedback, pricing, legal terms, or automated feedback tooling.

---

## 1. Purpose And Audience

**Audience:** Developer/delivery lead + client reviewer (when explaining what happens next).

**Share with the client:**

> Preview feedback captures what you notice during review so we can decide whether it is a small correction, a QA issue, a change request, a launch blocker, or future work.

**Developer rules:**

- Preview feedback is **expected** after [`local-preview-checklist.md`](local-preview-checklist.md) passes for a draft.
- Feedback is **not** automatically a scope change or launch blocker.
- Feedback must be **written down** before implementation continues on ambiguous items.
- Some feedback fits the **current implementation sprint**; some becomes a **change request**; some is **QA**; some is **deferred** or **rejected**.
- **Filled feedback logs live in the client fork** (or private PM) — not AtlasFront main.

**Not:** Commercial contract amendments, repricing, or legal sign-off (outside these docs).

---

## 2. When Feedback Is Collected

| Trigger | Action |
| ------- | ------ |
| Local preview ready | Client/stakeholder reviews draft URL per [`local-preview-checklist.md`](local-preview-checklist.md) |
| After implementation sprint | Optional preview round before next sprint |
| Before launch decision | Final preview round — stricter launch vs preview distinction |

Record **preview date** or **preview version** (commit hash, branch, or “preview #2”) on each feedback item.

---

## 3. Feedback Record Template

Copy per item into client fork `docs/CLIENT-PREVIEW-FEEDBACK.md` (append) or one file per item under `docs/preview-feedback/PF-###.md`.

```markdown
## Preview Feedback — [short title]

- **Client / business:**
- **Preview date / version:**
- **Related sprint report:** (e.g. `docs/sprint-reports/SPRINT-002.md`)
- **Submitted by:**
- **Date submitted:**
- **Recorded by:**

### Feedback (client language)
- **Description:**
- **Affected page/route:**
- **Affected section/module:**
- **Affected area:** content / asset / visual / contact / route / nav / functionality

### Processing
- **Classification:** (see §5)
- **Priority:** (see §14)
- **Status:** (see §4)
- **Decision:**
- **Owner:**
- **Related change request:** (CR ID if converted)
- **Related launch blocker:** (yes/no + note)
- **Date resolved / deferred:**
```

No pricing or legal fields.

---

## 4. Feedback Statuses

| Status | Meaning | Implementation can continue? | Next step | Record in |
| ------ | ------- | ---------------------------- | --------- | --------- |
| **New** | Logged, not triaged | Yes, for unrelated lanes | Classify + route | Feedback log |
| **Needs clarification** | Ambiguous ask | Pause this item | Ask client one focused question | Feedback log |
| **Accepted for current sprint** | In-scope fix now | Yes | Implement + verify | Sprint report §12b |
| **Accepted for later sprint** | In-scope, not now | Yes | Queue next sprint | Feedback log + handoff |
| **Converted to change request** | Scope or process change | Per CR workflow | [`client-change-request-workflow.md`](client-change-request-workflow.md) | CR log |
| **Converted to QA fix** | Defect, not scope | Yes | Fix + QA pass | Sprint report + QA notes |
| **Converted to launch blocker** | Blocks public launch | Only unrelated lanes | Launch checklist | Launch + sprint report §13 |
| **Deferred to future phase** | Out of v1 | Yes | Future-phase table | Feedback log |
| **Rejected / not included** | Out of scope | Yes | Document reason | Feedback log |
| **Returned to intake** | Goal/audience unclear | Stop broad work | Kickoff/intake | Private client area |
| **Returned to style discovery** | Visual direction shift | Stop visual lanes | [`client-style-direction-intake.md`](client-style-direction-intake.md) | Style intake |
| **Returned to proposal revision** | v1 scope change | Pause v1 expansion | Proposal template | Proposal doc |
| **Returned to implementation handoff** | Lanes/blockers outdated | Pause until handoff updated | Handoff template | Fork handoff |
| **Resolved** | Done and verified | Yes | Close item | Feedback log |
| **Blocked** | Cannot proceed without external input | No for this item | Escalate owner | Feedback log |

---

## 5. Feedback Classifications

| Classification | Typical routing |
| -------------- | ---------------- |
| **Copy/content correction** | Current/later sprint if in approved scope |
| **Content missing** | Client input needed or current sprint if approved |
| **Asset/image replacement** | Client asset pending or sprint wiring |
| **Visual style adjustment** | Current sprint if minor; style intake if direction shift |
| **No-clone / brand identity concern** | Visual differentiation work — §11 |
| **Layout/section order feedback** | Current sprint or CR if new sections |
| **Route/page feedback** | §12 — CR if add/remove page |
| **Navigation/footer feedback** | QA if broken; CR if new nav scope |
| **Contact behavior feedback** | §10 — gate if outcome changes |
| **Gallery/media feedback** | Asset workflow + visual QA |
| **Mobile/responsive issue** | QA fix / launch blocker if severe |
| **Accessibility/usability issue** | QA fix; launch blocker if launch-critical |
| **QA bug/defect** | §7 — fix in sprint |
| **Launch blocker** | §8 — launch checklist |
| **Scope change request** | Convert to CR — §6 |
| **Future-phase idea** | Defer — do not implement in v1 |
| **Out of scope / not accepted** | Rejected |

---

## 6. Feedback Vs Change Request

**Keep as preview feedback** (may still need work) when:

- It clarifies **already-approved** scope (wording, placement, approved assets).
- It corrects a **bug** or broken behavior (route as QA — §7).
- It identifies **missing approved** content/assets with known owner.
- It improves an approved page/section **without** adding pages, modules, or outcomes.

**Convert to a change request** when:

- It adds a **new page**, **module**, or **feature**.
- It changes the **approved contact outcome** (1 → 2 → 3).
- It changes **primary visual direction** or v1 non-goals.
- It adds **admin/CMS/ecommerce/booking/accounts**.
- It changes **approved responsibilities** or requires **AtlasFront Core** work.

**Rule:** If unsure, log as feedback first, classify within one business day, then convert to CR if scope impact is confirmed.

**Full CR model:** [`client-change-request-workflow.md`](client-change-request-workflow.md).

---

## 7. Feedback Vs QA Defect

**QA defect** = build or implementation does not match **approved** behavior or breaks usability.

| Example | Route |
| ------- | ----- |
| Broken link | QA fix — current sprint |
| Route 404 where page in scope | QA fix or launch blocker |
| Image broken / layout collapse on mobile | QA fix |
| Wrong metadata on live route | QA fix |
| Contact path does not match **approved** outcome | QA fix or contact gate |
| Nav/footer wrong vs approved IA | QA fix |

QA defects **do not** automatically change scope. Log in feedback log with classification **QA bug/defect**, status **Converted to QA fix**, and reflect in [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12b and §16.

**QA reference:** [`qa-checklist.md`](qa-checklist.md), [`visual-qa-checklist.md`](visual-qa-checklist.md).

---

## 8. Feedback Vs Launch Blocker

**Launch blocker** = public launch must not proceed until fixed **or** explicitly **Yellow accepted** per [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

| Example | Type |
| ------- | ---- |
| Final contact path missing when launch requires it | Launch blocker |
| Launch-critical page broken | Launch blocker |
| Required client content missing with no deferral | Launch blocker |
| Final logo/visual missing when launch depends on it | Launch blocker |
| Gallery incomplete when gallery is primary proof | Launch blocker |
| Privacy/terms unresolved when legally required | Launch blocker |
| High no-clone risk at go-live | Launch blocker |
| Client has not approved launch-critical visual direction | Launch blocker |
| lint / typecheck / build / route smoke failure | Launch blocker |

**Preview limitation** = acceptable for **internal draft review** (starter copy, 501 contact, placeholder assets) — document in sprint report §13; **not** the same as launch blocker unless client expects go-live anyway.

**Accepted limitation** = written Yellow acceptance on launch checklist.

---

## 9. Content Feedback Handling

| Feedback type | Route |
| ------------- | ----- |
| Copy correction (approved page) | Current or later sprint |
| Missing page copy | Client needed / launch blocker if launch-critical |
| Service/FAQ/testimonial/team edits | Current sprint if in scope |
| Gallery captions | Current sprint or client input |
| Metadata/SEO snippets | Developer sprint |
| Privacy/terms/legal copy | Client + legal review; launch blocker if required |

If copy change implies **new pages or sections** → change request.

---

## 10. Asset / Visual Feedback Handling

Use readiness states from [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md):

- **Draft / Starter**
- **Local Client Preview**
- **Public Launch Candidate**

| Feedback | Route |
| -------- | ----- |
| Logo/favicon/OG not ready | Client responsibility or sprint wiring |
| Wrong/stock image | Asset replacement sprint |
| Brand color / font tweak (in scope) | Current sprint |
| Token/theme change | [`token-change-safety-gate.md`](token-change-safety-gate.md) + visual QA |
| “Looks like starter” | §11 — no-clone work |

Classify: **preview-acceptable** | **launch-blocking** | **Yellow accepted** | **scope-changing (CR)** | **future phase**.

**References:** [`asset-starter-pack.md`](asset-starter-pack.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

---

## 11. Contact Feedback Handling

Use outcomes from [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md):

| Outcome | Label |
| ------- | ----- |
| **1** | Stub / honest limitation |
| **2** | Alternate contact path |
| **3** | Provider implementation required |

| Situation | Route |
| --------- | ----- |
| Same outcome — copy/path/visibility tweak | Current sprint |
| Outcome change (e.g. wants live email form) | **Stop** — contact gate + **change request** |
| Requests provider-backed delivery | Mark **Outcome 3**; separate provider sprint/scope |
| Treats 501/stub as “broken” at preview | Explain preview limitation; at launch use Outcome 1/2 acceptance |

Do **not** silently implement provider delivery in v1.

---

## 12. No-Clone / Visual Identity Feedback Handling

**Rule:** Same framework quality system. Different client visual identity.

| Client says | Route |
| ----------- | ----- |
| “Too generic” / “looks like starter” | Visual differentiation sprint; document in sprint report §17 |
| “Looks like [competitor/other site]” | Clarify no-copy/no-clone; style intake if direction unclear |
| “Does not feel like our brand” | Return to style direction or handoff update |
| “Copy this site exactly” | **Stop** — reject; offer reference-only mood direction |
| “Borrow this section idea” | OK if in scope; else change request |
| Minor tweak (color, spacing) | Current/later sprint if inside approved style |

High no-clone risk near launch → **launch blocker** until addressed or Yellow accepted.

---

## 13. Route / Page Feedback Handling

| Feedback | Route |
| -------- | ----- |
| Missing page in v1 scope | Change request + proposal revision if not approved |
| Remove page | Change request if scope impact |
| Wrong nav order / label | QA if approved IA; CR if IA change |
| Service detail wrong | Content or QA |
| 404 on in-scope route | QA defect / launch blocker |
| Extra page “nice to have” | Future phase or reject |

Route decisions must match **approved scope** ([`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md)).

---

## 14. Priority / Severity

Lightweight — not a full PM system.

| Priority | Meaning |
| -------- | ------- |
| **P0** | Blocks preview or build (fix immediately) |
| **P1** | Blocks public launch |
| **P2** | Important before launch; preview can continue |
| **P3** | Nice-to-have / later sprint |
| **Future** | Future phase only |
| **Rejected** | Not included in v1 |

---

## 15. Feedback Routing Rules (Examples)

| Feedback | Route |
| -------- | ----- |
| Simple copy correction | Current or next implementation sprint |
| Missing approved asset | Client responsibility pending |
| Broken route | QA defect → launch blocker if launch-critical |
| New page request | Change request → proposal revision |
| Style direction shift | Style intake or proposal revision |
| Live contact form / provider | Outcome 3 + separate scope |
| Booking / store / admin | Future phase or CR — not silent v1 |
| Generic/clone concern | Visual differentiation before launch |
| Feature outside v1 | Future-phase record |
| Duplicate of logged CR | Link CR; close feedback as resolved |

---

## 16. Feedback Log Placement

| Location | Content |
| -------- | ------- |
| **AtlasFront `docs/`** | This workflow + blank templates only |
| **Client fork `docs/CLIENT-PREVIEW-FEEDBACK.md`** | Filled feedback + summary table |
| **Client fork `docs/preview-feedback/PF-###.md`** | Optional one file per item |
| **Private PM tool** | Optional mirror |

**Do not** commit real client preview notes into AtlasFront main.

---

## 17. Implementation Sprint Report Integration

Each client implementation sprint report should include **§12b Preview Feedback Status** per [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md):

| Item | Notes |
| ---- | ----- |
| New preview feedback received | Link PF IDs |
| Accepted into this sprint | |
| Converted to change request | CR IDs |
| Converted to QA defect | |
| Converted to launch blocker | |
| Deferred / rejected | |
| Resolved this sprint | |
| Impact on preview limitations | §13 |
| Impact on launch blockers | §13 |

Update report **after** preview round when feedback drives the next sprint.

---

## 18. Launch Readiness Integration

After routing feedback, run QA/blocker triage per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) so P0/P1 items are in `CLIENT-LAUNCH-BLOCKERS.md`.

Preview feedback updates launch posture:

| Question | Doc |
| -------- | --- |
| Does this block launch? | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |
| Preview-only OK? | [`local-preview-checklist.md`](local-preview-checklist.md) |
| Yellow acceptance needed? | Launch checklist sign-off |
| Route/visual QA needed? | [`qa-checklist.md`](qa-checklist.md), [`visual-qa-checklist.md`](visual-qa-checklist.md) |
| Client approval needed? | Approval workflow |

**Green / Yellow / Red** launch gate outcomes stay authoritative; feedback does not override written scope approval without CR + revision.

---

## 19. Stop Conditions

**Pause implementation** when:

| Condition | Action |
| --------- | ------ |
| Feedback changes primary site goal | Return to intake |
| Major unapproved visual direction | Style intake / proposal revision |
| “Copy this site exactly” | Reject; clarify no-clone |
| CMS/store/booking/admin without authorization | §15 — future phase |
| Contact → Outcome 3 without provider plan | Contact gate + CR |
| Unlogged or unclassified feedback | Log + classify first |
| Unresolved launch blocker from feedback | Launch checklist |
| High no-clone risk near launch | Visual plan |
| Requires Core change in main | Governed sprint |
| Client treats preview limitations as launch-ready | Reconcile preview vs launch docs |
| Pricing/legal/payment ask | Outside AtlasFront docs |

---

## Master Log Table (Client Fork)

Append to `CLIENT-PREVIEW-FEEDBACK.md`:

| ID | Date | Title | Classification | Priority | Status | Owner | Blocks launch? |
| -- | ---- | ----- | -------------- | -------- | ------ | ----- | -------------- |
| PF-001 | | | | P2 | New | | |

---

## Workflow Placement

```txt
implementation sprint → sprint report
  → local preview (local-preview-checklist)
  → collect preview feedback (this doc)
  → classify → route (correction / QA / CR / blocker / defer / reject)
  → update sprint report + launch readiness
  → next implementation sprint (approved scope only)
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client preview feedback workflow version: Sprint 074.*
