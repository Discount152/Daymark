# Client Launch Readiness Checklist

Determines whether a **customized AtlasFront client site** is ready for **public launch**—distinct from framework or starter readiness.

Related: [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md), [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md), [`client-intake-packet.md`](client-intake-packet.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`client-site-setup.md`](client-site-setup.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`qa-checklist.md`](qa-checklist.md), [`deployment-runbook.md`](deployment-runbook.md), [`assets-and-media.md`](assets-and-media.md), [`contact-provider-contract.md`](contact-provider-contract.md), [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md).

Sprint 026 — launch gate documentation only.

---

## Purpose

A client fork can **build successfully** (`pnpm build` passes) but still **not** be launch-ready.

This checklist covers **client-specific** launch gates:

- Final or approved copy
- Legal responsibility
- Brand assets
- Contact delivery expectations
- SEO / metadata on production domain
- QA and deployment verification

**Framework readiness** (AtlasFront repeatability) is covered by [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md) and [`starter-readiness-checklist.md`](starter-readiness-checklist.md).

Complete [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) (+ [`client-intake-packet.md`](client-intake-packet.md)) **before** the fork; use **this checklist** before pointing production DNS at the site.

**Local preview ≠ public launch.** A client copy may pass [`local-preview-checklist.md`](local-preview-checklist.md) (draft reviewable in browser) while still failing this launch gate (legal, assets, contact delivery, production URL). Preview feedback and QA findings must be triaged per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) and [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md). Record launch blockers in fork `CLIENT-LAUNCH-BLOCKERS.md`; Yellow acceptances must be written here and in the blocker log — do not launch on **Red** while unresolved P0/P1 items exist. **Visual assets:** use [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) — Public Launch Candidate State vs Local Client Preview State.

**Contact provider is not always required.** Complete [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) first — Outcomes **1** (stub honest) and **2** (alternate path) can allow launch; Outcome **3** blocks until provider implementation in the **client fork**.

---

## Launch Gate Outcomes

| Outcome | Meaning | When |
| ------- | ------- | ---- |
| **Green** | Ready to launch publicly | All P0/P1 blockers resolved; Yellow acceptances documented in `CLIENT-LAUNCH-BLOCKERS.md` |
| **Yellow** | Launch only with **written acceptance** of documented limitations | Triage §9; **after launch** → post-launch **§32**. Deferred future work → handoff §10 snapshot → **§33** |
| **Red** | **Do not launch** | Unresolved P0/P1 launch blocker in fork log |

Record outcome and date in the sign-off section below.

---

## Pre-Launch Checklist

Status values: **Ready** | **Not ready** | **Accepted limitation** | **N/A**

### Content

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| All launch-scope pages have final or client-approved copy | | Content / Client | |
| Service listing and detail pages reviewed | | Client | |
| Contact page copy reviewed (including 501 stub honesty if applicable) | | Client / Developer | |
| Testimonials approved for publication (permission to quote) | | Client | |
| Team info approved | | Client | |
| No unwanted starter/demo AtlasFront copy remains visible | | Developer | |

### Branding / Assets

