# Real Client Engagement Preflight Packet

Reusable checklist used **immediately before** formal real-client discovery/intake begins — after product gate + **[authorized start readiness](authorized-real-client-start-readiness-packet.md) Go**, and **before** [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) / [`client-intake-packet.md`](client-intake-packet.md).

Related: [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md), [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md), [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-intake-packet.md`](client-intake-packet.md), [`gated-work-registry.md`](gated-work-registry.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

Sprint 089 — **template only** in AtlasFront main. **Do not** store filled preflight rows, client names, or private notes in this repo.

---

## Purpose

This packet answers:

```txt
Are we ready to begin real-client discovery/intake, and where will all private client records live?
```

It confirms that a **specific** real-client engagement is safe to start — not whether AtlasFront’s docs are generally ready (that was Sprint 088).

The preflight packet is **not**:

| Not preflight | Where that lives |
| ------------- | ---------------- |
| Full intake / business discovery | [`client-intake-packet.md`](client-intake-packet.md) + kickoff |
| Proposal / scope / deliverables | [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) |
| Scope approval / sign-off | [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) |
| Client fork creation | [`client-fork-procedure.md`](client-fork-procedure.md) |
| Launch / go-live records | Launch sign-off + go-live workflows |
| Maintenance / MNT / CR | Post-launch doc |
| Pricing, legal, SLA, invoices | Out of scope — see [`gated-work-registry.md`](gated-work-registry.md) §3 |
| Fake-client simulation | Dry-runs under [`dry-runs/`](dry-runs/) only — no fictional filled records in main |

---

## Boundaries

### Preflight vs product readiness gate

| Layer | Doc | Question |
| ----- | --- | -------- |
| **Product / workflow** | [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) | Is AtlasFront ready to support a real client fork at all? |
| **Operating path (meta)** | [`real-client-operating-readiness-dry-run-plan.md`](real-client-operating-readiness-dry-run-plan.md) + [`real-client-operating-readiness-review-report.md`](real-client-operating-readiness-review-report.md) | Is the full intake→maintenance doc chain coherent? (Sprint 088 — **Ready with minor follow-up**) |
| **Engagement preflight (this doc)** | This packet | Is **this** engagement authorized and routed correctly before intake? |

**Order:** Product gate (**Ready** or **Ready With Known Limitations**) → [start readiness **Go**](authorized-real-client-start-readiness-packet.md) → **this preflight** → kickoff + intake.

### Preflight vs intake

| Preflight confirms | Intake collects |
| ------------------ | --------------- |
| Real client exists | Business details, audience, goals |
| Discovery/intake is **authorized** | Pages, modules, features requested |
| Private workspace / fork plan known | Style, content, assets |
| Record placement understood | Contact preferences, scope inputs |
| Gated-work risk screened | Field-level tables per section |
| Next workflow step chosen | Kickoff summary |

Preflight does **not** replace full intake.

### Preflight vs proposal / scope

Preflight runs **before** proposal/scope. It must **not** promise features, pricing, timelines, legal terms, or deliverables. Proposal happens after enough intake exists — [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md).

---

## Real-client authorization

Do **not** begin formal intake until you can answer **yes** to:

```txt
Do we have permission to start collecting project details from this real client?
```

Plain language only — not a contract. If authorization is unclear, use decision **Pause — clarify** or **Reject / not a fit**.

---

## Private workspace and record placement

Before intake starts, decide where **all** private client information will live.

| Allowed | Not allowed |
| ------- | ----------- |
| Client fork (sibling folder or separate repo) | Filled `CLIENT-*.md` in AtlasFront main |
| Private client project folder | Filled preflight / intake / approval / launch / MNT / CR in main |
| Private project management system | Fake “example” client records in main |

From intake onward, **every filled record** stays client-side. Main keeps **templates and workflow docs only** — see [`gated-work-registry.md`](gated-work-registry.md) §2.

**Preflight storage:** Copy the checklist table below into the **private workspace** (not AtlasFront main). Do not commit filled preflight rows to main.

---

## Preflight checklist (reusable table)

Copy this table to the private workspace. **No pricing, legal, or SLA columns.**

| Field | Value / notes |
| ----- | ------------- |
| **Preflight date** | |
| **Client / business name** (or private project reference only) | |
| **Requester / contact person** | |
| **Engagement authorization confirmed** | Yes / No — permission to start discovery/intake |
| **Private workspace location** | Path or PM system |
| **Future client fork location** (if known) | |
| **Record placement confirmed** | All filled records → fork / private PM |
| **Expected next workflow step** | See [Decisions](#preflight-decisions) |
| **Intake packet ready** | [`client-intake-packet.md`](client-intake-packet.md) + kickoff available |
| **Client-facing docs to send/review** | Kickoff sections as needed; style intake when appropriate |
| **Gated-work risk screening** | See [Gated-work screening](#gated-work-screening) |
| **Contact outcome screening** | Likely 1 / 2 / 3 — see [Contact screening](#contact-outcome-screening) |
| **No-clone reminder acknowledged** | Same framework quality; different visual identity |
| **Required starting inputs** | See [Required inputs](#required-inputs-before-intake) |
| **Missing inputs** | |
| **Stop conditions triggered** | See [Stop conditions](#stop-conditions) |
| **Decision** | Proceed / Pause / Reject / Route to discovery |
| **Notes** | Private only |

---

## Required inputs before intake

Minimum before opening formal intake (detail lives in intake packet):

| Input | Why |
| ----- | --- |
| Client / business name | Real engagement identity |
| Contact person | Day-to-day + approvals path |
| Preferred communication path | Email, call, PM tool |
| Business type (rough) | Recipe / module hints |
| Approximate site goal | Lead gen, portfolio, local, product story, campaign, personal brand |
| New site vs replacement | Migration / redirect risk |
| Contact / booking / ecommerce / CMS / special integrations **asked** | Gated-work screening |
| Assets / content exist? | Asset workflow readiness |
| Private workspace / fork location **ready or planned** | Record placement |

Missing items → **Pause** decisions below; do not fake answers in AtlasFront main.

---

## Gated-work screening

Screen **before** intake proceeds too far. Reference [`gated-work-registry.md`](gated-work-registry.md) — do not treat this table as the full registry.

| Signal (client may ask) | Preflight action |
| ----------------------- | ---------------- |
| Form must **email** on submit | Likely **Outcome 3** — provider scope; not default in main |
| CMS / admin / backoffice | Future-phase / discovery — not routine v1 |
| Ecommerce / cart / checkout / payments | Client-fork phased work; V1 scope reconciliation if large |
| Booking / client portal | Gated — separate discovery |
| Generator / CLI / package extraction | Gated — do not auto-start |
| Automation / visual builder | Gated |
| Road Repave / architecture overhaul | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |

**Rules:**

- A gated-work signal does **not** automatically end the client conversation.
- It **does** stop treating the request as a routine site build in the default workflow.
- Route to discovery / decision gate; document in private notes.

---

## Contact outcome screening

AtlasFront main: valid POST → **501** `CONTACT_DELIVERY_NOT_CONFIGURED` — honest UI, no fake success. See [`contact-provider-contract.md`](contact-provider-contract.md).

| Outcome | Preflight signal | Preflight note |
| ------- | ---------------- | -------------- |
| **1 — Stub / honest limitation** | Preview/staging; form not required; client accepts 501 | Not silent public “form works” |
| **2 — Alternate contact path** | Phone, email, social, external form enough | Can support launch when approved |
| **3 — Provider required** | Client expects built-in form to deliver email at launch | **Separate** provider scope in **fork**; blocks launch until done |

If expectations are unclear → **Pause — contact outcome clarification needed** → [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

---

## No-clone / visual differentiation

Confirm the project is **not** a logo/name swap of the starter or another client site.

```txt
Same framework quality system.
Different client visual identity.
```

Carried through intake → proposal → implementation → launch → framework candidate capture. Clone requests → pause and clarify via [`client-style-direction-intake.md`](client-style-direction-intake.md).

---

## Preflight decisions

| Decision | Meaning | Next step |
| -------- | ------- | --------- |
| **Proceed to intake** | Authorization + placement + screening OK | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) → [`client-intake-packet.md`](client-intake-packet.md); records in private area |
| **Pause — missing basic information** | Name, goal, or contact path unknown | Collect privately; re-run preflight |
| **Pause — private workspace needed** | No fork/PM location | Create plan before intake |
| **Pause — gated-work discovery needed** | CMS, ecommerce, provider, repave, etc. | Discovery / decision gate — do not fork as routine build |
| **Pause — contact outcome clarification needed** | Form delivery expectation unclear | [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| **Reject / not a fit** | Outside scope, no authorization, or main-repo client work | Stop — no intake |

---

## Stop conditions

Do **not** proceed to intake when:

| Stop | Why |
| ---- | --- |
| No real client | Preflight is not for dry-run fiction in main |
| No authorization to begin discovery/intake | Cannot collect private project details |
| No private record location | Filled data would land in wrong repo |
| Client wants test build **in AtlasFront main** | Product boundary violation |
| Gated work treated as routine v1 without discovery | Scope / honesty risk |
| Contact expectations conflict with provider boundaries | Misleading launch |
| Client wants copy/clone of another site | No-clone violation |
| Pricing / legal / SLA must be settled **before** any project work | Route to business process outside this repo |
| Client private data would go into AtlasFront main | Registry §2 violation |
| Request outside current AtlasFront scope | Reject or defer |

---

## Handoff to intake

When decision is **Proceed to intake**:

1. Open [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) — primary kickoff packet (summary, discovery, contact, completion criteria).
2. Use [`client-intake-packet.md`](client-intake-packet.md) for field-level companion tables.
3. Review stack: [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md) (Sprint 090).
3. Add [`client-style-direction-intake.md`](client-style-direction-intake.md) when style discovery begins.
4. Store **filled** kickoff summary and intake tables in **private workspace / future fork** only.
5. Leave AtlasFront main unchanged (templates only).

---

## Handoff to discovery / gate review

| Trigger | Route to |
| ------- | -------- |
| Provider-backed contact at launch | [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) + selection criteria if Outcome 3 |
| CMS / admin / ecommerce / booking | Future-phase tracking (post-launch §33 pattern) + private discovery |
| Generator / CLI / package extraction / repave | [`gated-work-registry.md`](gated-work-registry.md) + [`road-repave-decision-gate.md`](road-repave-decision-gate.md) when architecture |
| Clone / “looks like starter” request | Style direction + no-clone clarification |
| Large phased build | V1 scope reconciliation **before** fork (private doc) |
| Unclear engagement | **Pause — clarify** |

---

## Client-facing language

Use plain language in any client-visible preflight questions. Avoid internal jargon without explanation. Do **not** include pricing estimates, contract terms, SLA response times, or promises that provider/CMS/ecommerce already exists in AtlasFront main.

---

## Fake-client boundary

This packet supports **readiness for a real engagement** only.

**Do not** in AtlasFront main:

- Create a fake business, fork, or filled preflight row
- Create fake intake, proposal, approval, QA, MNT, CR, or launch records
- Use preflight to simulate a client for workflow testing (use [`dry-runs/`](dry-runs/) docs instead)

---

*Real client engagement preflight packet — Sprint 089. Evidence: [`real-client-engagement-preflight-packet-polish-report.md`](real-client-engagement-preflight-packet-polish-report.md).*
