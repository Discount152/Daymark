# Client Fork Dry-Run Checklist

Validates a **real client fork after copy** — after scope approval and [fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval), before [implementation handoff](client-implementation-handoff-template.md).

Related: [`real-client-fork-dry-run-checklist-final-review-report.md`](real-client-fork-dry-run-checklist-final-review-report.md), [`real-client-fork-start-gate-final-review-report.md`](real-client-fork-start-gate-final-review-report.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`gated-work-registry.md`](gated-work-registry.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

Sprint 067 — checklist; Sprint 094 — final review. **Template only** — Sprint 094 does **not** run a real fork dry-run or create fake records.

**Historical validation evidence (fictional scenarios):** [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md), [`dry-runs/recipe-adoption-dry-run.md`](dry-runs/recipe-adoption-dry-run.md). Do **not** copy fake business names into a real fork.

---

## Purpose

After **scope approval** and **[fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval)** pass, this checklist validates the fork **after** copy — before deep implementation.

| Phase | Doc |
| ----- | --- |
| Approval | [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — `CLIENT-SCOPE-APPROVAL` |
| Fork start gate | [`client-fork-procedure.md`](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) |
| Copy/create fork | [`client-fork-procedure.md`](client-fork-procedure.md) — Creating A Client Copy |
| **This checklist** | Post-copy → customization → preview → dry-run sign-off |
| After sign-off | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) |
| Public launch | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) |

**Not:** fork start gate (before copy); fork procedure (how to copy); implementation (after dry-run sign-off); launch/deploy; pricing/legal/SLA.

### Boundaries

| vs | Rule |
| -- | ---- |
| **Fork procedure** | Procedure creates copy; this checklist **verifies** it |
| **Implementation handoff** | Not build instructions — only after dry-run **Ready for implementation handoff** |
| **AtlasFront main** | Commands and edits run in **client fork** only during a real dry-run |

```txt
Same framework quality system.
Different client visual identity.
```

Filled dry-run sign-off → **client fork** `docs/` or private PM — **not** AtlasFront main.

---

## 0. Handoff from fork start gate + required inputs

Confirm passed [`client-fork-procedure.md` fork start gate](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) and fork copy exists:

| Required input | Recorded |
| -------------- | -------- |
| Client fork / private repo path | |
| Branch (if any) | |
| `CLIENT-SCOPE-APPROVAL.md` + proposal/scope reference | |
| Fork start gate: pass | |
| Private record folder in fork | e.g. `docs/CLIENT-*` |
| Approved recipe + pages/modules | |
| Contact outcome 1 / 2 / 3 | |
| Gated-work routing | |
| No-clone / style summary | |
| Content/asset readiness notes | |
| Missing inputs / Yellow | |
| AtlasFront source commit at copy time | |

---

## 1. Intake Completion Check

**Stop — return to intake** if any row is unknown without documented owner/deferral (should already pass fork start gate):

| # | Confirmed in kickoff summary |
| - | ---------------------------- |
| 1 | Client / public brand name |
| 2 | Decision maker |
| 3 | Primary site goal + primary CTA |
| 4 | Selected recipe (`serviceBusiness`, `studioPortfolio`, `localBusiness`, `productBrand`, `landingPage`, `personalBrand`) + rationale |
| 5 | Required routes + excluded routes |
| 6 | Feature modules in v1 (services, gallery, faq, testimonials, team, contact) |
| 7 | Contact outcome **1**, **2**, or **3** |
| 8 | Visual readiness state ([`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md)) |
| 9 | Gallery readiness (no / partial / launch-ready) if `/gallery` in scope |
| 10 | Content ownership (client vs developer; placeholders listed) |
| 11 | Preview goal vs launch target / date |
| 12 | Explicit v1 non-goals recorded |

Also: [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) allows AtlasFront workflow.

---

## 2. Repo / workspace setup (in client fork)

Follow [`client-fork-procedure.md`](client-fork-procedure.md) — manual only. **You are in the client fork**, not AtlasFront main.

| Check | OK |
| ----- | -- |
| Working directory is **client fork** path (not `Frameworks/AtlasFront/`) | |
| Client copy is **sibling** to AtlasFront | |
| AtlasFront **main** still clean — `git status` in main shows no client work | |
| `git remote -v` — client remote (not accidental AtlasFront product remote) | |
| Branch / working tree state documented | |
| `CLIENT-SCOPE-APPROVAL` + scope summary findable in fork `docs/` | |
| No filled client records committed to AtlasFront main | |

---

## 3. Command / build checks (client fork only)

Run **inside the client copy** — from `package.json` scripts:

```bash
git status
pnpm install
pnpm lint
pnpm typecheck
pnpm build
```

Optional local preview (manual):

```bash
pnpm dev
```

| Check | OK |
| ----- | -- |
| `git status` — expected changes only in fork | |
| `pnpm install` / `lint` / `typecheck` / `build` pass | |
| Route count noted (~**27** on uncustomized copy; varies after route changes) | |
| No client work committed to AtlasFront main | |

**Stop** if baseline fails — classify as **Blocked** or **Needs follow-up** (§13); do not open implementation handoff until resolved or accepted.

---

## 4. Customization Order (recommended)

Order-of-operations only — **not** automation.

| Step | Work |
| ---- | ---- |
| 1 | `src/config/site.config.ts` — name, URL, business block, social |
| 2 | `src/config/` nav, footer, SEO — site identity |
| 3 | Homepage — manual recipe adoption ([`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md)) |
| 4 | Core pages — about, services framing, legal placeholders |
| 5 | Feature content — services records, gallery, faq, testimonials, team, contact |
| 6 | Assets — `public/` per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) |
| 7 | Contact copy + confirm Outcome 1/2/3 behavior matches [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) |
| 8 | Nav/footer alignment with selected routes |
| 9 | [`local-preview-checklist.md`](local-preview-checklist.md) |
| 10 | [`visual-qa-checklist.md`](visual-qa-checklist.md) + [`token-change-safety-gate.md`](token-change-safety-gate.md) if tokens changed |
| 11 | [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) before public launch |

