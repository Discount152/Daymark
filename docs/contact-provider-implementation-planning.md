# Contact Provider Implementation Planning

**Sprint 108 — planning only.** Defines how provider-backed contact delivery may be built **later** without making AtlasFront **main** provider-bound. **No provider is implemented.** **`POST /api/contact` still returns 501** `CONTACT_DELIVERY_NOT_CONFIGURED`.

Related: [`contact-provider-contract.md`](contact-provider-contract.md), [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`contact-module-boundary-hardening-implementation-report.md`](contact-module-boundary-hardening-implementation-report.md), [`gated-work-registry.md`](gated-work-registry.md), [`module-recipe-hardening-review-report.md`](module-recipe-hardening-review-report.md).

**Inspection baseline:** commit `16a6089`; source unchanged in Sprint 108.

---

## Required decision output

| Field | Value |
| ----- | ----- |
| **Provider delivery in main today** | **No** — Outcome 1 stub only |
| **Ownership decision** | **Option B preferred** — optional AtlasFront adapter **interface** in main; **concrete provider + secrets in client fork** |
| **Main default after any future work** | **Still non-sending** unless explicit product decision + Outcome 3 in a fork |
| **Contract authority** | [`contact-provider-contract.md`](contact-provider-contract.md) — adapter shape already documented |
| **Implementation** | **Deferred** — gated until launch gate Outcome 3 or explicit sprint selection |
| **Workflow-doc polish** | **Stopped** |

---

## 1. Current contact boundary

| Item | Confirmed behavior (main @ `16a6089`) |
| ---- | ------------------------------------- |
| **Route** | `src/app/api/contact/route.ts` — validates JSON + `name` / `email` / `message`; always returns `CONTACT_DELIVERY_NOT_CONFIGURED_RESPONSE` at **501** |
| **Shared codes** | `src/features/contact/lib/contact-api.ts` — `CONTACT_API_CODE`, stub response |
| **Outcomes metadata** | `src/features/contact/lib/contact-delivery-boundary.ts` — `isContactDeliveryConfigured()` → `false` |
| **UI** | `ContactForm` — honest error on 501; **no fake success**; content-driven `notConfiguredMessage` |
| **Page** | `/contact` — `ContactDeliveryNotice`, `ContactStudioPanel`, form; `siteConfig.business` at route |
| **Content** | `contact.content.ts` — Outcome 1 copy |
| **Features config** | `features.config.ts` — `contact: true` (module enabled, not delivery) |
| **Dependencies** | **No** Resend, SendGrid, Mailgun, Postmark, Nodemailer, SMTP libs in `package.json` |
| **Env vars** | **No** provider env vars required; only site URL for metadata (see `.env.example`) |

Outcomes remain valid:

| Outcome | Meaning | Provider sprint? |
| ------- | ------- | ---------------- |
| **1 — Stub / honest limitation** | Form validates; 501 visible | No |
| **2 — Alternate path** | mailto / tel / external primary | No |
| **3 — Provider required** | Inbox delivery from built-in form | **Yes** — blocks launch until done **in fork** |

**This planning sprint does not enable Outcome 3.**

---

## 2. Provider implementation ownership

| Option | Description | Verdict |
| ------ | ----------- | ------- |
| **A — Client fork only** | Fork owns adapter, env, route wiring, SDK imports | **Required for real delivery** |
| **B — Optional AtlasFront adapter module** | Main documents/types a **neutral** `ContactProviderAdapter`; forks supply implementation | **Preferred framework shape** |
| **C — Main default provider** | Core ships one vendor (e.g. Resend) in main | **Rejected** — locks main to vendor secrets and contradicts starter honesty |

### Decision

**Option B + A together:**

- **AtlasFront main** may later add **provider-neutral** types and a route **seam** (resolve adapter from env; missing config → same 501 family). **No vendor SDK in main by default.**
- **Client forks** implement `ContactProviderAdapter` (Resend, Postmark, SMTP, etc.), own secrets, and pass launch gate Outcome 3.
- **Never** ship a default API key or “works out of the box” email in main without an explicit, rare product exception.

**Why not Option C:** Main is a reusable framework starter. Binding one provider forces env vars, billing accounts, and DNS assumptions on every fork and breaks the honest 501 reference behavior.

---

## 3. Provider-agnostic contract (planning)

**Authoritative detail:** [`contact-provider-contract.md`](contact-provider-contract.md).

Future shape (not implemented):

1. **Validation** stays in the route (or shared validator) — same 400 codes as today.
2. **Submission** — `ContactSubmission` (`name`, `email`, `message`; optional fields only when deliberately extended).
3. **Adapter** — `ContactProviderAdapter.sendContactSubmission()` → `ContactDeliveryResult`.
4. **Route** — if `!isContactDeliveryConfigured()` → **501** `CONTACT_DELIVERY_NOT_CONFIGURED` (current).
5. **Route** — if configured → call adapter; map result to HTTP (200/202 success; 502/503 provider failure; 501 misconfiguration).
6. **ContactForm** — only interprets stable API codes; never imports SDKs.
7. **Secrets** — env-only in fork/deploy; never in content or client bundle.

Sprint 105 already centralized API codes in `contact-api.ts` — extend with success/delivery-failure codes only in an **implementation** sprint.

---

## 4. Provider candidate evaluation (planning)

**No provider selected.** Use [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) when Outcome 3 is chosen. High-level comparison:

