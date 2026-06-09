# First Real Client Readiness Gate

Determines whether AtlasFront is **ready to start a first real client fork** using the current **manual** workflow — before any client copy is created.

Related: [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md), [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md), [`real-client-operating-readiness-dry-run-plan.md`](real-client-operating-readiness-dry-run-plan.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`road-repave-audit-plan.md`](road-repave-audit-plan.md), [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md).

Sprint 047 — **evidence-based gate**; does not create a client fork or replace the kickoff packet.


---

## Purpose

This document answers: **“Can we accept a real client project and fork AtlasFront today?”**

Make clear:

- This **does not** create the client fork — it gates the decision to start one.
- This **does not** replace [`authorized-real-client-start-readiness-packet.md`](authorized-real-client-start-readiness-packet.md), preflight, or kickoff — after **Ready**, run **start readiness** → **engagement preflight** → kickoff.
- Client work happens in a **separate client copy** — AtlasFront main stays the product.
- Assessment is based on **documented workflow + dry-run evidence**, not a hypothetical client site in main.

**Operating path (Sprint 087):** Full intake→maintenance checklist without fake clients — [`real-client-operating-readiness-dry-run-plan.md`](real-client-operating-readiness-dry-run-plan.md). Distinct from this **product** gate.

---

## Current Readiness Summary

Inspected at Sprint 047 (`4b68d91` baseline). The following **exist and cross-link**:

| Area | Evidence |
| ---- | -------- |
| **Homepage recipes** | Six recipes — [`client-homepage-recipes.md`](client-homepage-recipes.md) |
| **Recipe preview index** | `/recipes` — Sprint 043 |
| **Recipe adoption guide** | Manual selection + `page.tsx` wiring — [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) |
| **Recipe contract audit** | Per-recipe shapes — [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) |
| **Recipe validation strategy** | Manual TypeScript/preview/QA — [`recipe-validation-strategy.md`](recipe-validation-strategy.md) |
| **Manual adoption dry run** | serviceBusiness adoption passed — [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md) |
| **Asset starter guidance** | [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |
| **Visual QA / token safety** | [`visual-qa-checklist.md`](visual-qa-checklist.md), [`token-change-safety-gate.md`](token-change-safety-gate.md), [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) |
| **Contact selection + launch gate** | [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md), [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md), [`contact-provider-contract.md`](contact-provider-contract.md) (501 stub) |
| **Real client kickoff** | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) |
| **Workflow index** | Stages 0–8 — [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) |
| **Fork procedure** | [`client-fork-procedure.md`](client-fork-procedure.md) |
| **Local preview** | [`local-preview-checklist.md`](local-preview-checklist.md) |
| **Launch readiness** | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |
| **Deployment** | [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md) |
| **Build health** | `pnpm lint`, `pnpm typecheck`, `pnpm build` pass on main (27 routes incl. `/recipes`, `/api/contact`) |


---

## Readiness Checklist

Mark each before green-lighting a **first real** client fork.

### Product / Scope

- [ ] AtlasFront **main** working tree clean (or explicit baseline commit recorded)
- [ ] AtlasFront **main** `pnpm lint` / `typecheck` / `build` pass
- [ ] Team agrees **AtlasFront main** is the product — not converted into the client site
- [ ] Client work will happen in a **client fork/copy** (sibling folder or separate repo)
- [ ] **No fake client content** will be added to AtlasFront main

### Client Intake

- [ ] [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) available
- [ ] [`client-intake-packet.md`](client-intake-packet.md) available for field-level tables
- [ ] Business identity questions defined in kickoff packet
- [ ] Site goal questions defined
- [ ] **Stop conditions** documented in kickoff packet

### Homepage Recipe

- [ ] `/recipes` preview index exists
- [ ] Six recipe preview routes exist
- [ ] [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) exists
- [ ] [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) exists
- [ ] [`recipe-validation-strategy.md`](recipe-validation-strategy.md) exists
- [ ] Manual adoption dry run **passed** — [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md)

### Content / Config

- [ ] [`customization-map.md`](customization-map.md) exists
- [ ] Content ownership in `src/content/` documented
- [ ] Config ownership in `src/config/` documented

### Assets / Visual

- [ ] [`asset-starter-pack.md`](asset-starter-pack.md) exists
- [ ] [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) exists
- [ ] [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) exists
- [ ] [`visual-qa-checklist.md`](visual-qa-checklist.md) exists
- [ ] [`token-change-safety-gate.md`](token-change-safety-gate.md) exists

### Contact