Follow [`asset-starter-pack.md`](asset-starter-pack.md) (collection and placement) and [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) (favicon and social preview). Path conventions: [`assets-and-media.md`](assets-and-media.md).

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| Logo installed | | Developer | `public/logos/` — see [`asset-starter-pack.md`](asset-starter-pack.md) |
| Favicon installed | | Developer | [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |
| OG default image installed or metadata wired | | Developer | [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |
| Gallery asset readiness documented (no / partial / launch-ready) | | Client / Developer | [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| Gallery images installed **or** omission intentionally accepted (Yellow) | | Client / Developer | Launch-blocking when gallery is primary proof |
| Alt text reviewed for meaningful images | | Client / Developer | |
| Image rights / licensing confirmed | | Client | |

### Contact

Complete [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) first (stub / alternate path / real provider). Evidence: [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md). If provider required, use [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) before implementation.

**Contact delivery outcome (pick one)** — separate from Green/Yellow/Red launch color above:

| Outcome | Launch with built-in form? | Provider implementation sprint? |
| ------- | -------------------------- | ------------------------------- |
| **1 — Stub / honest limitation** | Yes, only if copy/UI honest about 501 | **No** |
| **2 — Alternate contact path** | Optional; mailto/tel/social/external is primary | **No** |
| **3 — Provider required** | **No** until implemented in client fork | **Yes** — blocks public launch |

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| Contact delivery launch gate outcome documented | | Client / Developer | [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| If form required at launch: provider selected + implemented and tested end-to-end | | Developer | Separate sprint — [`contact-provider-contract.md`](contact-provider-contract.md) |
| If form not required: limitation accepted in writing | | Client | 501 stub OK when honest; alternate contact path OK |
| Recipient inbox confirmed (when delivery exists) | | Client | |
| Spam / rate-limit needs decided | | Client / Developer | Post-provider |
| User-facing success/error messaging verified | | Developer | No fake success on 501 |

### Legal

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| Privacy policy approved (not starter placeholder) | | Client / Legal | |
| Terms approved (not starter placeholder) | | Client / Legal | |
| Cookie / analytics decision made and reflected in policy if needed | | Client / Legal | |
| Client acknowledged legal responsibility | | Client | Not AtlasFront counsel |

### SEO / Metadata

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| Site title and description reviewed | | Client | `site.config`, page metadata |
| Production `NEXT_PUBLIC_SITE_URL` configured | | Developer | |
| `/sitemap.xml` checked on production origin | | Developer | |
| `/robots.txt` checked | | Developer | |
| OG / social preview spot-checked | | Developer | |

### QA

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| `pnpm lint` passes | | Developer | |
| `pnpm typecheck` passes | | Developer | |
| `pnpm build` passes | | Developer | |
| Route smoke on production or staging URL | | Developer | [`qa-checklist.md`](qa-checklist.md) |
| Visual QA completed after token/branding changes | | Developer | [`visual-qa-checklist.md`](visual-qa-checklist.md) — supporting review, not launch approval alone |
| Mobile / responsive pass | | Developer | |
| Accessibility basics checked | | Developer | |
| Forms checked (honest 501 or real delivery) | | Developer | |
| 404 / not-found behavior checked | | Developer | |

### Deployment

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| Deployment target confirmed | | Developer | |
| Environment variables configured on host | | Developer | |
| Domain / DNS configured | | Client / Developer | |
| Preview build checked | | Developer | |
| Production build checked | | Developer | |
| Rollback plan known | | Developer | [`deployment-runbook.md`](deployment-runbook.md) |

### Framework Boundary

| Requirement | Status | Owner | Notes |
| ----------- | ------ | ----- | ----- |
| Client changes stayed in content/config/assets where possible | | Developer | |
| Framework changes separated and documented | | Developer | |
| No hidden Core refactors in client repo | | Developer | |
| No undocumented provider lock-in | | Developer | |
| No starter-only polish merged as framework work | | Developer | |

---

## Hard Launch Blockers

Do **not** launch publicly while any of these remain:

| Blocker | Why |
| ------- | --- |
| Broken build (`pnpm build` fails) | Site may not deploy reliably |
| Broken main routes (500/404 on core pages) | User-facing failure |
| Missing **final** legal copy (starter placeholders only) | Compliance / client risk |
| Contact form implies success when delivery is **501** not configured | Misleading UX |
| Wrong production domain / canonical URL | SEO and trust damage |
| Missing critical client identity (wrong business name, contact info) | Brand harm |
| Unapproved client copy (demo quotes, wrong services) | Client relationship risk |
| Provider secrets exposed in repo or client bundle | Security |
| Starter/demo AtlasFront content accidentally visible | Unprofessional launch |

---

## Accepted Limitations

These may be **Yellow** launch only if **documented and client-approved**:

| Limitation | Typical acceptance |
| ---------- | ------------------ |
| No working contact form yet | Mailto/phone prominent; provider sprint scheduled |
| Gallery images omitted | Placeholder UI acceptable short-term |
| Placeholder team photos | Text-only team cards |
| Temporary legal copy | **Private preview only**—not public marketing launch |
| Analytics deferred | No tracking until consent stack decided |
| Non-critical pages held for later | Nav/footer hides deferred routes |

---

## Final Launch Sign-Off

Complete filled records in the **client fork** per [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md):

- `docs/CLIENT-LAUNCH-SIGNOFF.md` — client/build approve **going public**
- `docs/CLIENT-GO-LIVE-DECISION.md` — confirm **deploy/publish now**

**Do not** store launch approval in `CLIENT-SCOPE-APPROVAL.md` (scope approval is pre-implementation only).

| Check | Done |
| ----- | ---- |
| Launch gate outcome recorded (Green / Yellow / Red) | |
| Yellow acceptances written in launch sign-off + blocker log | |
| Go-live decision allows deploy (if deploying) | |

**External legal review:** If a legal reviewer is listed, that is **client-provided counsel** reviewing privacy/terms — not AtlasFront legal sign-off, contract language, or legal advice.

---

## Post-Launch Checks

**Operational checks live here.** Copy or summarize results into `CLIENT-POST-LAUNCH-HANDOFF.md` per [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md). The handoff doc owns the delivered-scope snapshot and maintenance intake path.

Within 24–48 hours of launch:

- [ ] Homepage loads on production domain
- [ ] Key routes load (`/about`, `/services`, `/contact`, etc.)
- [ ] Contact path works **as documented** (real delivery or honest 501/limitation)
- [ ] `/sitemap.xml` accessible
- [ ] `/robots.txt` accessible
- [ ] Metadata / social preview checked on production URL
- [ ] No obvious console errors on primary flows
- [ ] Analytics receiving data (if enabled)
- [ ] Rollback path confirmed if issues found

Capture issues in client repo notes; port reusable framework fixes back to AtlasFront separately.

---

*Client launch readiness checklist version: Sprint 076 (operational rows; decision records in launch sign-off workflow).*
