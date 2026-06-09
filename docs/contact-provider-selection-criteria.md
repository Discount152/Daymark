# Contact Provider Selection Criteria

Help choose a **contact delivery provider** when a real client launch requires working form email — without selecting a provider in AtlasFront main today.

Related: [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md), [`contact-provider-contract.md`](contact-provider-contract.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`deployment-runbook.md`](deployment-runbook.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`public-usage-matrix.md`](public-usage-matrix.md).

Sprint 045 — **decision guidance only**; no implementation, no provider selected, no SDKs. Sprint 063 — aligned with launch outcomes (read **only** when Outcome **3** is chosen).

> **Open this doc only after** [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) confirms **Outcome 3 — Provider implementation required**. Outcomes **1** and **2** do **not** require provider selection.

---

## Purpose

This document helps a developer or client project decide **which category of provider** fits a launch that needs real contact form delivery.

Make clear:

- **No provider is currently selected** for AtlasFront main.
- **Contact delivery is not implemented** — valid submissions return **501** `CONTACT_DELIVERY_NOT_CONFIGURED`.
- This doc is **not** an implementation plan by itself; a separate **contact delivery implementation sprint** follows after provider selection and the [launch decision gate](contact-delivery-launch-decision-gate.md).
- Provider-neutral boundaries remain in [`contact-provider-contract.md`](contact-provider-contract.md).

---

## Current Contact State

Inspected from AtlasFront main at Sprint 063 (`8940439` baseline; behavior unchanged from Sprint 045).

| Item | Actual behavior |
| ---- | ---------------- |
| **Route** | `POST /api/contact` — `src/app/api/contact/route.ts` |
| **Methods** | `POST` only |
| **Page** | `/contact` — `src/app/contact/page.tsx` + `ContactForm` |
| **Required fields** | `name`, `email`, `message` — non-empty strings after trim |
| **Optional fields** | None validated (extra JSON keys ignored) |
| **Invalid JSON** | `400` — `INVALID_JSON` |
| **Non-object body** | `400` — `INVALID_BODY` |
| **Validation failure** | `400` — `VALIDATION_ERROR` |
| **Valid submission** | **`501`** — `ok: false`, `code: "CONTACT_DELIVERY_NOT_CONFIGURED"`, `message: "Contact form delivery is not configured yet."` |
| **ContactForm** | Posts JSON to `/api/contact`; on 501 + that code shows honest error — *"Contact form delivery is not configured in this starter yet."* — **no fake success** |
| **Env vars required today** | **`NEXT_PUBLIC_SITE_URL` only** (metadata/sitemap) — see [`.env.example`](../.env.example). **No contact provider env vars.** |
| **Provider SDKs** | **None** in dependencies |
| **Adapter in source** | **Not implemented** — contract describes future `ContactProviderAdapter` shape only |

---

## When Real Delivery Is Needed vs 501 Stub OK

| Situation | 501 stub acceptable? |
| --------- | -------------------- |
| Local draft / internal preview only | **Yes** — if form note and UI stay honest |
| Public launch with **mailto / phone / external form** as primary contact | **Yes** — if form is disabled, de-emphasized, or clearly “not configured” |
| Public launch where **client expects inbox delivery from this form** | **No** — requires provider implementation or alternate path |
| Recipe/homepage CTAs to `/contact` on a live site | **Depends** — use [launch decision gate](contact-delivery-launch-decision-gate.md) |

---

## Provider Candidates

**No provider selected.** Compare categories without committing to one vendor. Pricing and feature matrices change — verify against **official provider docs** during the implementation sprint.

| Provider | Strengths | Tradeoffs | Best fit | Notes |
| -------- | --------- | --------- | -------- | ----- |
| **Resend** | Simple HTTP API; common Next.js examples; straightforward domain verification flow | Vendor-specific API; another SaaS dependency | Teams wanting fast transactional email with minimal SMTP ops | Often paired with Vercel-style deploys; confirm domain/DNS steps at implementation time |
| **Postmark** | Transactional email focus; strong deliverability reputation | Vendor-specific API; separate account/billing | Clients prioritizing inbox placement for form notifications | Good when “message to business inbox” is the main job |
| **SendGrid** | Broad platform (API, templates, scale) | Larger surface area; more config than minimal setups | Orgs already on SendGrid or needing broader email platform later | May be heavier than needed for a single contact form |
| **SMTP / Nodemailer** | Generic protocol; works with many hosts and self-managed mail | Deliverability, SPF/DKIM/DMARC, and ops burden on client | Clients with existing SMTP, Google Workspace relay, or mandated on-prem mail | Lower API lock-in; higher operational responsibility |

---

## Decision Criteria

Use these when narrowing from four candidates to one **client-project** choice:

