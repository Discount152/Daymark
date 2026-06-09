# Client Fork Procedure

Safe manual process for creating a **client-site copy** from AtlasFront.

Related: [`real-client-fork-start-gate-final-review-report.md`](real-client-fork-start-gate-final-review-report.md), [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md), [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md), [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md), [`client-site-setup.md`](client-site-setup.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-intake-packet.md`](client-intake-packet.md), [`customization-map.md`](customization-map.md), [`homepage-template-strategy.md`](homepage-template-strategy.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md), [`recipe-validation-strategy.md`](recipe-validation-strategy.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`core-boundary.md`](core-boundary.md), [`framework-vs-starter.md`](framework-vs-starter.md), [`contact-provider-contract.md`](contact-provider-contract.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`assets-and-media.md`](assets-and-media.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

Sprint 046 — workflow index + kickoff; Sprint 093 — **canonical fork start gate** (this doc). Sprint 044 — recipe adoption dry run. Sprint 027 — manual fork procedure.

---

## Start here (real client projects)

1. Preflight → kickoff/intake → proposal → approval — see [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).
2. **[Client Fork Start Gate](#client-fork-start-gate-after-scope-approval)** (this doc) — **after** `CLIENT-SCOPE-APPROVAL.md` in private workspace.
3. **Creating a client copy** (below) → [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) → implementation handoff.

For field-level intake tables, also use [`client-intake-packet.md`](client-intake-packet.md).

---

## Purpose

This document describes how to create a **separate client copy** from AtlasFront and customize it safely.

It makes clear:

- **AtlasFront main** is the reusable framework/starter **source** — do not convert it into a client site.
- A **client fork / client copy** is where client-specific work happens (content, config, assets, client styling).
- This is the **manual workflow** — not a generator, CLI, or package install.
- Follow [`local-preview-checklist.md`](local-preview-checklist.md) after customization for local review readiness.

For post-customization setup steps (env, deploy), also see [`client-site-setup.md`](client-site-setup.md).

---

## Terms

| Term | Meaning |
| ---- | ------- |
| **AtlasFront main** | The reusable framework/starter repository — Core, modules, reference routes, and docs. |
| **Client fork / client copy** | A separate folder or Git repo created from AtlasFront and customized for **one** client or project. |
| **Client customization** | Changes to content, config, assets, and client-specific styling — expected in the client copy only. |
| **Framework change** | A reusable improvement that belongs in AtlasFront main because it helps **future** client projects — not one-off client hacks. |

---

## Client Fork Start Gate (after scope approval)

**Canonical gate** before creating or customizing a client fork. Confirms approved scope is ready for fork setup — **not** implementation, launch, deploy, or maintenance.

**Handoff from:** [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) §16c (`CLIENT-SCOPE-APPROVAL.md` recorded).

**Not:**

| Not fork start gate | Where |
| ------------------- | ----- |
| Scope approval | Approval workflow (before this gate) |
| Fork copy steps | [Creating A Client Copy](#creating-a-client-copy) below |
| Dry-run validation | [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) |
| Implementation | [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) after dry-run sign-off |

```txt
Same framework quality system.
Different client visual identity.
```

### Boundaries

| vs | Rule |
| -- | ---- |
| **Approval** | Approval confirms client accepted scope; this gate confirms **readiness to create/use** the fork |
| **Fork procedure** | Gate = whether; procedure = how to copy |
| **Dry-run** | After fork exists; validates setup — does not replace this gate |
| **Implementation handoff** | After dry-run sign-off only |

### Required pre-fork records (private workspace / client fork only)

| Record | Location | Required before fork? |
| ------ | -------- | --------------------- |
| Preflight decision | Private PM / notes | Yes — Proceed to intake |
| Kickoff summary + intake tables | Private area | Yes |
| Style direction answers | Private area | Yes if visual scope |
| Proposal/scope (`CLIENT-SCOPE-SUMMARY` or equivalent) | Private area | Yes |
| **`CLIENT-SCOPE-APPROVAL.md`** | Client fork or private PM | **Yes** |
| Accepted limitations / Yellow | In approval or sign-off | If status = with limitations |

**Do not** store filled records in AtlasFront main ([`gated-work-registry.md`](gated-work-registry.md) §2).

### Private workspace / fork placement

| Field | Value |
| ----- | ----- |
| Private workspace / PM location | |
| Planned client fork path (sibling folder) | e.g. `Frameworks/atlasfront-{client-slug}/` |
| Planned repo name (if remote) | |
| Branch for initial setup (if any) | e.g. `main` or `client-setup` |
| Who owns fork workspace | Developer / agency / client |
| Where filled records will live | Fork `docs/` or private PM |

**AtlasFront main** stays clean — no client copy inside `AtlasFront/`.

### Approved scope confirmation

Confirm against `CLIENT-SCOPE-APPROVAL.md` and proposal:

| Check | OK |
| ----- | -- |
| Approved v1 site goal + primary CTA | |
| Approved pages/routes | |
| Approved modules (services, gallery, faq, testimonials, team, contact) | |
| Approved recipe + rationale | |
| Content responsibilities | |
| Asset responsibilities | |
| Excluded / deferred / gated items acknowledged | |

Also complete field rows from [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md#client-fork-start-gate) (items 1–12).

### Contact outcome (before fork)

| Outcome | Fork may proceed if |
| ------- | ------------------- |
| **1 — Stub honest** | Approved; preview limitation documented |
| **2 — Alternate path** | Approved; primary path documented |
| **3 — Provider required** | Approved **and** separate provider scope acknowledged — not silent v1 |

**Stop** if Outcome 3 needed but not approved/scoped. Main repo: **501** stub — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md).

### Gated-work (before fork)

Per [`gated-work-registry.md`](gated-work-registry.md) — confirm each gated request is:

| Treatment | OK |
| --------- | -- |
| Excluded from v1 | |
| Future phase | |
| Separate discovery | |
| Separate authorized scope | |

**Stop** if CMS/admin/ecommerce/booking/automation treated as routine fork customization.

### No-clone / visual differentiation

| Check | OK |
| ----- | -- |
| Not logo/name swap only | |
| No copy-another-site requirement unresolved | |
| Style direction sufficient for differentiation | |
| Proposal/approval captured no-clone commitment | |

### Content / asset readiness

| Check | OK |
| ----- | -- |
| Starter copy replacement plan | |
| Copy ownership + approval path | |
| Logo / favicon / OG status (or Yellow) | |
| Gallery/team images + rights if in scope | |
| Launch-blocking vs Yellow gaps listed | |

### Missing inputs / Yellow

| Item | Blocks fork? | Yellow proceed? | Track later |
| ---- | ------------ | --------------- | ----------- |
| | | | |

### Fork start gate complete

When all sections above pass → proceed to [Pre-Fork Checklist](#pre-fork-checklist) (AtlasFront main health) → [Creating A Client Copy](#creating-a-client-copy).

### Stop before fork

| Condition | Action |
| --------- | ------ |
| No `CLIENT-SCOPE-APPROVAL.md` | Complete approval workflow |
| Approval status not approved | §2 approval statuses |
| Private fork path unknown | Plan workspace |
| Filled records would go to main | Private only |
| Contact unresolved | Contact gate |
| Gated work unresolved | Re-scope proposal |
| Clone/copy unresolved | Style intake |
| Pricing/legal/SLA outside docs | Business process |

### Handoff to dry-run (after fork created)

Pass to [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md):

| Field | Source |
| ----- | ------ |
| Fork path / repo | Placement table |
| AtlasFront source commit | Copy time |
| Approved scope ref | `CLIENT-SCOPE-APPROVAL` |
| Recipe, routes, modules, contact outcome | Kickoff + approval |
| Yellow / missing inputs | Above table |
| Expected checks | `git status`, install, lint, typecheck, build; optional `pnpm dev`; route smoke per [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) §3, §10 |
| Dry-run result model | §11 — Ready / Needs follow-up / Blocked / Not ready |

### Handoff to implementation (later)

```txt
fork start gate → fork procedure → dry-run sign-off → implementation handoff
```

---

## Pre-Fork Checklist

**Stop — do not create a client fork yet if:**

- [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) outcome is **Not Ready**, or
- [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) **stop conditions** are unresolved, or


Complete **in AtlasFront main** before creating a client copy:

| # | Check |
| - | ----- |
| 1 | Working tree is **clean** (`git status`) |
| 2 | On intended branch (usually `main`) |
| 3 | Latest `main` pulled (`git pull`) |
| 4 | `pnpm lint` passes |
| 5 | `pnpm typecheck` passes |
| 6 | `pnpm build` passes |
| 7 | [`first-real-client-readiness-gate.md`](first-real-client-readiness-gate.md) passed (**Ready** or **Ready With Known Limitations**) |
| 8 | [`client-proposal-scope-summary-template.md`](client-proposal-scope-summary-template.md) complete; [`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md) — **`CLIENT-SCOPE-APPROVAL.md`** in client fork (not main) |
| 8b | [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md) — **Client Fork Start Gate** + kickoff summary; stop conditions cleared |
| 9 | [`client-intake-packet.md`](client-intake-packet.md) reviewed |
| 10 | Contact delivery expectations clarified — record Outcome **1 / 2 / 3** via [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) (501 stub OK for preview; provider **not** required until Outcome 3 at launch) — [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md) |
| 11 | Legal copy responsibility clarified (client/legal replaces placeholders) |
| 12 | Asset / visual readiness clarified — [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) (logo, favicon, OG, gallery state, token plan) |
| 13 | Deployment target known or explicitly deferred |