| Category | Fit (small business sites) | Env / deploy | Complexity | Privacy / security (high level) |
| -------- | -------------------------- | ------------ | ---------- | ------------------------------- |
| **Resend** | Strong for Next.js-style HTTP APIs | API key in server env | Low–medium | PII in payload to third party; minimize fields; EU/data residency per vendor policy |
| **Postmark** | Strong for transactional “notify inbox” | API key in server env | Low–medium | Same; reputation-focused vendor |
| **SendGrid** | Good if client already on platform | API key in server env | Medium–high surface | Broader platform; more config |
| **Mailgun** | Viable API alternative | API key in server env | Medium | Same third-party transfer considerations |
| **SMTP / Nodemailer** | Good when client has existing mail host | SMTP host, user, password in env | **High ops** (SPF/DKIM/DMARC) | Credentials highly sensitive; deliverability risk if misconfigured |
| **Webhook / external form** | Bypasses adapter — Outcome 2 | Depends on service | Low in AtlasFront | Data may leave site entirely — document in client scope |

**Do not** add pricing, SLA, or legal guarantees in framework docs.

---

## 5. Environment variable boundary

| Rule | Detail |
| ---- | ------ |
| **Main default** | **No** provider env vars |
| **Fork / private deploy** | Client ops set secrets in hosting (Vercel, etc.) |
| **Missing vars** | Must yield **not configured** (501 family) — never 200 with no send |
| **`.env.example`** | Update **only** in implementation sprint **after** provider chosen for that fork |
| **Public env** | **Never** `NEXT_PUBLIC_*` provider keys |

Suggested naming pattern (implementation sprint — **not added in 108**):

- `CONTACT_DELIVERY_PROVIDER=resend|postmark|smtp|…` (optional discriminator)
- Provider-specific secrets **only** in server env (e.g. `RESEND_API_KEY`) — exact names chosen per fork

---

## 6. API behavior boundary

**Until implementation:** unchanged — valid POST → **501** `CONTACT_DELIVERY_NOT_CONFIGURED`.

**Future (configured fork):**

| Case | HTTP | Code family |
| ---- | ---- | ----------- |
| Invalid JSON / body / fields | 400 | `INVALID_*`, `VALIDATION_ERROR` (unchanged) |
| Not configured | **501** | `CONTACT_DELIVERY_NOT_CONFIGURED` |
| Adapter success | 200 or 202 | `ok: true` (shape fixed at implementation) |
| Adapter / network failure | 502 or 503 | Honest message; no secret leakage |
| Misconfigured adapter | 501 | Same honesty as not configured |

---

## 7. ContactForm UX boundary

**Keep today:**

- Content-driven labels, `formNote`, `notConfiguredMessage`
- Error tone on 501 — no success state
- `pending` during fetch only

**Future implementation may add (fork or later sprint):**

- Distinct success state when `ok: true`
- Provider error copy + optional retry guidance
- Honeypot field (hidden) — server-validated
- Stricter client-side validation mirroring server

**Outcome 2:** Form may remain visible with honest stub copy, or be de-emphasized; primary CTA is mailto/tel/external.

---

## 8. Security / abuse planning (not implemented)

| Control | Plan |
| ------- | ---- |
| **Honeypot** | Optional hidden field; reject bots server-side |
| **Rate limiting** | Per-IP or per-route limits at edge or in route handler |
| **Validation** | Server-side required; max lengths on message body |
| **Payload size** | Limit JSON body size at route |
| **Spam** | Provider + optional CAPTCHA sprint — gated |
| **Logging** | Server logs only; no PII in client responses |
| **PII** | Collect minimum fields; no secrets in client bundle |
| **Storage** | No DB persistence unless explicit future sprint |

---

## 9. Launch outcome integration

| Outcome | After Sprint 108 |
| ------- | ---------------- |
| **1** | Still default for main; valid for draft/staging with honest copy |
| **2** | Still valid; no provider sprint |
| **3** | Still requires **implementation sprint in client fork** after provider selection |

Provider **planning** does not change runtime outcomes or make Outcome 3 available in main.

---

## 10. Framework vs client fork boundary

| Layer | Main framework | Client fork |
| ----- | -------------- | ----------- |
| Contract docs | Yes | Follow + extend in fork report |
| Neutral adapter types / route seam | Optional future | — |
| Vendor SDK + secrets | **No** | **Yes** |
| Launch gate decision | Documented | **Executed** per client |
| `.env.example` provider keys | **No** until product exception | **Yes** when implemented |

No real client delivery in main without explicit product decision **and** sprint authorization.

---

## 11. Recommended future implementation sequence

When Outcome 3 is authorized for a **client fork** (not automatic for main):

| Step | Sprint shape | Scope |
| ---- | ------------ | ----- |
| **1** | **Contact provider contract in source** (optional in main) | Add typed `ContactProviderAdapter`, extend `contact-api.ts` codes, `isContactDeliveryConfigured()` from env — **main still 501 without fork env** |
| **2** | **Provider adapter implementation** | **Client fork only** — one vendor; env vars; route calls adapter |
| **3** | **Contact delivery verification** | Manual POST tests, launch checklist, deployment runbook env section |

**Single bounded fork sprint** is acceptable when provider is already selected and only one adapter is needed.

**Do not** combine vendor selection, adapter coding, and main default provider in one sprint.

**Main recommendation:** Step 1 is optional; **real delivery stays in forks**. AtlasFront main can remain permanently on Outcome 1 as reference behavior.

---

## 12. Source / docs reality

After Sprint 108, readers should understand:

| Statement | True? |
| --------- | ----- |
| Provider planning exists | Yes — this doc + existing contract/selection/gate |
| Provider delivery implemented | **No** |
| `/api/contact` returns 501 for valid posts in main | **Yes** |
| Provider work gated until selected | **Yes** — [`gated-work-registry.md`](gated-work-registry.md) |

---

## What remains gated

Do not auto-start: provider SDK in main, default vendor env vars, CRM storage, CAPTCHA platform, fake-client contact simulation, workflow-doc polish.

---

*Sprint 108 — contact provider implementation planning. Implementation deferred.*
