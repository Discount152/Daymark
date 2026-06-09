# Real Client Kickoff Packet

Use **before** starting a **real** AtlasFront client fork — when a business has committed to a site and you are about to copy AtlasFront into a client-specific workspace.

Related: [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`client-style-direction-intake.md`](client-style-direction-intake.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`real-client-intake-packet-readiness-polish-report.md`](real-client-intake-packet-readiness-polish-report.md), [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`client-intake-packet.md`](client-intake-packet.md), [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md).

Sprint 046 — kickoff packet; Sprint 066 — intake readiness polish; Sprint 090 — intake stack final review. **Not** a fake client, not a generator, not contact implementation.

---

## Purpose

**Prerequisites for real clients:** Pass [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) (AtlasFront product ready). Complete [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) (**Proceed to intake**) in a **private workspace** — authorization, record placement, gated/contact screening — before formal kickoff/intake. Operating path: [`real-client-operating-readiness-dry-run-plan.md`](real-client-operating-readiness-dry-run-plan.md) — **no** fake client simulation; filled records only in client fork.

This packet answers: **“Should we take this project, and what do we need before forking AtlasFront?”**

Make clear:

- This is for **real client projects** with a named business and launch intent.
- This is **not** a fictional dry run (see [`dry-runs/`](dry-runs/) for validation scenarios).
- **AtlasFront main** stays the reusable product — client work happens in a **separate client copy**.
- This packet does **not** replace [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) — it runs **before** fork work; launch checklist runs **before** public go-live.
- For field-level intake tables, also use [`client-intake-packet.md`](client-intake-packet.md).

### Doc ownership (intake stack)

| Doc | Role |
| --- | ---- |
| [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) | Authorization + private workspace + screening **before** kickoff |
| **This packet** | **Primary** kickoff decision packet — goals, recipe/module discovery, contact, assets, summary |
| [`client-intake-packet.md`](client-intake-packet.md) | **Field-level companion** — detailed tables; does not replace this packet |
| [`client-style-direction-intake.md`](client-style-direction-intake.md) | Look, tone, references, no-clone (client-facing questions) |
| [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) | Agreed v1 scope **after** intake + style |
| [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) | Build plan **after** approval + fork + dry-run |

**Filled** kickoff summaries and intake tables → **private workspace / future client fork only** — not AtlasFront main ([`gated-work-registry.md`](gated-work-registry.md) §2).

### Intake boundaries

| Boundary | Rule |
| -------- | ---- |
| **vs preflight** | Preflight = engagement safe to start; kickoff = collect project details |
| **vs style direction** | Intake = business/site goals, pages, modules, content/asset ownership; style = feel, references, no-clone design |
| **vs proposal/scope** | Intake = raw discovery; proposal = agreed v1 scope (no pricing/legal/SLA in docs) |
| **vs implementation handoff** | Intake is not build instructions; handoff after approved scope + fork dry-run |
| **vs fork** | Intake does **not** create a client fork — fork follows approval + start gate |

Recipe/module tables here are **discovery and mapping** — final inclusion is decided in proposal/scope, not promised during intake.

### Reader path (real client)

