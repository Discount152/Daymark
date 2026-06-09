# Client Intake Packet

Minimum project intake needed **before starting a real AtlasFront client fork**.

**Before intake:** [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) — authorization, private workspace, screening (filled copy in private area only). **Primary intake doc (Sprint 066):** [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) — start gate, contact/visual/gallery, non-goals, handoff summary. **Style/design (client-facing):** [`client-style-direction-intake.md`](client-style-direction-intake.md). **Scope + approval + changes:** [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`client-change-request-workflow.md`](client-change-request-workflow.md) (post-approval). This packet adds field-level tables; use with kickoff chain.

Related: [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md), [`real-client-intake-packet-readiness-polish-report.md`](real-client-intake-packet-readiness-polish-report.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`client-site-setup.md`](client-site-setup.md), [`customization-map.md`](customization-map.md), [`assets-and-media.md`](assets-and-media.md), [`contact-provider-contract.md`](contact-provider-contract.md), [`deployment-runbook.md`](deployment-runbook.md), [`framework-vs-starter.md`](framework-vs-starter.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

Sprint 026 — process documentation only; **no client fork performed**.

---

## Purpose

**Companion to** [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) — field-level intake tables. The kickoff packet is the **primary** decision packet (summary, recipe/module discovery, contact, gated flags); **this doc** adds detailed capture tables and internal AtlasFront mapping notes.

Collect after preflight **Proceed to intake** ([`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md)). Store **filled** rows in private workspace / future client fork — **not** AtlasFront main.

This is **not**:

- A contract or statement of work
- Legal advice or pricing estimates
- SLA or support commitments
- A design brief replacement (use [`client-style-direction-intake.md`](client-style-direction-intake.md))
- A proposal/scope doc (use [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md))
- Implementation instructions (use [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) after approval + fork)
- A promise that every requested module or gated feature ships in v1

This **is**:

- Field-level intake before fork work
- Recipe/page/module **discovery** (final inclusion → proposal/scope)
- Content, asset, contact, and deployment capture
- A boundary guide so client customization does not hide framework changes

Use with [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) before public launch.

### Intake boundaries

| vs | Rule |
| -- | ---- |
| **Preflight** | Authorization and placement already confirmed |
| **Kickoff packet** | Kickoff owns summary + start gate; this doc expands tables |
| **Style direction** | Look/tone/references/no-clone — parallel or after core intake |
| **Proposal/scope** | Intake feeds proposal; proposal agrees v1 |
| **Fork** | Fork only after approval — not during intake |

---

## How to use this packet

**Start with:** [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) for project-fit questions and kickoff summary; use **this packet** for detailed field tables.

1. Complete intake **before** creating the client fork (or in parallel with early discovery).
2. Mark each section **Ready**, **Missing**, **Client decision needed**, **Developer decision needed**, or **Deferred**.
3. Do not start fork customization until **Client identity**, **Site scope**, and **Framework boundary rules** are at least drafted.
4. Revisit **Contact delivery** and **Legal** sections before launch—draft forks may proceed with documented limitations.

---

## Client Identity

| Field | Question / input | Owner | Status | Notes |
| ----- | ---------------- | ----- | ------ | ----- |
| Business name | Public-facing name for site header, metadata, footer | Client | | |
| Legal business name | Registered name if different from brand name | Client | | |
| Industry | e.g. creative studio, local service, professional services | Client | | |
| Location / service area | City, region, mobile vs storefront, service radius | Client | | |
| Primary audience | Who the site should speak to | Client | | |
| Short business description | 1–3 sentences for about/SEO context | Client | | |
| Preferred tone / voice | e.g. calm, premium, approachable, technical | Client | | |
| Competitors or inspiration | URLs or names (not for copying—positioning reference) | Client | | Optional |
| Existing website URL | Current site, if any | Client | | Optional |

**Maps to:** `src/config/site.config.ts`, `src/content/pages/about.content.ts`, SEO defaults.

---

## Brand Inputs

| Input | Question / deliverable | Owner | Status | Notes |
| ----- | ---------------------- | ----- | ------ | ----- |
| Logo files | SVG preferred; PNG if needed | Client | | |
| Favicon | `.ico` or `.svg` for browser tab | Client | | |
| Brand colors | Hex or reference palette for token updates | Client / Developer | | Developer applies in `src/styles/globals.css` |
| Fonts | If client supplies licensed fonts or Google Font choices | Client | | Optional if staying on starter typography |
| Imagery style | Photo vs illustration, mood, do/don’t examples | Client | | |
| Photography availability | Client-supplied vs stock vs none at launch | Client | | |
| Social links | Twitter/X, Instagram, LinkedIn, etc. | Client | | |
| Brand do / don’t list | Colors, language, imagery restrictions | Client | | Optional |

**Maps to:** `src/config/site.config.ts` (social), `public/logos/`, `public/favicon.ico`, theme tokens.

See [`assets-and-media.md`](assets-and-media.md).

---

## Homepage recipe discovery (internal mapping)

Likely recipe from kickoff — confirm one of: `serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, `personalBrand`. Preview: `/recipes` in AtlasFront main. **Discovery only** — client does not need recipe names; explain outcomes in plain language in proposal.

See kickoff [Homepage Recipe Selection](real-client-kickoff-packet.md#homepage-recipe-selection) and [`client-homepage-recipes.md`](client-homepage-recipes.md).

---

## Site Scope

For each route/module, record launch intent. Core modules: `services`, `gallery`, `faq`, `testimonials`, `team`, `contact` — see [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md). **Including a module in intake does not promise v1 delivery** — proposal/scope decides.

| Route / module | Needed for launch | Needed later | Not needed | Unsure | Notes |
| -------------- | ----------------- | ------------ | ---------- | ------ | ----- |
| `/` — Homepage | | | | | |
| `/about` | | | | | |
| `/services` — listing | | | | | |
| `/services/[slug]` — detail pages | | | | | |
| `/gallery` or portfolio | | | | | |
| `/faq` | | | | | |
| `/contact` | | | | | |
| `/testimonials` | | | | | |
| `/team` | | | | | |
| `/privacy` | | | | | |
| `/terms` | | | | | |

**Developer actions after scope is set:**

- Update `src/config/navigation.config.ts` and `src/config/footer.config.ts` if pages are hidden.
- Remove or stub content for pages marked **Not needed** only after nav/footer alignment.
- Do **not** add new routes in the client fork unless separately approved as framework work.

---

## Content Inputs

Client-specific authored copy belongs in **`src/content/`** (see [`customization-map.md`](customization-map.md)).

| Content area | Deliverable | Owner | Status | Content file (typical) |
| ------------ | ----------- | ----- | ------ | ---------------------- |
| Homepage hero | Eyebrow, title, subtitle, section copy | Client | | `src/content/pages/home.content.ts` |
| About page | Eyebrow, intro, values, CTA | Client | | `src/content/pages/about.content.ts` |
| Services — page framing | Title, intro, CTAs, eyebrow | Client | | `src/content/pages/services.content.ts` |
| Services — line items | Names, slugs, descriptions, detail body | Client | | `src/content/services/services.content.ts` |
| Gallery | Page copy, items, categories, optional image refs | Client | | `src/content/gallery/gallery.content.ts` |
| FAQ | Page copy, Q&A pairs | Client | | `src/content/faqs/faqs.content.ts` |
| Testimonials | Page copy, quotes, attribution | Client | | `src/content/pages/testimonials.content.ts`, `testimonials/` |
| Team | Page copy, member bios | Client | | `src/content/pages/team.content.ts`, `team/` |
| Contact page | Intro, form labels, office note | Client | | `src/content/pages/contact.content.ts` |
| Privacy policy | **Final or counsel-approved copy** | Client / Legal | | `src/content/legal/privacy.content.ts` |
| Terms of use | **Final or counsel-approved copy** | Client / Legal | | `src/content/legal/terms.content.ts` |
| Calls to action | Primary/secondary labels per page where applicable | Client | | Various page content modules |

**Acceptable during draft fork:** placeholder or stub copy with client approval.

**Not acceptable for public launch:** starter/demo AtlasFront copy, fictional testimonials presented as real, placeholder legal pages without client/legal sign-off.

---

## Contact Delivery Decision

Record primary outcome: **1** stub honest / **2** alternate path / **3** provider required — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

AtlasFront ships a contact form UI and `POST /api/contact` **contract stub**. Valid submissions currently return **501** `CONTACT_DELIVERY_NOT_CONFIGURED` — **no email or CRM delivery** in main unless Outcome **3** is scoped in the **client fork**.

| Question | Options / notes | Owner | Status |
| -------- | --------------- | ----- | ------ |
| Is a **working contact form** required for launch? | Yes / No / Later | Client | |
| Is **mailto** or a visible phone/email link acceptable temporarily? | Yes / No | Client | |
| Who should receive submissions? | Email address(es) | Client | |
| One inbox or multiple recipients? | | Client | |
| Autoresponder needed? | Yes / No | Client | |
| Spam protection required? | Yes / No / Later | Client | |
| Provider preference | Resend, SendGrid, SMTP, other, no preference | Client / Developer | |
| SMTP required by client email host? | Yes / No / Unknown | Client | |
| Who owns provider account setup? | Client / Developer / Agency | | |
| Who owns production env var access? | | Developer / DevOps | |

**Framework rule:** Real contact delivery requires a **separate provider implementation sprint** green-lit via [`sprint-decision-checklist.md`](sprint-decision-checklist.md). Do **not** add provider SDKs during routine client customization.

See [`contact-provider-contract.md`](contact-provider-contract.md).

---

## Legal / Compliance Inputs

**AtlasFront does not provide legal advice.** Final privacy, terms, and compliance copy must come from the **client or qualified counsel**.

| Topic | Question | Owner | Status | Notes |
| ----- | -------- | ----- | ------ | ----- |
| Privacy policy | Who drafts/reviews? Counsel required? | Client / Legal | | Replace starter placeholder |
| Terms of use | Who drafts/reviews? | Client / Legal | | Replace starter placeholder |
| Cookie / consent banner | Required at launch? | Client / Legal | | Not in Core today |
| Analytics / tracking | Google Analytics, Plausible, none, later | Client | | Affects privacy disclosures |
| GDPR / regional privacy | Applicable jurisdictions? | Client / Legal | | |
| Business registration details | Needed on site or legal pages? | Client | | |
| Refund / cancellation policy | Relevant to business model? | Client / Legal | | Optional route or legal section |
| Accessibility expectations | WCAG target, audit required? | Client | | QA baseline in [`qa-checklist.md`](qa-checklist.md) |

**Draft fork:** placeholder legal with explicit “not for production” is acceptable for **private preview only**.

**Public launch:** counsel-approved or client-owned final legal copy is required.

---

## Asset Inputs

| Asset | Required for launch? | Owner | Status | Location |
| ----- | -------------------- | ----- | ------ | -------- |
| Logo | Recommended | Client | | `public/logos/` |
| Favicon | Recommended | Client | | `public/favicon.ico` or `.svg` |
| Open Graph default image | Recommended | Client | | `public/images/og/` |
| Gallery images | If gallery page launches | Client | | `public/images/gallery/` + content `image.src` |
| Team photos | If team page launches | Client | | `public/images/team/` (convention) |
| Testimonial photos | Optional | Client | | |
| Service images / icons | Optional | Client | | |
| Image ownership / licensing | Confirm client rights to all media | Client | | |
| Alt text | Descriptive alt for meaningful images | Client / Developer | | Required when `image` is set |

Build can succeed **without** gallery images (placeholder UI). Public launch should not imply real photography where placeholders remain unless accepted in launch checklist.

See [`assets-and-media.md`](assets-and-media.md).

---

## Deployment Inputs

| Input | Question | Owner | Status | Reference |
| ----- | -------- | ----- | ------ | --------- |
| Deployment platform | Vercel, Netlify, VPS, other | Developer | | [`deployment-runbook.md`](deployment-runbook.md) |
| Domain / DNS ownership | Registrar, who configures records | Client / Developer | | |
| Production URL | Final canonical origin | Client | | `NEXT_PUBLIC_SITE_URL` |
| Environment variables | Who sets host secrets | Developer | | |
| Preview URL needs | PR previews, staging subdomain | Developer | | |
| Analytics accounts | If enabled | Client / Developer | | |
| Email / provider accounts | If contact delivery sprint approved | Client / Developer | | |
| Launch timing | Target date, blackout windows | Client | | |
| Rollback expectations | Redeploy prior build, DNS revert | Developer | | |

Use [`first-deploy-checklist.md`](first-deploy-checklist.md) and [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) before go-live.

---

## Framework Boundary Rules For Client Work

During a client fork, follow these rules:

| Rule | Detail |
| ---- | ------ |
| Client copy | `src/content/` only |
| Client config | `src/config/` only |
| Client assets | Documented `public/` paths per [`assets-and-media.md`](assets-and-media.md) |
| Separate framework work | Reusable Core/module improvements → separate AtlasFront sprint, not buried in client repo |
| No provider SDK in customization | Unless contact provider sprint is explicitly approved |
| No package extraction | During client fork |
| No broad Core refactor | Hidden inside client customization |
| No starter polish upstream | Client branding stays in client fork |
| Honest contact UI | Do not show fake success if delivery is 501 stub |

If fork work reveals a **reusable framework defect**, document it and port the fix back to AtlasFront via governance process—not as one-off client hacks.

See [`framework-vs-starter.md`](framework-vs-starter.md), [`implementation-rules.md`](implementation-rules.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md).

---

## Gated-work screening (intake)

Flag in private notes if client requests — see [`gated-work-registry.md`](gated-work-registry.md):

| Request | Flag |
| ------- | ---- |
| Provider-backed form email | Outcome 3 / provider sprint |
| CMS / admin | Gated — not routine v1 |
| Ecommerce / payments | Scope reconciliation or defer |
| Booking / portal | Gated discovery |
| Automation / builder / CLI / extraction | Gated |

---

## No-clone / differentiation

Capture in kickoff + [`client-style-direction-intake.md`](client-style-direction-intake.md): brand personality, inspiration (not copy), anti-copy list, distinct value. **Same framework quality; different visual identity.**

---

## Stop conditions (before proposal/scope)

Align with kickoff — stop if: authorization unclear, no private workspace, site goal unknown, contact conflict, gated work as routine build, clone unresolved, or filled records would go to main.

---

## Handoff to proposal / scope

When [kickoff intake complete](real-client-kickoff-packet.md#intake-complete--ready-for-proposalscope), transfer field tables into [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md). Complete style intake if needed → approval workflow → fork start gate.

---

## Intake Completion Checklist

Summary gate **before proposal/scope** (fork requires additional approval + start gate):

| Area | Ready | Missing | Client decision needed | Developer decision needed | Deferred |
| ---- | ----- | ------- | ---------------------- | ------------------------- | -------- |
| Client identity | | | | | |
| Brand inputs | | | | | |
| Site scope | | | | | |
| Content inputs (minimum) | | | | | |
| Contact delivery decision | | | | | |
| Legal / compliance ownership | | | | | |
| Asset plan | | | | | |
| Deployment plan | | | | | |
| Framework boundaries understood | | | | | |

**Minimum to move to proposal/scope:** Client identity, site goal/CTA, site scope drafted, contact outcome documented, gated flags noted, content/asset ownership known, no-clone/style path scheduled.

**Minimum to start fork customization:** Approved scope per [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), kickoff start gate, deployment target draft, legal ownership acknowledged, framework boundaries accepted.

**Minimum for public launch:** See [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

*Client intake packet version: Sprint 090 (intake stack final review). Evidence: [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md).*
