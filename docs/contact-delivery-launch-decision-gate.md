# Contact Delivery Launch Decision Gate

Decide whether a **client fork** can launch with the current **501 contact stub**, an **alternate contact path**, or must schedule **real provider implementation** first.

Related: [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md), [`contact-provider-contract.md`](contact-provider-contract.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-fork-procedure.md`](client-fork-procedure.md).

Sprint 045 — **decision gate only**; no `/api/contact` or `ContactForm` changes.

---

## Purpose

AtlasFront ships a contact form and API route that **validate** submissions but **do not send email**. Before public launch, this gate answers:

- Can we launch as-is with honest limitations?
- Should we use mailto/phone/external contact instead of the form?
- Must we implement a provider before go-live?

**AtlasFront main** keeps the 501 stub. **Client forks** choose an outcome per launch.

### Outcomes at a glance

| Outcome | Launch with form? | Provider sprint? |
| ------- | ----------------- | ---------------- |
| **1 — Stub / honest limitation** | Yes, if copy is honest (501 visible) | **No** |
| **2 — Alternate contact path** | Optional; primary CTA is mailto/tel/external | **No** |
| **3 — Real provider** | **No** until implemented | **Yes** — blocks launch |

**Stop** public launch on Outcome **3** until provider work completes in the client fork. **Do not** implement provider delivery in AtlasFront main by default.

### Source of truth

| Need | Doc / source |
| ---- | ------------ |
| API / 501 / adapter boundary | [`contact-provider-contract.md`](contact-provider-contract.md) |
| Shared API codes + stub response | `src/features/contact/lib/contact-api.ts` |
| Outcome metadata (not runtime) | `src/features/contact/lib/contact-delivery-boundary.ts` |
| **This gate** — Outcomes 1 / 2 / 3 | This file |
| Provider choice (Outcome 3 only) | [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) |
| Sprint 105 implementation evidence | [`contact-module-boundary-hardening-implementation-report.md`](contact-module-boundary-hardening-implementation-report.md) |
| Sprint 108 provider implementation planning | [`contact-provider-implementation-planning.md`](contact-provider-implementation-planning.md) |
| Sprint 063 alignment evidence | [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md) |

---

## Decision Outcomes

Pick **one** primary outcome and document it in the client fork report.

### 1. Launch With Stub / Honest Limitation

**Use when:**

- Site is **local draft** or staging-only review
- Contact form is **not** a launch requirement
- **Direct contact info** (phone, email in footer) is enough for visitors
- Client **accepts in writing** that form submissions do not send email

**Requirements:**

- `ContactForm` and contact page copy remain **honest** (no success on 501)
- [`local-preview-checklist.md`](local-preview-checklist.md) contact stub check passes
- Launch checklist records **Yellow** limitation if public site still shows the form

**Not acceptable for:**

- Public launch where marketing promises “message us via the form and we’ll reply.”
- Any live site where visitors reasonably expect the built-in form to deliver to an inbox.

Outcome **1** is **not** “acceptable for every public launch” — use Outcome **2** (alternate path) or **3** (provider) when the form is visible on a production site without honest limitation copy.

---

### 2. Launch With Alternate Contact Path

**Use when:**

- **Mailto**, **tel**, **SMS**, social link, Calendly, or **external** contact/CRM form is the real channel
- Built-in form may stay visible but must **not imply** delivery, **or** form is hidden/de-emphasized
- Client accepts that AtlasFront form is preview-only until a future provider sprint

**Requirements:**

- Primary CTA routes visitors to the **working** channel
- No UI copy implying the built-in form sends mail
- Document limitation in launch readiness sign-off

---

### 3. Launch With Real Provider Implementation

**Use when:**

- Public site **needs working form delivery**
- Client expects submissions in an **inbox** (or documented webhook/CRM path)
- Launch would be **misleading** without delivery

**Requirements:**

- Outcome **3** is a **blocker** until implementation sprint completes — see [Pre-implementation checklist](#pre-implementation-checklist)
- Provider chosen per [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md)
- Adapter + route + env vars + production test per [`contact-provider-contract.md`](contact-provider-contract.md)

---

## Required Questions

Answer before signing launch contact readiness:

| # | Question |
| - | -------- |
| 1 | Does the client need **form submissions** delivered electronically? |
| 2 | Is **direct email** (mailto or visible address) enough for v1? |
| 3 | **Who owns** the recipient inbox? |
| 4 | Is **DNS / domain** access available for the sending domain (if provider requires it)? |
| 5 | **Who maintains** provider API keys or SMTP credentials? |
| 6 | Is **spam / rate-limit** protection required at launch or explicitly deferred? |
| 7 | Are **attachments** required? (not supported in current form) |
| 8 | Are there **legal / privacy** requirements (consent text, privacy policy, DPA)? |
| 9 | What should happen on **delivery failure** (user message, retry, fallback contact)? |
| 10 | **Who tests** production delivery and confirms receipt? |

---

## Launch Blockers

Do **not** launch public if any of these apply unchecked:

| Blocker | Risk |
| ------- | ---- |
| Form **appears to send** but returns **501** without honest messaging | User trust / support burden |
| Client **expects submissions** but provider **not configured** | Lost leads |
| **Recipient inbox** unknown or unmonitored | Silent failure |
| Provider needs **DNS** records client cannot add | Delivery never works |
| **Privacy / legal** copy missing for data collection | Compliance risk |
| **Production delivery untested** | Launch-day surprise |

---

## Pre-Implementation Checklist

Complete **before** the contact delivery **implementation sprint** (client fork):

- [ ] Launch gate outcome **3** confirmed with client sign-off
- [ ] Provider **selected** and rationale documented — [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md)
- [ ] **DNS / domain** access confirmed if required
- [ ] **Recipient email** (or webhook target) confirmed
- [ ] **Env var names** agreed (implementation sprint adds to `.env.example`)
- [ ] **Deployment host** supports secret env vars and outbound API/SMTP
- [ ] **Failure behavior** defined (HTTP status + user-facing copy)
- [ ] **Success behavior** defined (`ContactForm` must not show fake success today)
- [ ] **Test plan** defined (local, staging, production)
- [ ] [`sprint-decision-checklist.md`](sprint-decision-checklist.md) green-light for implementation sprint

---

## Post-Implementation Verification

**Future-only** — after provider wiring in a client fork:

| Check | Expected |
| ----- | -------- |
| `pnpm lint` / `pnpm typecheck` / `pnpm build` | Pass |
| Local API test — valid payload | **200/202** (or documented success) when configured |
| Invalid payload | **400** validation errors unchanged |
| Missing provider config | Honest **501** (no fake success) |
| Provider success path | Message reaches test inbox |
| Provider failure path | Safe error; no secret leakage |
| Production env vars | Set in hosting dashboard only |
| Production form submission | Client confirms receipt |
| Launch checklist | Contact rows marked complete |

---

## Relationship To Launch Checklists

| Doc | Role |
| --- | ---- |
| [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) | Full launch gate — contact section uses this decision doc |
| [`deployment-runbook.md`](deployment-runbook.md) | Env vars and 501 limitation until implementation exists |
| [`first-deploy-checklist.md`](first-deploy-checklist.md) | First deploy — reference this gate for contact limitations |
| [`local-preview-checklist.md`](local-preview-checklist.md) | Local preview may pass with **501** if documented |

---

## Quick Reference — Current Starter Behavior

Valid `POST /api/contact` with `name`, `email`, `message` → **501** `CONTACT_DELIVERY_NOT_CONFIGURED`. This is **correct** for AtlasFront main and for client forks on outcomes **1** or **2** when honestly communicated.

---

*Contact delivery launch decision gate version: Sprint 063 (launch boundary polish).*