1. [`start-here.md`](start-here.md) / [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) — workflow context
1b. [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) — engagement authorization + placement (**before** this packet)
2. **This packet** — business/site-goal intake + kickoff summary
3. [`client-style-direction-intake.md`](client-style-direction-intake.md) — plain-language style/design questions (client-facing) + developer translation
4. [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) — client-facing scope summary
5. [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — record approval status + sign-off before fork
6. [`client-fork-procedure.md`](client-fork-procedure.md) — create client copy (only after start gate + scope approval)
7. Recipe → contact → assets → preview → QA → launch → deploy (see [Handoff](#handoff-to-client-fork-procedure))

---

## Client Fork Start Gate (project-fit fields)

**Workflow order:** preflight → kickoff/intake → proposal → **approval** → **[fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval)** (canonical checklist in fork procedure) → create fork.

**Do not create or customize a client fork** until scope is approved per [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) (**Approved to proceed** or **Approved with accepted limitations**; `CLIENT-SCOPE-APPROVAL.md` in private workspace) **and** all rows below are **known** or **explicitly deferred** with owner + date:


| # | Must be known |
| - | ------------- |
| 1 | Business / public brand name |
| 2 | Decision maker (copy, design, launch approval) |
| 3 | Primary **site goal** (lead gen, portfolio, local info, product story, campaign, personal brand) |
| 4 | **Homepage recipe** choice + rationale — from [`client-style-direction-intake.md`](client-style-direction-intake.md) translation + developer confirmation (`serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, `personalBrand`) |
| 5 | **Routes/modules** in v1 (including gallery yes/no) |
| 6 | **Content ownership** (client vs developer; what is placeholder) |
| 7 | **Style direction** captured via [`client-style-direction-intake.md`](client-style-direction-intake.md) (feel, references, no-clone) |
| 8 | **Visual readiness** state per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) |
| 9 | **Gallery readiness** (no / partial / launch-ready) if `/gallery` in scope — [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| 10 | **Contact outcome** **1**, **2**, or **3** — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| 11 | **Preview goal** (internal draft) vs **launch target** (public go-live date or deferred) |
| 12 | **Explicit non-goals** for v1 agreed (see below) |

Also pass [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) (AtlasFront workflow ready — not per-client content).

---

## Before Accepting The Project

Confirm these are known or explicitly deferred with a named owner:

- [ ] **Client / business name** known
- [ ] **Decision maker** known (who approves copy, design, launch)
- [ ] **Site purpose** known (why the site exists)
- [ ] **Rough page needs** known (which routes/modules matter)
- [ ] **Launch timeline** known (draft vs hard deadline)
- [ ] **v1 scope boundary** aligned (what is in first version vs later — no pricing numbers in docs)
- [ ] **Domain / hosting expectations** known (who buys domain, which host)
- [ ] **Who supplies copy and assets** known
- [ ] **Whether contact form must work at launch** known (or alternate path accepted)
- [ ] **Whether legal / privacy copy is needed** for public launch known

If multiple items are **unknown**, treat as **stop conditions** (see below) or document as **launch blockers** in the kickoff summary.

---

## Client Intake Questions

### Business Identity

| Question | Notes |
| -------- | ----- |
| Business name (public) | Header, metadata, footer |
| Legal / entity name (if shown) | Contact page, footer |
| Industry / category | Recipe and copy tone |
| Owner / decision maker | Approvals, sign-off |
| Primary contact (project) | Day-to-day vs decision maker |
| Preferred visitor contact method | Ties to contact Outcome 2 |
| Location / service area | Local vs remote, service radius |
| Phone, email, social | What appears on site |
| Existing site / social URLs | Migration, redirects, brand reference |
| Target launch domain (if known) | `NEXT_PUBLIC_SITE_URL` planning |

**Maps to:** `src/config/site.config.ts`, about/contact content.

---

### Site Goal

| Question | Notes |
| -------- | ----- |
| What should visitors **do**? | Call, book, browse services, view work, buy/inquire, sign up |
| What is the **primary CTA**? | One main action for homepage |
| Site type | Informational, portfolio, local presence, product showcase, **campaign/landing**, or **personal brand** |

Use answers to narrow homepage recipe (next section).

---

### Homepage Recipe Selection

AtlasFront ships **six** manual homepage recipes. Preview in AtlasFront main at `/recipes`, then choose one for the client copy’s `/`.

| Recipe | Best when |
| ------ | --------- |
| **serviceBusiness** | Service-led local/professional business (default when unsure) |
| **studioPortfolio** | Visual/portfolio work should lead |
| **localBusiness** | Location, hours, visit, neighborhood presence lead |
| **productBrand** | Products/categories/brand story lead (not ecommerce cart) |
| **landingPage** | Single offer / campaign / conversion focus |
| **personalBrand** | Individual-led consultant/coach/creator |

**Workflow:** [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) — selection matrix, decision tree, manual `page.tsx` adoption.

**After adoption:** [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md).

**Not available:** config-selected recipe switching, registry, or runtime switcher.

---

### Feature modules (AtlasFront main)

Six modules only — **no** catalog/ecommerce in Core: `services`, `gallery`, `faq`, `testimonials`, `team`, `contact`. Maturity: [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md).

| Module | Include in v1? | Notes |
| ------ | -------------- | ----- |
| Services | | `/services` + detail slugs |
| Gallery | | Optional images — [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| FAQ | | |
| Testimonials | | Quote permission |
| Team | | Text-only OK in starter |
| Contact | | Outcome 1/2/3 required |

---

### Pages / Routes

Ask which starter routes the client needs in **v1**:

| Route | Needed? | Notes |
| ----- | ------- | ----- |
| `/` (homepage) | Usually yes | Recipe vs framework reference |
| `/about` | | |
| `/services` + `/services/[slug]` | | Service records in content |
| `/gallery` | | Record readiness: no / partial / launch-ready — [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| `/faq` | | |
| `/contact` | | Form + contact decision gate |
| `/testimonials` | | Permission to publish quotes |
| `/team` | | Headshots optional |
| `/privacy` | | Required for many public launches |
| `/terms` | | As needed |
| **Custom pages** | | Out of starter — scope explicitly |

Disable or de-emphasize nav items the client does not need via config.

---

### Content ownership

| Content | Who provides? | Preview (OK temporary?) | Launch-blocking if missing? |
| ------- | ------------- | ------------------------- | --------------------------- |
| Homepage / recipe copy | | Starter copy replace before launch | Usually yes |
| Service descriptions | | | If `/services` is primary proof |
| About copy | | | |
| FAQ | | | |
| Testimonials | | Permission required | If published quotes used |
| Team bios | | | |
| Legal (privacy/terms) | Client/legal | Placeholder OK for preview | Often launch-blocking |

**Rules:**

- Authored copy in `src/content/` and `src/config/` — not in components ([`customization-map.md`](customization-map.md)).
- Document **preview limitations** in fork notes (what is still starter/reference text).
- Do not imply real portfolio/products/testimonials exist when content is placeholder.

---

### Asset readiness

Connect to [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md). Record **overall visual state**: Draft (N/A for real client) → **Local Client Preview** → **Public Launch Candidate**.

| Asset | Available now | Pending | Not needed | Launch-blocking? | Limitation accepted (Yellow)? |
| ----- | ------------- | ------- | ---------- | ---------------- | ----------------------------- |
| Logo (or text-only brand) | | | | | |
| Favicon / app icon | | | | | |
| OG / social preview | | | | | |
| Gallery images | | | | If gallery is primary proof | |
| Other section imagery | | | | Recipe-dependent | |
| Brand colors / tokens | | | | If contrast fails QA | |
| Typography / fonts | | | | | |

**References:** [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`gallery-asset-workflow.md`](gallery-asset-workflow.md), [`assets-and-media.md`](assets-and-media.md).

**Image ownership / license:** Client confirms rights — required before launch for every meaningful photo.

---

### No-clone / visual differentiation

```txt
Same framework quality system.
Different client visual identity.
```

| Question | Notes |
| -------- | ----- |
| Brand personality in one sentence | What should feel distinct |
| Sites they like (and why) | Inspiration — not copying |
| What must **not** be copied | Competitors, starter look, prior client |
| Existing brand assets? | Logo, colors, fonts |
| What makes this business/site distinct | For proposal + style intake |

Full client-facing style questions: [`client-style-direction-intake.md`](client-style-direction-intake.md). **Do not** treat intake as a logo/name swap of the starter.

### Visual Direction (developer notes)

| Question | Notes |
| -------- | ----- |
| Preferred aesthetic | Calm, bold, minimal, warm, etc. |
| Brand colors | Hex or references |
| Font preferences | Or stay on semantic tokens |
| Accessibility concerns | Contrast, motion, readability |

**Workflow:** [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`visual-preset-strategy.md`](visual-preset-strategy.md) (strategy only — no runtime preset switcher).

**Visual / assets:** [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`asset-starter-pack.md`](asset-starter-pack.md) quick table. **After token changes:** [`token-change-safety-gate.md`](token-change-safety-gate.md), [`visual-qa-checklist.md`](visual-qa-checklist.md).

---

### Contact Delivery

Record primary outcome in kickoff summary: **1** stub honest / **2** alternate path / **3** provider required. Guide: [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md).

| Question | Notes |
| -------- | ----- |
| Must the **built-in form send email** at launch? | If yes → **Outcome 3** + implementation sprint in client fork |
| Is **mailto / phone / social / external form** enough? | **Outcome 2** — built-in form optional or honestly limited |
| Local preview only, client accepts 501? | **Outcome 1** — not for public launch that promises form delivery |
| Who owns the **recipient inbox**? | |
| Is **DNS / domain** access available for provider verification? | |
| Who maintains **provider credentials**? | |

**Decide using:** [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

**If Outcome 3:** [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) (choose provider) + [`contact-provider-contract.md`](contact-provider-contract.md) (implement in client fork). **Do not** open selection criteria for Outcomes 1 or 2.

**Today in starter:** valid form POST → **501** `CONTACT_DELIVERY_NOT_CONFIGURED` — honest UI, no fake success.

---

### Launch / Deployment

| Question | Notes |
| -------- | ----- |
| Domain name | |
| Hosting target | Vercel, Netlify, other |
| Production URL | `NEXT_PUBLIC_SITE_URL` |
| Who controls **DNS** | |
| Launch **deadline** | |
| Launch **approver** | Decision maker sign-off |

**Later:** [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## Launch boundaries

| Gate | What is enough |
| ---- | -------------- |
| **Local preview** | [`local-preview-checklist.md`](local-preview-checklist.md) — documented gaps OK; honest contact 501; gallery placeholders OK if labeled |
| **Public launch** | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) — Green or **Yellow** with written acceptance |
| **Red / do not launch** | Missing decision maker, misleading contact form, unlicensed images, illegal scope in v1 without re-scope |

**Yellow examples:** gallery placeholders short-term, OG deferred, contact Outcome 1/2 with honest copy.

**Contact reminder:** Outcome **1** is not acceptable for public launch that promises working form email. Outcome **3** blocks launch until provider sprint in **client fork**.

---

## Explicit non-goals (v1)

Record what is **out of scope** for the initial client fork unless explicitly added to scope and budget:

| Common non-goal | Default |
| --------------- | ------- |
| Ecommerce / cart / checkout / Stripe | Out of scope — client fork only if re-scoped |
| CMS / admin / backoffice | Future-only |
| Booking / scheduling system | Future-only |
| Accounts / login / portal | Future-only |
| Blog / newsletter | Future-only in Core |
| Contact provider implementation | Only if Outcome **3** + separate sprint |
| Gallery lightbox / filters / upload | Future-only |
| Config-selected recipe switching | Future-only — manual adoption only |
| Package extraction / generator / CLI | Future-only |
| AtlasFront Core refactors | Backlog only via governed sprint |

Mark **future scoped** — not “impossible forever.”

---

## Gated-work flags during intake

If the client requests any of the following, **flag** in kickoff summary and route per [`gated-work-registry.md`](gated-work-registry.md) — do not treat as routine public-site v1 without discovery:

| Signal | Typical route |
| ------ | ------------- |
| Form must email at launch | Contact Outcome **3** + provider scope |
| CMS / admin / backoffice | Future-phase / private discovery |
| Ecommerce / cart / payments | V1 scope reconciliation or defer |
| Booking / client portal | Gated discovery |
| Automation / visual builder | Gated — not default workflow |
| Generator / CLI / package extraction | Gated |
| Road Repave / major architecture | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) |

Gated signal does **not** always end the project — it prevents accidental routine routing.

---

## Intake complete — ready for proposal/scope

Move to [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) when:

| Criterion | Status |
| --------- | ------ |
| Business / site goal and primary CTA known | |
| Rough pages and feature modules discovered | |
| Likely homepage recipe identified (developer-confirmed) | |
| Content and asset ownership known | |
| Contact outcome (1 / 2 / 3) documented | |
| Gated-work requests flagged | |
| No-clone / style direction started or scheduled | |
| Private record placement confirmed | |
| Missing critical inputs listed (may be Yellow/deferred) | |

**Not required yet:** fork creation, implementation handoff, filled `CLIENT-SCOPE-APPROVAL.md` (comes after proposal + approval workflow).

---

## Handoff to proposal / scope

Copy from kickoff summary + [`client-intake-packet.md`](client-intake-packet.md) into [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md):

| Handoff field | Source |
| ------------- | ------ |
| Business / site goal, audience, primary CTA | Kickoff — Site Goal |
| Likely recipe + rationale | Kickoff — Recipe Selection |
| Requested pages / modules | Kickoff tables + intake Site Scope |
| Included / not-included features | Non-goals + module table |
| Content responsibilities | Content ownership tables |
| Asset readiness | Asset readiness + intake Asset Inputs |
| Contact outcome + notes | Contact Delivery section |
| Gated-work flags | Gated-work flags + non-goals |
| No-clone / style notes | No-clone section + style intake |
| Launch constraints | Launch / Deployment |
| Missing inputs / Yellow assumptions | Kickoff summary blockers |

Then run style intake if not complete → [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) (§1b–1h, complete per §17) → [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) → fork start gate.

---

## Kickoff Decision Summary

Copy into the client fork report or project notes:

```markdown
## Kickoff Decision Summary

- **Client / business:**
- **Decision maker:**
- **Site goal / primary CTA:**
- **Selected recipe:** (serviceBusiness | studioPortfolio | localBusiness | productBrand | landingPage | personalBrand)
- **Recipe rationale:**
- **Required routes:**
- **Excluded routes / modules:**
- **Feature modules in v1:** (services, gallery, faq, testimonials, team, contact)
- **Content ownership notes:** (client vs dev; placeholder areas)
- **Visual readiness state:** (local preview | public launch candidate)
- **Gallery readiness:** (no | partial | launch-ready) — if /gallery in scope
- **Asset gaps:** (logo, favicon, OG, gallery, other)
- **Contact outcome:** (1 stub honest | 2 alternate path | 3 provider required)
- **Contact notes:** (primary channel if Outcome 2)
- **Legal status:** (placeholder | approved | N/A)
- **Preview goal / launch date:**
- **Deployment target / domain:**
- **Explicit non-goals (v1):**
- **Known launch blockers:**
- **Preview limitations documented:**
- **Framework backlog candidates:**
- **Recommended next sprint after fork:** (e.g. content pass, assets, contact provider — not automatic)
```

---

## Stop Conditions

### Stop before proposal/scope

Do **not** open proposal/scope until:

| Condition | Why it blocks |
| --------- | ------------- |
| Preflight not **Proceed to intake** | Authorization or placement missing |
| Client identity or authorization unclear | Cannot collect private details |
| Private workspace / fork location unknown | Records would land in wrong repo |
| Site goal or primary CTA unknown | Cannot define scope |
| Contact expectation conflicts with provider boundaries | Misleading launch risk |
| Gated work treated as routine v1 site | Needs discovery first |
| Clone/copy request unresolved | No-clone violation |
| Filled intake would be stored in AtlasFront main | Registry §2 violation |

### Stop before client fork

**Continue** to [`client-fork-procedure.md`](client-fork-procedure.md) only when product gate allows, **proposal approved**, start gate clear, and:

| Condition | Why it blocks fork |
| --------- | ------------------ |
| No decision maker | No one can approve copy, design, or launch |
| No clear site goal | Recipe and IA cannot be chosen |
| No agreement on **contact delivery** | Risk of misleading form or lost leads |
| Missing **launch-critical assets** without written deferral | Broken brand trust at go-live |
| **Legal / privacy** ownership unknown for public launch | Compliance risk |
| **Unrealistic scope** in approved v1 without re-scope | Wrong product fit |
| Unclear **domain / DNS / provider credentials** | Deploy and contact sprints stall |

Validation dry runs may proceed with fictional scenarios; **real client kickoff** should not use fake filled records in main.

---

## Handoff To Client Fork Procedure

After kickoff summary is drafted, follow docs **in this order**:

0. [`client-style-direction-intake.md`](client-style-direction-intake.md) — before start gate if not already done
0b. [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) — scope summary for client review
0c. [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — record approval before fork
1. [`client-fork-procedure.md`](client-fork-procedure.md) — create client copy (start gate + approval complete)
1b. [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) — post-copy verify, customization order, route smoke, sign-off
1c. [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) — after dry-run sign-off; plan client-specific implementation sprints (no AtlasFront main work)
2. [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) + [`client-homepage-recipes.md`](client-homepage-recipes.md) — manual recipe adoption
3. [`customization-map.md`](customization-map.md) — content, config, assets
4. [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) — logo, favicon, OG, tokens
5. [`gallery-asset-workflow.md`](gallery-asset-workflow.md) — if gallery in scope
6. [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) — confirm Outcome 1/2/3 in fork notes
7. [`local-preview-checklist.md`](local-preview-checklist.md) + [`qa-checklist.md`](qa-checklist.md)
8. [`token-change-safety-gate.md`](token-change-safety-gate.md) + [`visual-qa-checklist.md`](visual-qa-checklist.md) — if tokens/visuals changed
9. [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) — before public launch
10. [`first-deploy-checklist.md`](first-deploy-checklist.md) + [`deployment-runbook.md`](deployment-runbook.md) — deploy

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).


---

*Real client kickoff packet version: Sprint 090 (intake stack boundaries, proposal handoff). Evidence: [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md), [`real-client-intake-packet-readiness-polish-report.md`](real-client-intake-packet-readiness-polish-report.md).*
