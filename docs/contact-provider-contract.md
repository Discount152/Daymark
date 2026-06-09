# Contact provider contract

Defines AtlasFront’s **contact submission boundary** and future **provider adapter** shape. **No provider is implemented** in the starter/reference repo.

Related: [`contact-provider-implementation-planning.md`](contact-provider-implementation-planning.md), [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md), [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`feature-module-contract.md`](feature-module-contract.md), [`core-api-stability-review.md`](core-api-stability-review.md), [`public-usage-matrix.md`](public-usage-matrix.md), [`module-governance.md`](module-governance.md), [`implementation-rules.md`](implementation-rules.md), [`deployment-runbook.md`](deployment-runbook.md), [`client-site-setup.md`](client-site-setup.md).

Sprint 045 — selection criteria + launch gate docs added; this file remains the **provider-neutral API/adapter contract**.

---

## Purpose

AtlasFront includes:

- A **contact form UI** (`ContactForm`)
- A **contact API route** (`POST /api/contact`)
- **Basic server-side validation**

It does **not** include real contact delivery (email, CRM, etc.).

**Valid submissions today intentionally return:**

```json
HTTP 501
{
  "ok": false,
  "code": "CONTACT_DELIVERY_NOT_CONFIGURED",
  "message": "Contact form delivery is not configured yet."
}
```

This document defines the **future provider boundary** so implementation sprints do not blur UI, feature, route, adapter, and client secrets.

### Which doc answers what

| Doc | Role |
| --- | ---- |
| **This file** (`contact-provider-contract.md`) | **Provider-neutral boundary** — API validation, 501 stub, adapter shape, ownership |
| [`contact-provider-implementation-planning.md`](contact-provider-implementation-planning.md) | **Sprint 108** — ownership decision, env/UX/security boundaries, implementation sequence (no code) |
| [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) | **How to choose** a provider — only after launch gate **Outcome 3** |
| [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) | **When** stub / alternate path / implementation is required at launch |
| [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md) | Sprint 063 evidence — source inspected, outcomes aligned across workflow docs |

---

## Current state (from code)

| Item | Behavior |
| ---- | -------- |
| **Route** | `POST /api/contact` — `src/app/api/contact/route.ts` |
| **Methods** | `POST` only (no GET handler) |
| **Content-Type** | JSON body expected |
| **Required fields** | `name`, `email`, `message` — non-empty strings after trim |
| **Optional fields** | None accepted/validated today (extra keys ignored) |
| **Invalid JSON** | `400` — `INVALID_JSON` |
| **Non-object body** | `400` — `INVALID_BODY` |
| **Missing/empty fields** | `400` — `VALIDATION_ERROR` |
| **Valid submission** | `501` — `CONTACT_DELIVERY_NOT_CONFIGURED` (always, in starter) |
| **Real email delivery** | **Does not exist** |

### ContactForm behavior (`src/features/contact/components/contact-form.tsx`)

- Client Component; posts `{ name, email, message }` as JSON to `/api/contact`
- On `501` + `CONTACT_DELIVERY_NOT_CONFIGURED`: shows honest error — *"Contact form delivery is not configured in this starter yet."*
- Does **not** show fake success
- Uses Core primitives only (`Label`, `Input`, `Textarea`, `FormMessage`, `Button`) — no provider SDKs
- Labels and `formNote` come from props (route/content), not hardcoded provider logic

### Contact content types (Sprint 021)

Page model types (`ContactPageModel`, `ContactFormLabels`) are **feature-owned** in `src/features/contact/types/`. Starter content in `src/content/pages/contact.content.ts` conforms via `satisfies ContactPageModel`. Provider delivery remains separate and **future-only** — see Provider configuration rules above.

---

## Ownership boundary

| Layer | Owner | Responsibility | Should know about providers? |
| ----- | ----- | -------------- | ---------------------------- |
| UI form primitives | **Core** (`src/components/ui/`) | Generic inputs, labels, messages | **No** |
| `ContactForm` | **Feature** (`src/features/contact/`) | Collect fields, POST to API, honest UI status | **No** — only API contract |
| Contact page copy | **Content** (`src/content/pages/`) | Labels, intro, honest form note | **No** |
| Contact feature types/helpers | **Feature** | Page model, getter | **No** |
| `/api/contact` route | **Core app convention** | Validate payload, call adapter seam, return JSON | **Yes** — orchestrates delivery |
| Future provider adapter | **Client project or feature service** | Send submission via chosen provider | **Yes** — isolated module |
| Provider choice + secrets | **Client project** | Pick Resend/Postmark/SMTP/etc.; env vars | **Yes** |
| Deployment environment | **Client ops** | Set secrets in hosting env | **Yes** |

### Boundary rules

1. **UI primitives** must not import provider SDKs or env-specific logic.
2. **`ContactForm`** must not import provider SDKs; only talks to `/api/contact`.
3. **Feature content** must not contain API keys or provider secrets.
4. **`/api/contact`** may eventually call a **provider adapter** after validation.
5. **Provider adapters** must be **swappable** (one interface; multiple implementations).
6. **Client projects** own provider choice and secrets — AtlasFront must not hardcode one vendor as mandatory Core behavior.
7. **Missing provider config** must fail **honestly** (not fake success, not silent drop).

---

## Proposed contact submission shape

Provider-neutral payload (current + optional future fields):

