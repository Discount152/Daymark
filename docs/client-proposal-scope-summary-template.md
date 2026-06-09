# Client Proposal / Scope Summary Template

Turn completed **business intake** + **style direction** into a **client-facing scope summary** the client can read and approve **before** fork work and implementation.

Related: [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`real-client-engagement-intake-packet-final-review-report.md`](real-client-engagement-intake-packet-final-review-report.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-style-direction-intake.md`](client-style-direction-intake.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`gated-work-registry.md`](gated-work-registry.md), [`real-client-proposal-scope-packet-final-review-report.md`](real-client-proposal-scope-packet-final-review-report.md).

Sprint 070 — template; Sprint 091 — proposal/scope stack final review. **Template only** in AtlasFront main — not a contract, not pricing, not a fake proposal.

---

## 1. Purpose And Audience

**Audience:** Client and decision maker.

**Share with the client:**

> This summary confirms what the **first version** of your website includes, what we need from you, what is **not** included yet, and what must be ready before launch. When you approve this summary, we align on scope before build work begins.

**Not for the client:** Recipe/module gate jargon — keep that in the [internal appendix](#6-recipe--module-translation-appendix-developer-only) below.

**When to use:** After intake is **complete for proposal** per [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md#intake-complete--ready-for-proposalscope) and [`client-style-direction-intake.md`](client-style-direction-intake.md) (when style matters); **before** Client Fork Start Gate and [`client-fork-procedure.md`](client-fork-procedure.md). Handoff fields: kickoff [Handoff to proposal / scope](real-client-kickoff-packet.md#handoff-to-proposal--scope).

**This is not:** A legal contract, statement of work with pricing, SLA, or guarantee of launch date without blockers resolved.

### Proposal stack role

| Doc | Role |
| --- | ---- |
| Preflight + kickoff + intake | Raw discovery — [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-intake-packet.md`](client-intake-packet.md) |
| Style direction | Look, tone, no-clone — [`client-style-direction-intake.md`](client-style-direction-intake.md) |
| **This template** | **Agreed v1 scope** — included / not-included / assumptions |
| Approval / sign-off | Client accepts scope — [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) |
| Implementation handoff | Build plan **after** fork + dry-run — [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) |

**Filled** scope summaries and `CLIENT-SCOPE-APPROVAL.md` → **private workspace / client fork only** — not AtlasFront main.

### Boundaries

| vs | Rule |
| -- | ---- |
| **Intake** | Intake supplies discovery; this doc **agrees** v1 scope |
| **Approval** | Proposal describes work; approval confirms client accepted it |
| **Implementation handoff** | Not the build plan — handoff after approved scope + fork readiness |
| **Fork** | Fork follows approval + start gate — not when drafting proposal |

```txt
Same framework quality system.
Different client visual identity.
```

---

## 1b. Intake → proposal handoff