- [ ] [`contact-provider-contract.md`](contact-provider-contract.md) exists
- [ ] [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) exists
- [ ] [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) exists
- [ ] **501** stub behavior documented; UI does not fake success

### Preview / QA / Launch

- [ ] [`local-preview-checklist.md`](local-preview-checklist.md) exists
- [ ] [`qa-checklist.md`](qa-checklist.md) exists
- [ ] [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) exists
- [ ] [`deployment-runbook.md`](deployment-runbook.md) exists

### Evidence Capture

- [ ] [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) defines evidence capture
- [ ] Client fork will report friction + backlog candidates (template below)

---

## Gate Outcomes

| Outcome | Meaning | Next step |
| ------- | ------- | --------- |
| **Ready** | All checklist items satisfied; real client identified | **Continue** → [`real-client-engagement-preflight-packet.md`](real-client-engagement-preflight-packet.md) → kickoff |
| **Ready With Known Limitations** | Manual workflow complete; deferred systems documented | **Continue** → engagement preflight → kickoff if client accepts limitations (contact stub, manual recipes, etc.) |
| **Not Ready** | Blocker present | **Stop** — fix blockers below; **do not fork** |

---

## Known Limitations That Do Not Block First Fork

These are **expected** in AtlasFront main today. Document in kickoff summary and launch gate — do not treat as gate failures:

| Limitation | Notes |
| ---------- | ----- |
| Contact delivery not implemented | 501 stub; launch gate outcomes 1–2 OK if honest |
| Config-selected recipe switching | Manual `page.tsx` adoption only |
| Runtime recipe/content validation helpers | TypeScript + manual QA |
| Visual preset switching / static preset files | Manual token adoption |
| Generator / CLI | Manual fork procedure |
| Package extraction / monorepo | Single repo |
| CMS / admin / auth / ecommerce / booking | Out of scope |
| Media upload / CMS pipeline | Client supplies `public/` assets |
| Post-launch maintenance checklist | Future doc |

---

## Blockers That Would Stop First Fork

| Blocker | Why |
| ------- | --- |
| Missing kickoff packet or workflow index | No ordered intake path |
| Missing fork procedure or adoption guide | Unsafe copy/customize |
| **Broken build** on AtlasFront main baseline | Unstable fork source |
| Unclear **contact** limitation for public launch | Misleading form |
| Unclear **asset** requirements | Launch surprise |
| No **decision maker** / site goal / contact outcome | Kickoff stop conditions |
| Unclear **domain/DNS/provider credential** ownership | Deploy/contact stall |
| Attempting client work **inside AtlasFront main** | Product boundary violation |

---

## Recommended Outcome (Sprint 047 inspection)

**Ready With Known Limitations**

**Evidence:**

- Full Phase 2 client-delivery doc chain exists (Sprints 027–046).
- Recipe manual adoption validated in scratch copy (Sprint 044).
- Contact and launch paths documented without provider implementation (Sprint 045).
- Kickoff + workflow index provide a single entry path (Sprint 046).
- Main repo builds; `/` remains framework reference; `/recipes` + six previews available.

**Proceed when:** A **real** client commits (name, decision maker, scope) and kickoff stop conditions are cleared — not before.

**Road Repave (execution):** **Gated** — see [`road-repave-decision-gate.md`](road-repave-decision-gate.md). Do **not** run repave or create `phase-2-road-repave-audit.md` automatically after a fork. Plan: [`road-repave-audit-plan.md`](road-repave-audit-plan.md).

---

## Required Evidence From First Real Client Fork

The first real client fork must produce a short report (client repo notes or `docs/` in client copy):

| Field | Purpose |
| ----- | ------- |
| **Client / business name** | Real project identity |
| **Selected recipe** | Which of six + why |
| **Files changed** (categories) | Boundary audit |
| **Content gaps** | What client still owes |
| **Asset gaps** | Deferred items |
| **Visual direction** | Token/preset notes |
| **Contact decision** | Stub / alternate / provider + status |
| **Local preview result** | Pass or documented blockers |
| **Visual QA result** | If tokens/visuals changed |
| **Launch blockers** | From launch checklist |
| **Workflow friction** | What was confusing in docs |
| **Framework backlog candidates** | Proposals for AtlasFront main — via [`sprint-decision-checklist.md`](sprint-decision-checklist.md) |

Feed friction into [`framework-backlog.md`](framework-backlog.md). Repave trigger review: [`road-repave-decision-gate.md`](road-repave-decision-gate.md) — **not** automatic execution.

---

*First real client readiness gate version: Sprint 059. Workflow polish: [`manual-workflow-polish-report.md`](manual-workflow-polish-report.md).*
