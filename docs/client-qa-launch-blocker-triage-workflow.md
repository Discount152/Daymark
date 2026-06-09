# Client QA And Launch Blocker Triage Workflow

Classify, track, resolve, **Yellow-accept**, or defer **QA findings** and **launch blockers** before public launch — without hiding unsafe or incomplete client work.

Related: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) §32 (limitations), §33 (future-phase), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), [`qa-checklist.md`](qa-checklist.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md), [`client-qa-launch-blocker-triage-workflow-polish-report.md`](client-qa-launch-blocker-triage-workflow-polish-report.md).

Sprint 075 — **workflow only**; no fake QA findings, launch blockers, pricing, legal terms, or automated QA/blocker tooling.

---

## 1. Purpose And Audience

**Audience:** Developer/delivery lead + client decision maker (when explaining launch risk).

**Share with the client:**

> QA and launch blocker triage helps decide what must be fixed before launch, what can wait, what you have accepted as a limitation, and what should stop the site from going public.

**Developer rules:**

- QA findings are **expected** during implementation and before launch.
- Not every QA finding blocks launch; not every preview comment is a QA finding.
- Not every launch blocker is a new feature request.
- Launch blockers must be **fixed**, **deferred from launch scope**, or **explicitly Yellow-accepted** before public launch.
- **Yellow-accepted** items copy to post-launch handoff §9 and are tracked after launch per **§32** (reference-first; LB/QA refs). **Future-phase** deferrals copy to handoff §10 snapshot, then **§33** after launch.
- **Filled QA/blocker logs live in the client fork** — not AtlasFront main.

**Not:** Commercial contract amendments, repricing, or legal sign-off (outside these docs).

---

## 2. When Triage Runs

