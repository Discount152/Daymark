# Local Preview Checklist

Determines whether a customized **AtlasFront client copy** is ready to be opened locally and reviewed as a **draft**.

Related: [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) (classify and route client feedback after preview), [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) (record preview/route results per sprint), [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`client-site-setup.md`](client-site-setup.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`qa-checklist.md`](qa-checklist.md), [`customization-map.md`](customization-map.md), [`homepage-template-strategy.md`](homepage-template-strategy.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md), [`contact-provider-contract.md`](contact-provider-contract.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`assets-and-media.md`](assets-and-media.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

Sprint 027 — local review gate (not public launch). **Prerequisite:** Intake complete; fork created; [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) steps 1–8 (or equivalent) before calling preview done.

---

## Purpose

This checklist answers: **Can we click through this client copy locally and review it as a coherent draft?**

It makes clear:

- **Local preview readiness ≠ public launch readiness**
- A local draft may still have placeholder legal copy, missing real assets, and **no contact delivery**
- **Public launch** uses [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md)

Run this **in the client copy**, after customization and before stakeholder review or deploy prep.

**Stop** if you are in AtlasFront main (use a client copy) or `pnpm build` fails.

**Continue** to stakeholder review when build passes and route smoke below is acceptable for a **draft** (not launch — see launch checklist).

---

## Before Starting Dev Server

| Check | Status |
| ----- | ------ |
| Working in **client copy**, not AtlasFront main | |
| `git remote -v` checked (no accidental AtlasFront origin) | |
| `git status` reviewed | |
| `.env.local` exists if needed (copy from `.env.example`) | |
| `NEXT_PUBLIC_SITE_URL` set (e.g. `http://localhost:3000` for local) | |
| `pnpm lint` passes | |
| `pnpm typecheck` passes | |
| `pnpm build` passes | |

---

## Port Check

Before `pnpm dev`, inspect ports (Windows example):

```powershell
netstat -ano | findstr :3000
netstat -ano | findstr :3001
```

| Rule | Detail |
| ---- | ------ |
| **Do not blindly kill PIDs** | Identify the process first (`Get-CimInstance Win32_Process -Filter "ProcessId=<PID>"`) |
| **Reuse** | If the running server belongs to **this client copy**, reuse it |
| **Alternate port** | If busy, start on another port (see below) |

---

## Starting Local Preview

Default:

```bash
pnpm dev
```

Alternative port (Next.js):

```bash
pnpm dev -- -p 3001
```

Note the URL (e.g. `http://localhost:3000` or `http://localhost:3001`) for the preview report.

---

## Core Route Smoke Checklist

Open each route; expect **HTTP 200** (or valid XML/text for sitemap/robots):

| Route | OK | Notes |
| ----- | -- | ----- |
| `/` | | |
| `/recipes` | | **Optional** — recipe preview index; browse all six homepage recipes — see [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| `/recipes/service-business` | | **Optional** — AtlasFront reference recipe preview only; not required for client forks — see [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| `/recipes/studio-portfolio` | | **Optional** — AtlasFront reference recipe preview only; not required for client forks — see [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| `/recipes/local-business` | | **Optional** — AtlasFront reference recipe preview only; not required for client forks — see [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| `/recipes/product-brand` | | **Optional** — AtlasFront reference recipe preview only; not required for client forks — see [`client-homepage-recipes.md`](client-homepage-recipes.md); **not ecommerce** |
| `/recipes/landing-page` | | **Optional** — AtlasFront reference recipe preview only; not required for client forks — see [`client-homepage-recipes.md`](client-homepage-recipes.md); **not marketing automation** |
| `/recipes/personal-brand` | | **Optional** — AtlasFront reference recipe preview only; not required for client forks — see [`client-homepage-recipes.md`](client-homepage-recipes.md); **not blog/newsletter/booking** |
| `/about` | | |
| `/services` | | |
| `/services/[known-service-slug]` | | Use slugs from client `services.content.ts` |
| `/gallery` | | |
| `/faq` | | |
| `/contact` | | |
| `/testimonials` | | |
| `/team` | | |
| `/privacy` | | |
| `/terms` | | |
| `/sitemap.xml` | | |
| `/robots.txt` | | |

Also test invalid service slug if easy (e.g. `/services/not-real`) — expect not-found UI.

Click primary nav and footer links; confirm destinations match client scope.

---

## Contact API Smoke

**Expected default behavior** (no provider implemented):

```http
POST /api/contact
Content-Type: application/json

{"name":"Test User","email":"test@example.com","message":"Preview smoke test"}
```

| Expected | Value |
| -------- | ----- |
| HTTP status | **501** |
| Code | `CONTACT_DELIVERY_NOT_CONFIGURED` |

PowerShell example:

```powershell
$body = '{"name":"Test","email":"test@example.com","message":"Smoke test"}'
Invoke-WebRequest -Uri "http://localhost:3000/api/contact" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
```

(Adjust host/port to match your dev server.)

If a **future provider sprint** has been implemented, update expectations and document in the client repo — do not assume delivery in the default AtlasFront stub.

**Local preview can pass with the 501 stub** when the contact page and `ContactForm` are honest and launch uses [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) outcomes **1** or **2**. A passing local preview does **not** by itself authorize Outcome **1** on a misleading public launch. Public launch with working form delivery requires Outcome **3** and a separate implementation sprint in the **client fork**. See [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md).

---

## Content Review Checklist

| Item | OK |
| ---- | -- |
| Site name correct (header, metadata, footer) | |
| Location / service area correct where applicable | |
| Homepage recipe selection — reference homepage vs client recipe | | See [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) and [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| Homepage recipe content matches contract | | See [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) and [`recipe-validation-strategy.md`](recipe-validation-strategy.md) |
| Homepage recipe omitted sections — intentional? | | Optional slots are content-driven; confirm missing bands are deliberate, not accidental |
| Homepage is client-specific — no obvious starter/demo copy | |
| Homepage layout — does it still look too much like the **reference** homepage (module roadmap, framework principles rhythm)? | If yes for draft: acceptable or backlog layout recipe? — see [`homepage-template-strategy.md`](homepage-template-strategy.md) |
| About page client-specific | |
| Services listing client-specific | |
| Service detail pages render for all active slugs | |
| Gallery present or intentionally placeholder (labeled) | | Items may omit `image` — honest card placeholders OK for preview; see [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| FAQ client-relevant | |
| Contact page **honest** about delivery status (501 / not configured) | |
| Team/testimonials real or **clearly** placeholder | |
| Privacy/terms clearly placeholder if not final legal copy | |

---

## Visual Review Checklist

| Item | OK |
| ---- | -- |
| Homepage first impression acceptable for draft review | |
| Homepage section rhythm — not unintentionally identical to AtlasFront reference (Planned modules / framework roadmap bands) unless intentional | |
| Visual aesthetic — does the client need a different look than default tokens? | If yes: follow [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) + [`token-change-safety-gate.md`](token-change-safety-gate.md) |
| Text contrast readable (body, muted, on cards) | Full pass: [`visual-qa-checklist.md`](visual-qa-checklist.md) |
| Button and link contrast usable | |
| Card surfaces distinct from page background | |
| Brand fit — site does not unintentionally look like upstream AtlasFront starter | See [`visual-qa-checklist.md`](visual-qa-checklist.md) first-impression section |
| Nav readable | |
| Button contrast usable | |
| Card/body text readable | |
| Mobile layout spot-check (narrow viewport) | |
| Spacing not obviously broken | |
| Footer content correct | |
| Missing images show acceptable placeholders (not broken layout) | See [`asset-starter-pack.md`](asset-starter-pack.md) |

---

## Asset Review Checklist (local draft)

| Item | OK | Notes |
| ---- | -- | ----- |
| Logo — real, text-only, or documented deferral | | [`asset-starter-pack.md`](asset-starter-pack.md) |
| Favicon — installed or documented deferral | | [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |
| OG / social image — deferred OK for local preview if documented | | |
| Gallery / portfolio placeholders intentional | | |
| Alt text added where images exist | | |
| Default Next.js demo SVGs not mistaken for client assets | | |

---

## Boundary Review Checklist

Run in client copy:

```bash
git status --short
```

Classify changed files:

| Classification | Paths |
| -------------- | ----- |
| **Expected** | `src/content/`, `src/config/`, `public/`, `.env.local` (gitignored) |
| **Sometimes acceptable** | `src/styles/` (client theme tokens) |
| **Needs explanation** | `src/app/`, `src/components/`, `src/features/`, `src/lib/`, `package.json`, `pnpm-lock.yaml` |

Document any file outside expected zones in the preview report. See [`client-fork-procedure.md`](client-fork-procedure.md) framework-change decision path.

---

## Draft Outcome

| Outcome | Meaning |
| ------- | ------- |
| **Ready for local review** | Builds pass; core routes render; client copy is coherent; limitations documented |
| **Ready with limitations** | Reviewable locally, but known gaps documented (assets, legal, 501 contact, placeholders) |
| **Not ready** | Build fails, major routes fail, or client content incomplete for agreed scope |

---

## Local Preview Report Template

Save in the **client copy** (not AtlasFront main) when useful:

```markdown
# Local Preview Report

## Site / Client

## Preview URL

## Commands Run

- pnpm lint:
- pnpm typecheck:
- pnpm build:
- pnpm dev:

## Routes Checked

## Contact API Result

## Known Limitations

## Files Changed Outside Expected Zones

## Outcome

Ready for local review / Ready with limitations / Not ready
```

---

## After Preview — Collect Feedback

When the client or stakeholder finishes reviewing the draft:

1. Log each item in the client fork per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md) (`docs/CLIENT-PREVIEW-FEEDBACK.md`).
2. Classify (copy, asset, QA defect, launch blocker, scope change, future phase, etc.).
3. Route: current sprint fix, change request, QA pass, launch checklist, defer, or reject.
4. Summarize in the next [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) §12b.
5. Run [`qa-checklist.md`](qa-checklist.md); triage defects per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) §12c.

**Preview feedback ≠ change request** until scope impact is confirmed — see workflow §6.

---

## Link To Launch Checklist

Local preview confirms a **draft** is reviewable in the browser.

For **public launch**, use [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

*Local preview checklist version: Sprint 074.*