---

## Recommended Folder Structure

Keep AtlasFront main and client copies as **siblings** — not nested inside AtlasFront:

```txt
Frameworks/
  AtlasFront/                  ← reusable source (never the client site)
  atlasfront-client-example/   ← one client copy (rename per client)
```

Use a descriptive client folder name (e.g. `atlasfront-acme-studio`). **Do not** customize inside `AtlasFront/` itself.

---

## Creating A Client Copy

### Option A — Fresh clone (recommended when Git history should start fresh)

```powershell
cd C:\Users\ekfkn\OneDrive\Desktop\Frameworks
git clone https://github.com/Discount152/AtlasFront atlasfront-client-example
cd atlasfront-client-example
```

**Prevent accidental push back to AtlasFront:**

```powershell
git remote remove origin
git remote -v
```

**Expected:** `git remote -v` prints nothing.

Optionally initialize a **new** remote for the client repo later:

```powershell
git remote add origin <client-repo-url>
```

### Option B — Copy existing local folder (no Git history preserved)

Use when you already have AtlasFront locally and want a clean copy without clone:

```powershell
cd C:\Users\ekfkn\OneDrive\Desktop\Frameworks
robocopy .\AtlasFront .\atlasfront-client-example /E /XD node_modules .next .git
```

Robocopy exit codes **0–7** mean success.