| Trigger | Action |
| ------- | ------ |
| After implementation sprint | Run [`qa-checklist.md`](qa-checklist.md) + route smoke; log defects |
| After preview round | Convert confirmed defects from [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) |
| Before launch decision | Full pass + [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |
| Before deploy | [`first-deploy-checklist.md`](first-deploy-checklist.md) + [`deployment-runbook.md`](deployment-runbook.md) |

---

## 3. QA Finding Record Template

Copy per item into client fork `docs/CLIENT-QA-FINDINGS.md` (append) or `docs/qa-findings/QA-###.md`.

```markdown
## QA Finding — [short title]

- **Client / business:**
- **Sprint report ref:**
- **Preview feedback ref:** (PF ID if any)
- **Discovered by:**
- **Date discovered:**
- **Issue description:**
- **Affected page/route:**
- **Affected section/module:**
- **Issue type:** (see §10–§14)
- **Severity:** (see §6)
- **Status:** (see §5)
- **Owner:**
- **Required fix or decision:**
- **Related launch blocker:** (LB ID if promoted)
- **Related change request:** (CR ID if any)
- **Verification needed:** (how to confirm fix)
- **Date resolved / deferred:**
```

No pricing or legal fields.

---

## 4. Launch Blocker Record Template

Copy per item into client fork `docs/CLIENT-LAUNCH-BLOCKERS.md` (append) or `docs/launch-blockers/LB-###.md`.

```markdown
## Launch Blocker — [short title]

- **Client / business:**
- **Discovered from:** QA / preview / client / build / launch checklist
- **Blocker description:**
- **Affected page/route/module/asset/contact:**
- **Blocker category:** content / asset / contact / route / build / no-clone / legal / other
- **Severity:** P0 / P1 (see §6)
- **Owner:**
- **Required resolution:**
- **Client input needed:** Yes / No
- **Yellow acceptance possible:** Yes / No
- **Accepted limitation ref:** (if Yellow)
- **Status:** (see §5)
- **Target resolution sprint:**
- **Date resolved or accepted:**
```

---

## 5. Issue Statuses

| Status | Meaning | Impl can continue? | Launch can proceed? | Next step | Record in |
| ------ | ------- | ------------------ | ------------------- | --------- | --------- |
| **New** | Logged, not triaged | Yes | No if P0/P1 | Classify + assign owner | QA or LB log |
| **Needs clarification** | Unclear fix/owner | Pause item | No if launch-critical | One client question | QA/LB log |
| **Confirmed QA finding** | Defect, not yet blocker | Yes | Yes unless P1 | Fix or promote to LB | QA log |
| **Confirmed launch blocker** | Blocks public launch | Unrelated lanes OK | **No** | Fix or Yellow accept | LB log + launch checklist |
| **Fix in current sprint** | Scheduled now | Yes | No until resolved | Implement + verify | Sprint report §12c |
| **Fix in later sprint** | In-scope, queued | Yes | No if P1 | Queue sprint | QA/LB log |
| **Client input needed** | Waiting on client | Yes | No if launch-critical | Client task | Sprint report §14 |
| **Converted to change request** | Scope impact | Per CR | Per CR | [`client-change-request-workflow.md`](client-change-request-workflow.md) | CR log |
| **Accepted limitation** | Yellow acceptance | Yes | **Yes** if written | Document acceptance | LB log + launch checklist |
| **Deferred to future phase** | Not v1 | Yes | Yes if not launch-critical | Future table | QA/LB log |
| **Rejected / not an issue** | Won't fix / out of scope | Yes | Yes | Plain reason | QA/LB log |
| **Resolved** | Fixed and verified | Yes | Yes if was only blocker | Close + verify | QA/LB log |
| **Blocked** | Cannot proceed | No for item | No | Escalate | QA/LB log |

---

## 6. Severity / Priority Model

| Severity | Meaning | Launch |
| -------- | ------- | ------ |
| **P0** | Blocks build, preview, or critical in-scope route | **Stop** preview/deploy until fixed |
| **P1** | Blocks public launch | **Red** until fixed or Yellow accepted |
| **P2** | Important before launch; preview can continue | Fix or accept before go-live |
| **P3** | Polish / later improvement | Document; may defer post-launch |
| **Future** | Future-phase work — not v1 | Does not block v1 if scope unchanged |
| **Rejected** | Not an issue / not included | No action |

**Rules:** P0 and P1 **must** stop launch unless explicitly Yellow-accepted. P2 needs decision before Green. P3 can ship with documentation if client agrees.

---

## 7. QA Finding Vs Preview Feedback

| | Preview feedback | QA finding |
| --- | ---------------- | ---------- |
| **Source** | Client/stakeholder during review | Developer, QA pass, build, or **confirmed** defect from feedback |
| **Examples** | “Homepage feels generic” | Broken link, 404 on in-scope route, build fail |
| **Routing** | [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) | This doc |

Preview feedback **becomes** a QA finding when it identifies a **defect** (broken, wrong, missing approved behavior) — not when it is opinion, scope change, or future idea.

Log PF ID on the QA record when converted.

---

## 8. Launch Blocker Vs Preview Limitation

| | Preview limitation | Launch blocker |
| --- | ------------------ | -------------- |
| **Purpose** | Document draft gaps for internal review | Prevent public launch until resolved or accepted |
| **Examples** | Partial gallery, temp copy, honest 501 contact | Build fail, missing final contact path, high no-clone risk |
| **Work continues?** | Usually yes | Unrelated lanes yes; launch **no** |
| **Record** | Sprint report §13 “Preview limitation” | `CLIENT-LAUNCH-BLOCKERS.md` + launch checklist |

**Preview limitation** ≠ **launch blocker** unless the client expects go-live with that gap — then promote to blocker or Yellow acceptance.

---

## 9. Accepted Limitation / Yellow Acceptance Handling

Yellow launch gate per [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md): launch only with **written acceptance** of documented limitations.

Each acceptance records:

| Field | Value |
| ----- | ----- |
| Limitation | Plain description |
| Preview-only vs launch-accepted | Preview OK / Launch accepted |
| Accepted by | Client name/role |
| Date accepted | |
| Risk remains | What user still experiences |
| Post-launch follow-up | Yes / No — owner |
| Related records | QA-### / LB-### / PF-### |
| Launch checklist row | Which item marked **Accepted limitation** |

**Rules:**

- Accepted limitation ≠ ignored — it is **written down**.
- Some items OK for preview but **not** for public launch until accepted or fixed.
- Public launch acceptance must be **explicit** (email, sign-off note, or launch checklist).

---

## 10. Content QA / Blocker Handling

| Issue | Typical classification |
| ----- | ---------------------- |
| Missing homepage/about copy | Client input / launch blocker if launch-critical |
| Incomplete services / details | QA finding or blocker |
| Missing FAQ/testimonials/team | Client input or P2 |
| Wrong metadata | QA finding |
| Privacy/terms still starter | Launch blocker if legally required |

Route to: QA finding → fix | client input | launch blocker | Yellow accept | future phase | reject.

---

## 11. Asset / Visual QA / Blocker Handling

Readiness states: **Draft / Starter** | **Local Client Preview** | **Public Launch Candidate** — [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md).

| Issue | Route |
| ----- | ----- |
| Logo/favicon/OG missing | Preview limitation or launch blocker |
| Broken image path | QA finding (P0/P1) |
| Licensing unclear | Launch blocker until client confirms |
| Still looks like starter | No-clone — §15 |
| Token change regression | [`token-change-safety-gate.md`](token-change-safety-gate.md) + [`visual-qa-checklist.md`](visual-qa-checklist.md) |

Classify: preview-acceptable | launch-blocking | Yellow accepted | change request | future phase.

---

## 12. Contact QA / Blocker Handling

Outcomes per [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md):

| Outcome | Label |
| ------- | ----- |
| **1** | Stub / honest limitation |
| **2** | Alternate contact path |
| **3** | Provider implementation required |

| Issue | Route |
| ----- | ----- |
| Contact path missing | Launch blocker |
| Wrong phone/email/social | QA finding |
| Form shows fake success on 501 | Launch blocker (P1) |
| Outcome 1 treated as launch-ready without honesty | Launch blocker |
| Outcome 3 needed, not scoped | Stop — CR + provider sprint |

Do **not** silently implement provider delivery.

---

## 13. Route / Build / Verification Blocker Handling

Run before triage closes:

```bash
git status
pnpm lint
pnpm typecheck
pnpm build
```

Plus manual route smoke per [`qa-checklist.md`](qa-checklist.md) and sprint report §7.

| Failure | Severity |
| ------- | -------- |
| lint / typecheck / build fail | **P0** launch blocker |
| In-scope route 404 / broken | **P1** unless Yellow |
| Wrong nav to approved page | QA → P1 if launch-critical |
| sitemap/robots wrong origin at launch | P1/P2 |
| Deploy checklist failure | **P1** until resolved |

No automated route smoke tooling — manual only.

---

## 14. Accessibility / Usability QA Handling

| Issue | Route |
| ----- | ----- |
| Poor contrast / unreadable text | QA; P1 if launch-critical |
| Broken mobile layout | QA / P1 |
| Missing alt on meaningful images | QA / P2 |
| Confusing nav | QA; CR if IA change |
| Keyboard/focus issues | QA; P1 if severe |

Use [`visual-qa-checklist.md`](visual-qa-checklist.md) where visual. Accessibility is not optional decoration near launch.

---

## 15. No-Clone / Visual Differentiation Blocker Handling

**Rule:** Same framework quality system. Different client visual identity.

| Situation | Route |
| --------- | ----- |
| Still too close to starter near launch | **Launch blocker** |
| Looks like another client with logo swap | Launch blocker + differentiation sprint |
| “Copy competitor exactly” | **Stop** — reject; style clarification |
| Minor spacing/color tweak | QA / P3 |
| Borrowed section pattern in scope | Document in handoff; CR if scope change |

---

## 16. Future-Phase / Deferred Issue Handling

| Request | Classification |
| ------- | -------------- |
| Gallery lightbox, CMS, booking, store, admin, portal | **Future phase** — not v1 |
| Provider contact when not approved | Future or Outcome 3 scope |
| Motion library, automation | Future |

**Deferred** = real but not in this launch. Does not block v1 unless client made it launch-critical and scope was updated via CR.

Record in future-phase table in client fork handoff (§10 snapshot) — do not implement silently. **After launch:** ongoing tracking in post-launch **§33**.

---

## 17. Triage Routing Rules (Examples)

| Finding | Route |
| ------- | ----- |
| Broken in-scope route | QA → launch blocker (P1) |
| Missing approved content | Client input / launch blocker |
| Missing image during early preview | Preview limitation |
| Missing gallery when gallery is primary proof | Launch blocker |
| Provider form requested | CR → Outcome 3 |
| Booking/store/admin | Future phase / discovery |
| Site feels generic at go-live | No-clone launch blocker |
| Copy typo | QA / current sprint |
| Build fails | P0 blocker |
| Client accepts favicon delay for launch | Yellow acceptance |

---

## 18. Record Placement

| Location | Content |
| -------- | ------- |
| **AtlasFront `docs/`** | This workflow + blank templates only |
| **Client fork `docs/CLIENT-QA-FINDINGS.md`** | Filled QA findings + summary table |
| **Client fork `docs/CLIENT-LAUNCH-BLOCKERS.md`** | Filled launch blockers + Yellow acceptances |
| **Private PM** | Optional mirror |

**Do not** commit real client QA/blocker details into AtlasFront main.

---

## 19. Implementation Sprint Report Integration

Update [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) **§12c** each sprint:

| Item | Notes |
| ---- | ----- |
| New QA findings (QA-###) | Severity + status |
| New launch blockers (LB-###) | P0/P1 |
| Blockers resolved | |
| Blockers Yellow-accepted | Link acceptance text |
| Blockers deferred / rejected | |
| QA → change request | CR IDs |
| Launch gate color | Green / Yellow / Red |
| Open P0/P1 count | Must be 0 for Green |

Align §13 preview limitations / launch blockers table with LB log — no hidden blockers.

---

## 20. Preview Feedback Integration

Per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md):

| Feedback outcome | Triage action |
| ---------------- | ------------- |
| Confirmed defect | Create QA-###; promote to LB-### if P1 |
| Launch-critical gap | Create LB-### directly |
| Scope change | Convert to CR — not only QA |
| Opinion / future idea | Stay feedback or defer |
| Rejected | Close PF + QA if opened |

Every PF converted to QA/LB must appear in sprint report §12b and §12c.

---

## 21. Launch Readiness Integration

| Gate | Rule |
| ---- | ---- |
| **Green** | No unresolved P0/P1; Yellow items documented |
| **Yellow** | Written acceptances for each P1-equivalent limitation |
| **Red** | Any unresolved P1 without acceptance |

Docs:

- [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) — authoritative pre-launch rows
- [`first-deploy-checklist.md`](first-deploy-checklist.md) — deploy gate
- [`deployment-runbook.md`](deployment-runbook.md) — execution

**Do not** mark launch checklist **Ready** while P0/P1 blockers are hidden in sprint prose only.

---

## 22. Stop Conditions

**Stop implementation or launch prep** when:

| Condition | Action |
| --------- | ------ |
| Build / typecheck / lint fails | Fix P0 first |
| Route smoke fails on launch-critical route | LB until fixed |
| Unclassified P0/P1 blocker | Triage first |
| Contact path unresolved for approved outcome | Contact gate |
| Outcome 3 needed, not scoped | CR + provider sprint |
| Launch-critical content/assets missing | LB or Yellow |
| High no-clone risk | Differentiation or accept |
| Client has not accepted known limitations | Get written acceptance |
| CMS/store/booking without authorization | Future phase / CR |
| Requires AtlasFront Core in main | Governed sprint |
| Pricing/legal/payment ask | Outside docs |

---

## Master Log Tables (Client Fork)

**QA findings** — append to `CLIENT-QA-FINDINGS.md`:

| ID | Date | Title | Type | Severity | Status | Owner | Promoted to LB? |
| -- | ---- | ----- | ---- | -------- | ------ | ----- | --------------- |
| QA-001 | | | | P2 | New | | |

**Launch blockers** — append to `CLIENT-LAUNCH-BLOCKERS.md`:

| ID | Date | Title | Category | Severity | Status | Yellow? | Launch gate |
| -- | ---- | ----- | -------- | -------- | ------ | ------- | ----------- |
| LB-001 | | | | P1 | New | No | Red |

---

## Workflow Placement

```txt
preview feedback → QA pass (qa-checklist + visual QA)
  → log QA findings + launch blockers (this doc)
  → triage: fix / defer / accept / reject / CR
  → update sprint report §12c + launch checklist
  → launch sign-off + go-live decision — client-launch-signoff-go-live-decision-workflow.md
  → deploy only when Green/Yellow per deployment-runbook.md
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client QA and launch blocker triage workflow version: Sprint 075.*