---

## 5. Recipe Adoption Check

| Check | OK |
| ----- | -- |
| Recipe named in kickoff summary | |
| Previewed in AtlasFront main at `/recipes/<slug>` if helpful | |
| `src/app/page.tsx` wired to correct recipe component | |
| Matching `*-home.content.ts` replaced — not starter/demo copy | |
| Optional sections omitted per content contract ([`recipe-content-contract-audit.md`](recipe-content-contract-audit.md)) | |
| [`recipe-validation-strategy.md`](recipe-validation-strategy.md) spot-check if unsure | |
| Config-selected recipe switcher **not** assumed (manual only) | |

Recipe preview slugs: `service-business`, `studio-portfolio`, `local-business`, `product-brand`, `landing-page`, `personal-brand`.

---

## 6. Content Replacement Check

| Area | Replaced or explicitly temporary? | OK |
| ---- | ----------------------------------- | -- |
| Homepage / recipe content | | |
| About | | |
| Services list + detail bodies | | |
| Gallery items + page intro | | |
| FAQ | | |
| Testimonials (permission if published) | | |
| Team | | |
| Contact page + form note | | |
| Metadata / SEO defaults | | |
| Privacy / terms | | |

**Stop** if AtlasFront reference copy (“module roadmap”, framework principles) still visible on client draft.

---

## 7. Asset / Visual Readiness Check

Per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) and kickoff asset table:

| Asset | Status | Preview OK? | Launch-blocking? |
| ----- | ------ | ----------- | ---------------- |
| Logo / text brand | | | |
| Favicon | | | |
| OG / social | | | |
| Gallery images | | | If gallery is primary proof |
| Other imagery | | | Recipe-dependent |
| Brand tokens | | | If contrast fails QA |
| Typography | | | |

Record overall state: **Local Client Preview** vs **Public Launch Candidate**.

---

## 8. Contact outcome check

Matches approved scope — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

| Outcome | Verified in fork |
| ------- | ---------------- |
| **1 — Stub honest** | 501 visible; not silent “form works” at launch |
| **2 — Alternate path** | Primary path documented |
| **3 — Provider required** | **Not** implementation-ready until provider sprint scoped in fork |

Valid POST → **501** `CONTACT_DELIVERY_NOT_CONFIGURED` is correct for Outcomes 1 and 2 when honest.

**Stop** if Outcome 3 required but not approved — return to proposal/approval.

---

## 8b. Gated-work check

Per [`gated-work-registry.md`](gated-work-registry.md) — same decisions as approval:

| Signal | Still excluded / deferred / separate scope? | OK |
| ------ | --------------------------------------------- | -- |
| CMS / admin / ecommerce / booking / portal | | |
| Provider contact (if not Outcome 3 scope) | | |
| Automation / builder / CLI / extraction | | |

**Stop** if gated work appears as normal v1 implementation tasks.

---

## 8c. No-clone / visual differentiation check

| Check | OK |
| ----- | -- |
| Fork does not read as logo/name swap only | |
| Style direction documented in fork notes | |
| No unresolved “copy competitor site” requirement | |
| Visual differentiation plan exists for implementation handoff | |

---

## 8d. Starter / reference content leakage check

| Check | OK |
| ----- | -- |
| Starter business name not presented as final client brand | |
| Framework “module roadmap” / demo copy flagged temporary if still visible | |
| Gallery placeholders not mistaken as final client photography | |

Preview placeholders may remain; document in sign-off. Launch rules: launch checklists later.

---

## 9. Local Preview Check

Complete [`local-preview-checklist.md`](local-preview-checklist.md) in the client copy.

| Check | OK |
| ----- | -- |
| `pnpm dev` — site loads | |
| Preview limitations documented in fork notes | |
| Missing assets visible — not hidden as final | |
| Contact behavior matches chosen outcome | |

---

## 10. Route Smoke Check (manual)

Lightweight click-through — **no** automated smoke tooling.