Then:

```powershell
cd atlasfront-client-example
git init
pnpm install
```

**Why exclude `node_modules`, `.next`, `.git`:**

- Avoid copying heavy/generated folders
- Avoid preserving AtlasFront Git history and remotes in the client copy
- Force fresh install and client-specific Git setup

---

## Baseline Client Copy Verification

Run **inside the client copy** before any customization:

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
```

| Result | Action |
| ------ | ------ |
| **All pass** | Proceed to customization |
| **Any fail** | **Stop** — diagnose baseline before editing content/config. Do not patch around a broken baseline with client-only hacks. |

Record the AtlasFront commit hash used as the copy source (`git rev-parse --short HEAD` in main before copy, or note clone timestamp).

**Next:** Run the full post-intake workflow in [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md) (customization order, route smoke, sign-off). Sprint 067 evidence: [`client-fork-dry-run-checklist-polish-report.md`](client-fork-dry-run-checklist-polish-report.md).

---

## Safe Customization Zones

**Preferred** — normal client work stays here:

| Zone | Purpose |
| ---- | ------- |
| `src/content/` | Client copy, page framing, service records, FAQ, legal placeholders |
| `src/config/` | Site identity, navigation, footer, SEO, theme notes, feature flags |
| `public/` | Logos, favicon, OG images, gallery files — see [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`assets-and-media.md`](assets-and-media.md) |
| `.env.local` | `NEXT_PUBLIC_SITE_URL` and future secrets — **never commit** real secrets |

See [`customization-map.md`](customization-map.md) for file-level mapping.

---

## Conditional Customization Zones

Touch only when the client truly needs it — document why:

| Zone | When OK | Caution |
| ---- | ------- | ------- |
| `src/styles/` | Client brand tokens in `globals.css` | Keep changes client-specific unless promoting reusable token patterns |
| `src/app/` | Rare route wiring for client-only needs; **homepage composition** when client needs different section order than reference | Usually indicates missing content/config coverage or a layout recipe need — see [`homepage-template-strategy.md`](homepage-template-strategy.md) |
| `src/components/` | Almost never in client fork | Likely **framework change** — see decision path below |
| `src/features/` | Almost never in client fork | Likely **module work** — see decision path below |

---

## Do-Not-Touch During Normal Client Customization

Not forbidden forever — but **requires a reason** and documentation:

| Area | Why leave alone |
| ---- | --------------- |
| `package.json` / `pnpm-lock.yaml` | Dependency changes affect all projects; no client-only deps without approval |
| `src/lib/` | Shared metadata/helpers — framework surface |
| Core UI/layout primitives (`src/components/ui/`, `src/components/layout/`) | Reusable across all clients |
| Feature module internals (`src/features/*/components/`, getters unless content-driven) | Module contracts |
| Route structure (`src/app/` tree) | Adding/removing routes affects sitemap, nav, framework patterns |
| Provider/API internals (`src/app/api/contact/`) | Contact delivery is a **separate sprint** — see [`contact-provider-contract.md`](contact-provider-contract.md) |

If you must touch these, classify the change (client-specific vs framework) before merging.

---

## Client Customization Order

Recommended sequence:

1. **Site config** — `src/config/site.config.ts`
2. **Navigation / footer** — `navigation.config.ts`, `footer.config.ts`
3. **SEO / metadata defaults** — `seo.config.ts`, `.env.local` → `NEXT_PUBLIC_SITE_URL`
4. **Homepage content** — `src/content/pages/home.content.ts`
5. **Homepage composition** — if the client needs a client-facing homepage instead of the framework reference, use [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) for **selection and manual adoption** among **`serviceBusiness`** (service-led), **`studioPortfolio`** (visual/portfolio-led), **`localBusiness`** (location/contact-forward), **`productBrand`** (product/category/brand-story — not ecommerce), **`landingPage`** (single-offer conversion — not marketing automation), or **`personalBrand`** (individual/personality-led — not blog/newsletter/booking) in the client copy's `src/app/page.tsx` ([`client-homepage-recipes.md`](client-homepage-recipes.md)); customize the matching content file. Preview recipes in AtlasFront main at `/recipes/service-business`, `/recipes/studio-portfolio`, `/recipes/local-business`, `/recipes/product-brand`, `/recipes/landing-page`, or `/recipes/personal-brand` before adopting. After adoption, validate recipe content per [`recipe-validation-strategy.md`](recipe-validation-strategy.md) — TypeScript, preview inspection, and local QA. Document whether further changes are one-off or a reusable recipe candidate.
6. **Core pages** — about, services page framing, contact copy
7. **Service records** — `src/content/services/services.content.ts` (slugs drive `/services/[slug]`)
8. **Gallery / portfolio** — `src/content/gallery/gallery.content.ts` + `public/images/gallery/` — see [`gallery-asset-workflow.md`](gallery-asset-workflow.md) (optional `image` until assets ready)
9. **FAQ** — `src/content/faqs/faqs.content.ts`
10. **Contact decision** — [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md); if real delivery needed, [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) before implementation
11. **Contact copy** — honest about 501 stub or configured delivery in `contact.content.ts`
12. **Team / testimonials** — real or clearly labeled placeholders
13. **Legal placeholders** — privacy/terms (not counsel-approved until launch)
14. **Assets** — collect, confirm ownership, place under `public/` — follow [`asset-starter-pack.md`](asset-starter-pack.md) and [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md); deferrals documented
15. **Brand tokens / aesthetic** — `src/styles/globals.css`; follow [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md), [`token-change-safety-gate.md`](token-change-safety-gate.md); document preset direction
16. **Visual QA** — [`visual-qa-checklist.md`](visual-qa-checklist.md) after token/visual changes
17. **Local preview** — [`local-preview-checklist.md`](local-preview-checklist.md)
18. **QA** — [`qa-checklist.md`](qa-checklist.md) before handoff or deploy

---

## Contact Form Rule

| Rule | Detail |
| ---- | ------ |
| **Default behavior** | Contact form POSTs to `/api/contact`; delivery is **not implemented** |
| **Expected response** | Valid submissions return **501** with `CONTACT_DELIVERY_NOT_CONFIGURED` |
| **Client copy** | Document limitation in contact page copy — do not imply email is sent |
| **Real delivery** | Requires a **separate provider implementation sprint** — see [`contact-provider-contract.md`](contact-provider-contract.md) |
| **Do not** | Hide provider SDK wiring inside “client customization” without framework review |

Test with [`local-preview-checklist.md`](local-preview-checklist.md) contact API smoke.

---

## What To Do If A Client Fork Needs Framework Changes

```txt
Is the change reusable for future AtlasFront client projects?
├── YES → Document as AtlasFront backlog candidate; implement in AtlasFront main via governed sprint
├── NO  → Keep in client copy only; document in client repo notes
└── UNSURE → Do not bury it — report and classify before shipping
```

| Signal | Likely classification |
| ------ | --------------------- |
| New prop on shared section component | Framework change |
| Copy edit in `src/content/` | Client customization |
| New route in `src/app/` | Framework or scope change — justify |
| Provider SDK in client copy only | **Client fork** — contact delivery implementation sprint per [`contact-provider-contract.md`](contact-provider-contract.md); do not add to AtlasFront main unless governed port |
| Theme tokens in `globals.css` | Client customization (client copy) |

Use [`module-governance.md`](module-governance.md) and [`sprint-decision-checklist.md`](sprint-decision-checklist.md) before porting client hacks back to AtlasFront main.

---

## Final Client Fork Checklist

Before calling the copy ready for **local review**:

- [ ] Client copy created **outside** AtlasFront main
- [ ] `git remote -v` checked — AtlasFront origin **removed** or replaced with client remote
- [ ] Baseline `pnpm install` / lint / typecheck / build pass **before** customization
- [ ] Post-customization lint / typecheck / build pass
- [ ] Client config updated (`src/config/`)
- [ ] Client content updated (`src/content/`)
- [ ] Assets added or explicitly deferred — [`asset-starter-pack.md`](asset-starter-pack.md) intake checklist complete
- [ ] Contact 501 limitation documented on contact page
- [ ] Token changes followed [`token-change-safety-gate.md`](token-change-safety-gate.md)
- [ ] [`visual-qa-checklist.md`](visual-qa-checklist.md) completed when tokens/branding changed
- [ ] [`local-preview-checklist.md`](local-preview-checklist.md) completed
- [ ] Route smoke completed
- [ ] `git status --short` reviewed — changes classified by zone
- [ ] **No accidental edits** committed to AtlasFront main

For **public launch**, continue to [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## After Launch — Fork Upkeep And Upstream Updates

Post-launch maintenance uses [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md) (MNT, §32, §33, §34).

**Upstream updates** from AtlasFront main into an existing client fork are **planned** work only — see [`client-fork-upkeep-upstream-update-strategy.md`](client-fork-upkeep-upstream-update-strategy.md). Do not auto-merge main into client forks; protect client customization; report conflicts; verify with lint/typecheck/build + route smoke.

---

*Client fork procedure version: Sprint 085 — post-launch upstream pointer.*