Copy from kickoff [Handoff to proposal / scope](real-client-kickoff-packet.md#handoff-to-proposal--scope) and intake tables:

| Source | Into proposal sections |
| ------ | ---------------------- |
| Business goal, CTA, audience | §2 Project Overview |
| Pages / modules (discovery) | §3, §5, §6 appendix |
| Style / no-clone | §4 |
| Content / asset ownership | §7, §8 |
| Contact outcome | §9 |
| Gated-work flags | §10, §13, §14 |
| Non-goals from kickoff | §13 |
| Missing inputs | §1c below |

---

## 1c. Assumptions and dependencies

Record plain-language assumptions (not legal contract terms):

| Assumption | Owner / dependency |
| ---------- | ------------------ |
| Client provides logo and brand assets by agreed date | Client |
| Client approves final copy before public launch | Client |
| Contact Outcome 2 — phone/email/social is primary path | Client accepts limitation |
| No provider-backed form email unless Outcome 3 separately scoped | AtlasFront main = 501 stub |
| Placeholder/Yellow assets allowed only if written in §1d | Mutual |
| Privacy/terms supplied or reviewed by client/legal — not authored by AtlasFront | Client / counsel |
| Domain, DNS, hosting accounts client-owned unless agreed | Client |
| Private workspace / fork location available | Developer |
| Recipe adoption is **manual** in client fork | Developer |

---

## 1d. Missing inputs and open questions

| Missing item | Blocks proposal? | Yellow assumption OK? | Resolve before approval? | Future phase? |
| ------------ | ---------------- | --------------------- | ------------------------ | ------------- |
| | Yes / No | Yes / No | Yes / No | Yes / No |
| | | | | |

**Examples:** missing copy, logo, gallery images, unclear contact path, unresolved gated-work expectation, unclear service list, style direction incomplete.

---

## 1e. Included v1 scope (summary checklist)

Use §3–§6 for detail. Minimum **included** list:

| Included | Detail |
| -------- | ------ |
| Primary recipe (internal appendix) | |
| Pages/routes in v1 | |
| Feature modules in v1 | services, gallery, faq, testimonials, team, contact |
| Content responsibilities | §7 |
| Asset responsibilities | §8 |
| Contact outcome (1 / 2 / 3) | §9 |
| Preview vs launch expectations | §11–§12 |
| High-level verification | lint/typecheck/build in fork; launch checklist before go-live |

---

## 1f. Not-included / excluded / deferred

| Item | Classification |
| ---- | -------------- |
| | **Not in v1** / **Future phase** / **Separate discovery** / **Gated — see registry** |

**Not included ≠ bad idea** — means not part of **this approved** v1 scope. See §10, §13, §14.

---

## 1g. Gated-work routing

If intake flagged gated work, route per [`gated-work-registry.md`](gated-work-registry.md):

| Signal | Typical v1 proposal treatment |
| ------ | ----------------------------- |
| Provider form email | Outcome 3 + separate scope — or exclude from v1 |
| CMS / admin | Future phase or separate discovery |
| Ecommerce / payments | Future phase or V1 reconciliation doc (private) |
| Booking / portal | Future phase |
| Automation / builder / CLI / extraction | Excluded / gated |
| Road Repave | [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — not routine |

Gated signal does not always end the project — it must be **visible** in §10, §13, §14.

---

## 1h. Yellow assumptions (known limitations at scope time)

Track honest limitations **accepted at approval** — not resolved by approval alone:

| Yellow assumption | Preview OK? | Launch OK if still true? | Owner to clear |
| ----------------- | ----------- | ------------------------ | -------------- |
| Alternate contact path (Outcome 2) | | | |
| Partial gallery | | | |
| Temporary favicon / OG | | | |
| Pending client legal copy | | | |
| Other: | | | |

Post-launch tracking: post-launch doc §32 pattern — do not duplicate full §33 here.

---

## 2. Project Overview (Client-Facing)

| Field | Value |
| ----- | ----- |
| Client / business name | |
| Project name (if different) | |
| Primary website goal | |
| Target audience | |
| Primary visitor action (call, quote, book, view work, etc.) | |
| Preview milestone (internal review date) | |
| Launch target (public go-live or TBD) | |
| Current website / social links | |
| Service area / location | |

**One-paragraph site summary (plain language):**

> Example: We are building a public website that helps visitors understand your services, see examples of your work, and contact you for quote requests.

Write for this client: _______________________________________________

---

## 3. Recommended Site Structure (Client-Facing)

**Included pages** (check and describe in normal words):

| Page | Included? | Notes for client |
| ---- | --------- | ---------------- |
| Homepage | | |
| About | | |
| Services (list) | | |
| Individual service pages | | How many: |
| Gallery / portfolio | | |
| FAQ | | |
| Customer reviews / testimonials | | |
| Team / staff | | |
| Contact | | |
| Privacy policy | | |
| Terms | | |
| Other: | | |

**Intentionally not in v1:** _______________________________________________

*(Internal routes: see appendix — e.g. `/services`, `/gallery`, `/contact`.)*

---

## 4. Recommended Website Style (Client-Facing)

Summarize from [`client-style-direction-intake.md`](client-style-direction-intake.md):

| Topic | Summary |
| ----- | ------- |
| Desired impression (professional, premium, friendly, etc.) | |
| Brand personality | |
| How the writing should sound | |
| Example sites you liked (inspiration only) | |
| Visual likes (light/dark, photos vs text, bold vs subtle) | |
| Colors or styles to avoid | |

**No-copy reminder for client:**

> We use example websites to understand direction. We will **not** copy another site’s design, branding, text, or photos.

**Your site should feel specific to your business** — not a reused template with only the name changed.

*(Internal: Same framework quality system. Different client visual identity.)*

---

## 5. Included Sections / Features (Client-Facing)

Check what visitors will see on the site:

| Section / feature | Included in v1? | Notes |
| ----------------- | --------------- | ----- |
| Big intro at the top | | |
| Services list | | |
| Photos / gallery of work | | |
| Before/after photos | | |
| Customer reviews | | |
| FAQ | | |
| Team / staff profiles | | |
| How-it-works / process | | |
| Pricing or starting prices | | |
| Service area / map | | |
| Product showcase (info, not online store unless scoped) | | |
| Contact buttons (phone, email) | | |
| Contact form | | |
| Booking link (external) | | |
| Social media links | | |
| Trust badges / certifications | | |
| Newsletter signup | | Usually **not** in v1 |

---

## 6. Recipe / Module Translation Appendix (Developer Only)

Populate after client-facing sections are drafted. **Not** required reading for the client.

| AtlasFront field | Value |
| ---------------- | ----- |
| Primary recipe | `serviceBusiness` \| `studioPortfolio` \| `localBusiness` \| `productBrand` \| `landingPage` \| `personalBrand` |
| Recipe rationale | |
| Borrowed sections/patterns | |
| Included modules | services, gallery, faq, testimonials, team, contact |
| Excluded modules | |
| Included routes | |
| Excluded routes | |
| Manual adoption | Per [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |
| Custom behavior requests | |
| Future framework candidate notes | |

**Future-only:** config-selected recipe switching, runtime recipe switcher.

---

## 7. Content Responsibilities

### Client-facing

| Content area | Provided by | Status | Launch-blocking? |
| ------------ | ----------- | ------ | ---------------- |
| Homepage text | Client / Developer / Mixed | | |
| About | | | |
| Services descriptions | | | |
| Service detail pages | | | |
| Gallery captions | | | |
| FAQ answers | | | |
| Testimonials (with permission) | | | |
| Team bios | | | |
| Contact page text | | | |
| Search / page descriptions (SEO snippets) | | | |
| Privacy / terms | | | |

**Temporary preview copy** (OK for internal review only): _______________________________________________

**Must replace before launch:** Starter/demo language from the reference site — never launch as final client copy without approval.

### Developer

- Wire approved copy into the client site
- Flag missing content as blockers or documented limitations

---

## 8. Asset Responsibilities

### Client-facing

| Asset | Status | Preview OK? | Launch-blocking? |
| ----- | ------ | ----------- | ---------------- |
| Logo | Available now / Pending / Needs help / N/A | | |
| Favicon / app icon | | | |
| Social sharing image | | | |
| Gallery / portfolio photos | | | |
| Other page images | | | |
| Brand colors | | | |
| Font preferences | | | |
| Brand guide | | | |

**Overall visual readiness:** Local Client Preview | Public Launch Candidate — [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md)

**Gallery:** If included, also [`gallery-asset-workflow.md`](gallery-asset-workflow.md).

---

## 9. Contact And Lead Handling

### Client-facing

**How visitors will reach you in v1:**

| Method | Included? | Notes |
| ------ | --------- | ----- |
| Phone link / click-to-call | | |
| Email link | | |
| Social media link | | |
| External booking or contact page | | |
| Contact form on the site | | |
| Form sends email automatically | | Often **separate phase** — see below |

**Explain honestly:**

- If the form is visible but **does not send email yet**, we will say so — it is for preview only unless a delivery service is added in a separate phase.
- If phone/email/social is the main path, that can be enough for launch when agreed.

### Developer appendix — contact outcome

| Outcome | Selected | Meaning |
| ------- | -------- | ------- |
| **1 — Stub honest** | | Form may show; server returns honest “not configured” — preview only |
| **2 — Alternate path** | | Phone/email/social/external is primary; form honest if shown |
| **3 — Provider required** | | Separate implementation sprint in client fork — blocks public launch until done |

Reference: [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

---

## 10. Backoffice / Admin / CMS / Ecommerce / Booking

**Separate from “how the site looks.”** Capture if the client asked for:

| Request | Classification |
| ------- | -------------- |
| Edit everything themselves (CMS) | |
| Admin / dashboard | |
| Online store / cart / checkout | |
| Card payments (Stripe, etc.) | |
| Booking system | |
| Customer accounts / portal | |
| Self-upload gallery | |
| Analytics dashboard | |

Use: **Included in v1** | **Future phase** | **Not included** | **Not requested** | **Needs separate discovery**

If **Included in v1**, state explicitly: requires **separate authorization and plan** — not part of standard public website scope.

---

## 11. Preview Scope

**Tell the client:**

> **Preview** means the structure and direction are ready for you to review on a private/local link. **Preview does not mean the site is launch-ready.**

| Topic | What to expect in preview |
| ----- | ------------------------- |
| Temporary placeholder text | |
| Missing photos | |
| Contact form behavior | |
| Pages ready for your feedback | |
| Known limitations | |

**Feedback we need from you during preview:** copy accuracy, visual direction, missing sections, contact path clarity.

---

## 12. Launch Scope

**Before public launch, we need:**

| Requirement | Status |
| ----------- | ------ |
| Final approved copy (or accepted limitations) | |
| Required brand assets in place | |
| Contact path approved and working as described | |
| Visual direction approved — site feels like **your** brand | |
| Privacy/terms reviewed if applicable | |
| All **launch blockers** resolved or **written Yellow acceptance** | |

> **Launch blockers** must be fixed or explicitly accepted before the site goes public.

Post-launch checks: [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## 13. Explicit V1 Non-Goals

**Not included in this first version** (unless explicitly added above with authorization):

- Online store, shopping cart, checkout, card payments
- Content management system (client edits everything in a dashboard)
- Admin / backoffice
- Booking / scheduling system
- Customer login / client portal
- Blog or news section (in standard Core)
- Contact form that automatically emails (unless Outcome 3 scoped and built)
- Advanced gallery (filters, lightbox, uploads)
- Drag-and-drop page builder
- Automated “switch layout” tools

These may be possible **later** as a separate phase — not “never.”

---

## 14. Future Phase / Later Requests

| Request | When | Notes |
| ------- | ---- | ----- |
| | Future phase | |
| | Needs separate discovery (no pricing in this doc) | |
| | After v1 launch | |
| | Depends on provider choice | |

---

## 15. Client Responsibilities

The client agrees to provide or approve:

- [ ] Accurate business information
- [ ] Page and service content (or approve developer drafts)
- [ ] Photos and brand assets (or agree to limitations)
- [ ] Example sites and style feedback
- [ ] Preferred contact method for visitors
- [ ] Final text approval before launch
- [ ] Legal/privacy/terms review if required
- [ ] **Scope approval** (this document)
- [ ] Launch approval when blockers are resolved
- [ ] Domain/DNS access when deployment is scheduled (if applicable)

---

## 16. Developer / Build Responsibilities

The build team will:

- [ ] Create the client site copy from AtlasFront (after scope approval)
- [ ] Apply the agreed homepage layout manually
- [ ] Customize pages and sections per this summary
- [ ] Replace reference/starter placeholder content
- [ ] Place approved assets
- [ ] Configure the agreed contact path honestly
- [ ] Run quality checks (`lint`, `typecheck`, `build`)
- [ ] Run local preview and document limitations
- [ ] Run launch readiness review before go-live
- [ ] Document blockers and next steps

**Not promised in v1:** automated site generator, visual drag-and-drop editor, or instant CMS.

---

## 17. Proposal complete — ready for approval

Complete sections **2–16**, **1b–1h**, and appendix §6 before opening approval. Minimum:

| Criterion | Done? |
| --------- | ----- |
| v1 site goal and primary CTA clear | |
| Included pages/modules listed (§3, §5, §6) | |
| Excluded / deferred / gated work listed (§10, §13, §14, §1f) | |
| Contact outcome decided (§9) | |
| Content and asset responsibilities clear (§7–§8) | |
| No-clone / style summarized (§4) | |
| Assumptions and dependencies listed (§1c) | |
| Missing inputs resolved or flagged (§1d) | |
| Yellow assumptions explicit if any (§1h) | |

**Then:** [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — not fork until approved.

---

## 17b. Stop before approval

Do **not** request scope approval until:

| Condition | Action |
| --------- | ------ |
| v1 goal unclear | Return to kickoff |
| Included/excluded scope unclear | Revise §1e–§1f, §3–§5 |
| Contact expectation unresolved | §9 + contact gate |
| Gated work in v1 without explicit authorization | Re-scope §10 |
| Clone/copy of another site unresolved | Revise §4 |
| Private record placement not confirmed | Preflight / private workspace |
| Missing inputs make scope unreliable | §1d — block or Yellow |
| Pricing/legal/SLA required before work | Business process outside this repo |
| Filled proposal in AtlasFront main | Use private workspace only |

---

## 17c. Handoff to approval / sign-off

Transfer to [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) sign-off record (`CLIENT-SCOPE-APPROVAL.md` in **client fork**):

| Handoff field | Proposal source |
| ------------- | --------------- |
| Proposal version / date | This document header |
| Included scope | §1e, §3, §5 |
| Not-included / deferred | §1f, §13, §14 |
| Assumptions | §1c |
| Dependencies | §1c |
| Contact outcome | §9 appendix |
| Gated-work decisions | §1g, §10 |
| Content / asset responsibilities | §7–§8 |
| No-clone / style summary | §4 |
| Missing inputs / Yellow | §1d, §1h |
| Launch blockers (if known) | §12 |

Statuses: **Approved to proceed**, **Approved with accepted limitations**, or route per [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) §2 — final review: [`real-client-approval-signoff-packet-final-review-report.md`](real-client-approval-signoff-packet-final-review-report.md).

---

## 18. Approval / Sign-Off Meaning

**After the client reviews this summary**, record the outcome per [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md). **After approval**, post-approval edits use [`client-change-request-workflow.md`](client-change-request-workflow.md) (status, limitations, change requests, sign-off record in the **client fork** — not AtlasFront main).

**When the client approves this summary, they agree to:**

- The site goal and primary visitor action
- Included pages and sections listed above
- Visual direction and no-copy/no-clone approach
- Who provides content and assets
- Contact behavior as described
- **V1 non-goals** and **future-phase** items as listed
- Known preview limitations

**Approval does not mean:**

- Every future feature request is included
- Admin, store, CMS, or booking is included unless stated in §10
- Email-delivering contact form is included unless Outcome 3 is scoped
- Public launch can happen before launch blockers are resolved
- Pricing, legal contract, or fixed delivery date (unless separately documented)

**Sign-off record:**

| Field | Value |
| ----- | ----- |
| Approved by (name) | |
| Role | |
| Date | |
| Version of this summary | |
| Changes requested after approval | |

If scope changes materially after approval, **update this summary** and re-approve before new implementation work.

---

## 19. Internal Implementation Summary (Developer Only)

**After client approval and fork dry-run** — not at proposal draft. Copy into [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md):

```markdown
## Scope approved — internal summary

### Client-facing scope
- Site goal:
- Primary visitor action:
- Included pages:
- Included sections/features:
- Visual direction:
- Contact method (client words):
- Content/assets needed:
- V1 non-goals:

### AtlasFront translation
- Primary recipe:
- Borrowed patterns:
- Included modules:
- Contact outcome: (1 | 2 | 3)
- Asset readiness:
- Gallery readiness:
- Style / no-clone requirements:
- Implementation lanes (first sprint):
- Launch blockers:
- Future-phase requests:
```

---

## 20. Stop Conditions (before client fork)

**Do not start the client fork** until proposal **approved** per §17c and:

| Condition | Action |
| --------- | ------ |
| Client has not approved this scope summary | Complete §17 or document deferral |
| Site goal unclear | Return to kickoff |
| Pages/features unclear | Revise §3–§5 |
| Contact behavior unresolved | Resolve §9 / contact gate |
| Visual direction unresolved | Return to style intake |
| High clone risk (only generic/starter look planned) | Revise style + assets plan |
| Required content/assets missing with no owner/date | List as blockers |
| Client expects store/CMS/booking in v1 but §10 says not included | Re-scope or separate authorization |
| Client insists on copying another site | Reiterate §4; adjust scope |
| Client treats preview as launch-ready | Clarify §11 vs §12 |

---

## Fillable Client Document (Copy For Delivery)

Save as `CLIENT-SCOPE-SUMMARY.md` in **private client workspace / fork** — send client sections 2–16 (omit developer §1b–1h appendix detail if simplifying; always omit §19).

---

## Workflow Placement

```txt
engagement preflight → kickoff + intake → style direction
  → client-proposal-scope-summary-template (this doc)
  → client-approval-signoff-workflow (CLIENT-SCOPE-APPROVAL in fork)
  → Client Fork Start Gate → fork → dry-run → implementation handoff → build
```

**Master map:** [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

*Client proposal / scope summary template version: Sprint 091. Evidence: [`real-client-proposal-scope-packet-final-review-report.md`](real-client-proposal-scope-packet-final-review-report.md).*