| Route | In v1 scope? | Loads? | Notes |
| ----- | ------------ | ------ | ----- |
| `/` | | | Client recipe homepage |
| `/about` | | | |
| `/services` | | | |
| `/services/<one-slug>` | | | Real client slug |
| `/gallery` | | | |
| `/faq` | | | |
| `/testimonials` | | | |
| `/team` | | | |
| `/contact` | | | Form + studio block |
| `/privacy` | | | |
| `/terms` | | | |
| `/recipes/*` | Usually **no** on client site | | Remove or exclude from nav if not needed |
| Invalid path (e.g. `/not-a-page`) | | | Expect 404 |

Optional API smoke (contact):

```powershell
# Expect 501 for valid body when Outcome 1/2
Invoke-WebRequest -Uri "http://localhost:3000/api/contact" -Method POST -Body '{"name":"Test","email":"t@example.com","message":"Hi"}' -ContentType "application/json" -UseBasicParsing
```

---

## 11. Dry-run result model

Record one status in sign-off (§12):

| Status | Meaning | Next step |
| ------ | ------- | --------- |
| **Ready for implementation handoff** | Baseline + scope checks pass; blockers known | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) |
| **Needs follow-up before implementation** | Minor gaps with owner + date | Fix in fork; re-run affected checks |
| **Blocked** | lint/build/route/contact/gated failure | Fix before handoff |
| **Not ready — return to fork start gate** | Placement/records/gate issue | [`client-fork-procedure.md`](client-fork-procedure.md#client-fork-start-gate-after-scope-approval) |
| **Not ready — return to approval/scope** | Scope drift or missing approval | Proposal + approval workflow |

---

## 12. Client Fork Dry-Run Sign-Off Template

Copy into **client fork** `docs/` only — not AtlasFront main:

```markdown
## Client Fork Dry-Run Sign-Off

- **Date:**
- **Client / business:**
- **Fork path / repo:**
- **AtlasFront source commit:**
- **Performed by:**
- **Dry-run result:** (Ready for implementation handoff | Needs follow-up | Blocked | Not ready — …)

### Scope
- **Selected recipe:**
- **Routes in v1:**
- **Feature modules:**
- **Contact outcome:** (1 | 2 | 3)
- **Visual readiness:**
- **Gallery readiness:** (no | partial | launch-ready | N/A)

### Verification
- [ ] Intake + start gate complete
- [ ] Post-copy: git status, install, lint, typecheck, build pass
- [ ] Gated-work / no-clone / starter-leakage checks (§8b–8d)
- [ ] Customization order steps 1–8 addressed (or deferred with owner)
- [ ] Route smoke completed
- [ ] Local preview checklist completed

### Readiness
- **Content:** (draft OK | launch-ready | gaps: …)
- **Assets:** (gaps: …)
- **Preview limitations:**
- **Launch blockers:**
- **Explicit non-goals (v1):**
- **Recommended next work:** (content | assets | contact provider | deploy prep — not automatic sprint)

### AtlasFront main
- [ ] Confirmed no client changes in AtlasFront main
```

---

## 13. Stop conditions (before implementation handoff)

| Condition | Action |
| --------- | ------ |
| Working in AtlasFront main by mistake | Switch to client fork |
| Fork path / private workspace unclear | Fork start gate |
| No `CLIENT-SCOPE-APPROVAL` or scope summary | Approval workflow |
| lint / typecheck / build fails unclassified | **Blocked** |
| Route smoke fails on in-scope routes | Fix or **Needs follow-up** |
| Contact outcome unresolved | Contact gate |
| Outcome 3 without provider plan | Re-scope |
| Gated work in v1 without authorization | Proposal revision |
| No-clone / style unresolved | Style intake |
| Private records only in main | Move to fork |
| Retired test-client artifacts in `src/` | Remove |
| Implementation started before dry-run sign-off | Pause; complete dry-run |

---

## 14. Handoff to implementation handoff

When dry-run result is **Ready for implementation handoff** (or **Needs follow-up** with documented owners):

Transfer to [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md):

| Handoff field | Source |
| ------------- | ------ |
| Dry-run result + date | §12 sign-off |
| Fork path / branch | §0, §12 |
| Approved scope refs | `CLIENT-SCOPE-APPROVAL`, proposal |
| Command check results | §3 |
| Route smoke results | §10 |
| Contact outcome | §8 |
| Gated-work decisions | §8b |
| No-clone / style summary | §8c |
| Content / asset readiness | §6–§7 |
| Yellow / missing inputs | §0, §12 |
| Known blockers / follow-ups | §12 Readiness |

Then:

1. Complete implementation handoff template in **fork only**
2. Plan **one** client-specific implementation sprint lane at a time in the **fork only**
3. Do **not** auto-start contact provider, ecommerce, or Road Repave
4. Feed reusable friction to [`framework-backlog.md`](framework-backlog.md) via [`sprint-decision-checklist.md`](sprint-decision-checklist.md)
5. Before public launch: [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) → [`first-deploy-checklist.md`](first-deploy-checklist.md)
6. After launch: post-launch handoff → ongoing upkeep; upstream ports per [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md) + post-launch §34

---

*Client fork dry-run checklist version: Sprint 094. Evidence: [`real-client-fork-dry-run-checklist-final-review-report.md`](real-client-fork-dry-run-checklist-final-review-report.md).*