| Criterion | Questions to answer |
| --------- | ------------------- |
| **Client needs** | Must the built-in form send email, or is a visible mailto/phone enough? |
| **Domain / email ownership** | Who owns the sending domain and recipient inbox? |
| **DNS access** | Can the client add SPF/DKIM (and related) records the provider requires? |
| **Deliverability** | How important is inbox placement vs “works sometimes”? |
| **Setup complexity** | API key only vs full SMTP + DNS alignment? |
| **Cost tolerance** | Accept SaaS per-email pricing vs existing mail infra? |
| **Provider lock-in** | OK with vendor API vs prefer generic SMTP? |
| **API ergonomics** | Team comfort with REST SDK vs SMTP config? |
| **Local development** | Can dev use sandbox API key, test inbox, or mail catcher without sending production mail? |
| **Production deployment** | Does host support required env vars and outbound HTTPS/SMTP? |
| **Reply-to** | Should replies go to the visitor’s email (`reply-to` header)? |
| **Attachments** | Needed now or explicitly deferred? (not supported today) |
| **Privacy / data handling** | Where does submission data go? Retention? Subprocessor list? |
| **EU / GDPR** | Data residency, DPA, lawful basis — client/legal responsibility |
| **Operational burden** | Who rotates API keys and monitors bounces/failures? |

---

## Recommended Selection Process

1. **Confirm** the client actually needs **working form delivery** (not just a contact page) — [launch decision gate](contact-delivery-launch-decision-gate.md).
2. **Confirm** the AtlasFront form is the preferred channel vs mailto, phone, Calendly, or external CRM form.
3. **Confirm** recipient inbox, sending domain, and **DNS access** (if provider requires domain verification).
4. **Shortlist** provider category using the table above and decision criteria.
5. **Document** chosen provider + rationale in the client fork report (not in AtlasFront main unless reusable pattern).
6. **Name env vars** for the implementation sprint (hosting dashboard + `.env.example` update in **client copy** at implementation time).
7. **Schedule** contact delivery **implementation sprint** — adapter + route wiring per [`contact-provider-contract.md`](contact-provider-contract.md).
8. **Test** locally/staging with test keys or sandbox — never commit secrets.
9. **Verify** production submission end-to-end; client confirms receipt.
10. **Update** [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) and [`deployment-runbook.md`](deployment-runbook.md) in the client project.

---

## Provider-Neutral Adapter Shape

Implementation must follow [`contact-provider-contract.md`](contact-provider-contract.md):

- **`ContactSubmission`** — `name`, `email`, `message` (optional fields only when validation extended deliberately).
- **`ContactDeliveryResult`** — `{ ok: true, providerMessageId? }` or `{ ok: false, code, message }`.
- **`ContactProviderAdapter`** — `sendContactSubmission(submission)` → `ContactDeliveryResult`.

The route validates first, then calls the adapter. **Missing adapter/config** must still return honest **501** (or documented equivalent) — never fake **200** success.

**Do not** add adapter source code in a selection-criteria sprint.

---

## Env Var Policy

| Rule | Detail |
| ---- | ------ |
| **Today** | No provider env vars required in AtlasFront main or `.env.example` |
| **When** | Env vars become required **only after** a provider is selected **and** delivery is implemented in a client fork |
| **Where documented** | Client `deployment-runbook` + `.env.example` during **implementation sprint** — not before |
| **Secrets** | Hosting env only — **never** committed to git or content modules |
| **Naming** | Per-provider, documented at implementation (e.g. `RESEND_API_KEY` — exact names TBD per chosen provider) |

---

## Recommendation

| Recommendation | Rationale |
| -------------- | --------- |
| **Do not implement** provider delivery in AtlasFront main until a **real client launch** requires it | Starter stays honest and secret-free |
| **Do not select** a default Core vendor | Keeps AtlasFront provider-neutral |
| **Use this doc + launch gate** when launch pressure appears | Separates “should we send email?” from “how do we wire Resend/SMTP?” |
| **Future implementation sprint** must include adapter, route integration, env docs, QA, and launch checklist updates | See contract acceptance criteria |

---

## What Stays Deferred Until Provider Selected

- Provider SDK or SMTP client dependency
- `/api/contact` behavior change (success path)
- `ContactForm` success UX for real delivery
- Required provider env vars in `.env.example`
- CAPTCHA, rate limiting, spam filtering, submission storage, dashboard
- CRM/webhook integrations

---

## Review Triggers

Revisit when:

- First real client requires form delivery at launch
- [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) outcome is **Launch With Real Provider Implementation**
- Before adding any provider package to a client fork

---

*Contact provider selection criteria version: Sprint 063. Provider: not selected. Delivery: not implemented. Use only when launch gate Outcome 3 is chosen.*