```ts
type ContactSubmission = {
  name: string;
  email: string;
  message: string;
  /** Future — not validated or sent today */
  phone?: string;
  /** Future — not validated or sent today */
  subject?: string;
  /** Future — e.g. page path or campaign id */
  source?: string;
};
```

**Current implementation** only accepts `name`, `email`, `message`. Optional fields are **documentation-only** until a future sprint extends validation deliberately.

Do not add client-specific required fields to Core without a governance review.

---

## Proposed provider adapter shape

**Documentation only** — not implemented in source code in Sprint 020.

```ts
type ContactDeliveryResult =
  | { ok: true; providerMessageId?: string }
  | { ok: false; code: string; message: string };

type ContactProviderAdapter = {
  sendContactSubmission(
    submission: ContactSubmission,
  ): Promise<ContactDeliveryResult>;
};
```

Future route flow (conceptual):

1. Validate JSON → `ContactSubmission`
2. If no adapter configured → `501 CONTACT_DELIVERY_NOT_CONFIGURED` (current behavior)
3. If adapter configured → `adapter.sendContactSubmission(submission)`
4. Map adapter result to HTTP response (see Response contract)

Adapter implementations live **outside** UI primitives—typically `src/lib/contact/` or `src/features/contact/adapters/` in a client fork, not in Core UI.

---

## Provider configuration rules

| Rule | Detail |
| ---- | ------ |
| Provider choice | **Client project** decision — not AtlasFront Core default |
| Secrets | **Environment variables** only — never in repo or content |
| Missing config | Return honest not-configured error — **501** or equivalent documented code |
| Starter default | **Non-sending** — safe for reference site and forks without secrets |
| Lock-in | Avoid baking one vendor into Core; use adapter interface |
| Isolation | Provider SDK imports only in adapter module + route wiring |
| Deployment docs | List required env vars **only after** a provider is chosen and implemented |
| `.env.example` | Do not add placeholder provider keys until implementation sprint approves |

**No provider env vars are required today.**

---

## Response contract

### Current behavior

| Case | HTTP | Body code |
| ---- | ---- | --------- |
| Invalid JSON | 400 | `INVALID_JSON` |
| Invalid body shape | 400 | `INVALID_BODY` |
| Validation failure | 400 | `VALIDATION_ERROR` |
| Valid submission, no delivery | **501** | **`CONTACT_DELIVERY_NOT_CONFIGURED`** |

All error bodies include `ok: false`, `code`, `message`.

### Future configured behavior (not implemented)

| Case | HTTP | Notes |
| ---- | ---- | ----- |
| Valid submission, adapter success | 200 or 202 | `{ ok: true, ... }` — exact shape TBD at implementation |
| Adapter failure | 502 or 503 | Plain client message; no secret leakage |
| Misconfigured adapter | 501 | Same family as not-configured |

---

## Error handling rules (future implementation)

- Validate required fields **before** any provider call.
- Never expose provider API keys, SMTP passwords, or raw stack traces to the client.
- Client-facing errors: plain, honest, actionable.
- Log provider details **server-side only** when appropriate (hosting logs).
- Rate limiting, CAPTCHA, honeypot: **future-only** — not in current scope.
- Do not store submissions in a database unless a future sprint explicitly adds persistence.

---

## Provider candidates (high level)

**No provider selected yet.**

Full comparison and decision criteria: [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md). Launch timing: [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

Selection should happen when:

- A **real client launch** requires working contact (launch gate outcome 3), or
- Product explicitly schedules a provider implementation sprint after [`sprint-decision-checklist.md`](sprint-decision-checklist.md) green-light.

---

## Recommended future decision path

Before implementing real delivery:

1. [ ] Real client/site launch need **or** explicit roadmap decision
2. [ ] [`sprint-decision-checklist.md`](sprint-decision-checklist.md) completed
3. [ ] Provider selected (document rationale)
4. [ ] Env var names documented in deployment runbook
5. [ ] Adapter implemented behind `ContactProviderAdapter`
6. [ ] Route integration — missing config still fails honestly
7. [ ] Manual verification + QA checklist update
8. [ ] [`deployment-runbook.md`](deployment-runbook.md) updated with required secrets
9. [ ] [`core-api-stability-review.md`](core-api-stability-review.md) / matrix updated

---

## Current non-capabilities

Explicitly **not implemented**:

- Real email delivery
- Provider SDK or SMTP client
- Database storage of submissions
- Admin dashboard or notification templates
- CAPTCHA or spam/rate-limit layer
- Attachment uploads
- Autoresponder emails
- Required provider environment variables
- CRM/webhook integrations

---

## Future implementation acceptance criteria

A future **contact delivery implementation sprint** must prove:

- [ ] Missing provider config → honest not-configured response (no fake 200)
- [ ] Valid configured submission → sends via selected adapter
- [ ] Provider failure → safe non-success response; secrets not exposed
- [ ] `ContactForm` shows accurate user-facing status (success vs error)
- [ ] Deployment docs list required env vars
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm build` pass
- [ ] No provider logic in UI primitives or `ContactForm`
- [ ] Feature module maturity docs updated if behavior changes

---

## Review triggers

Revisit this document:

- Before implementing real contact delivery
- Before choosing a provider
- After first real client launch using contact
- Before package extraction touching contact module
- Before generator/CLI work
- If contact module maturity level changes (Level 2 → 3 adapter-ready)

---

*Contract version: Sprint 063 (boundary polish); planning: Sprint 108. Provider: not selected. Delivery: not implemented. Main: 501 stub.*
