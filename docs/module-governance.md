# Module governance

How AtlasFront **modules and framework work** should grow—without drifting into demo-site polish, one-off client features, or premature platform complexity.

Related: [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`framework-backlog.md`](framework-backlog.md), [`feature-module-contract.md`](feature-module-contract.md), [`module-maturity-checklist.md`](module-maturity-checklist.md).

---

## 1. Purpose

This document defines **governance rules** for AtlasFront growth:

- When to improve **Core**
- When to improve a **feature module**
- When to touch the **starter/reference site**
- When to add **provider contracts**
- When to add **implementation features**
- When to **defer** work
- What must be **documented** before a module advances in maturity

Sprint 017 establishes these rules. Future sprints must pass [`sprint-decision-checklist.md`](sprint-decision-checklist.md) before implementation.

---

## 2. Core principle

> **AtlasFront grows through reusable framework improvements, not one-off starter-site polish.**

The starter/reference site validates Core and modules. It is not the product.

---

## 3. Work classification

### Core work

**What it means:** Changes to the reusable foundation shared by all AtlasFront-based projects.

**Examples:**

- UI primitives (`Button`, `Card`, form controls)
- Layout primitives (`Container`, `Section`, header/footer shell)
- Section contracts (`PageHeroSection`, generic homepage sections)
- Theme tokens and semantic CSS variables
- Metadata helpers, sitemap/robots conventions
- Shared utilities (`cn`, `buildPageMetadata`)
- Architecture and API documentation

**Rule:** Core work should benefit **many future AtlasFront projects**, not one demo page layout tweak.

See [`core-boundary.md`](core-boundary.md), [`core-api.md`](core-api.md).

---

### Feature module work

**What it means:** Changes to reusable **business capabilities** under `src/features/<name>/`.

**Examples:**

- services, gallery, faq, testimonials, team, contact

**Rule:** Improve types, helpers, and feature components when reuse, adapter readiness, or client-fork success requires it—not when only the starter page would look nicer.

See [`feature-module-contract.md`](feature-module-contract.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md).

---

### Starter/reference work

**What it means:** The in-repo reference site that proves Core + modules compose into a credible marketing site.

**Examples:**

- Route composition in `src/app/`
- Demo content in `src/content/`
- Reference pages and legal placeholders
- Manual fork baseline behavior

**Rule:** Allowed only when it **validates or improves AtlasFront reuse**. See [Starter-site work gate](#5-starter-site-work-gate).

See [`starter-freeze-policy.md`](starter-freeze-policy.md), [`framework-vs-starter.md`](framework-vs-starter.md).

---

### Client-specific work

**What it means:** Customization that belongs in a **client fork**, not in AtlasFront Core.

**Examples:**

- Client copy, services, gallery images, branding
- Client legal content
- Client-specific integrations (CRM, booking, payments)

**Rule:** Client-specific work must **not** be added to AtlasFront Core or presented as framework capability.

See [`customization-map.md`](customization-map.md), [`client-site-setup.md`](client-site-setup.md).

---

### Future platform work

**What it means:** Larger systems documented for later phases—not active sprint scope without explicit product decision.

**Examples:**

- CMS, admin/backoffice, auth
- Ecommerce, booking, dashboard
- Package extraction, monorepo, generator/CLI
- Maintenance automation, AI workflows

**Rule:** Document contracts and backlog items first. Do not implement until repeatability pain or a real client need justifies it.

See [`project-direction.md`](project-direction.md), [`package-extraction-notes.md`](package-extraction-notes.md).

---

### Deferred work

**What it means:** Valid ideas that do **not** belong in the current sprint or phase.

**Examples:**

- Demo visual polish with no framework benefit
- Lightbox/filters before gallery Level 2 is stable
- Real contact delivery before provider decision
- Generator before manual forks prove pain

**Rule:** Record in [`framework-backlog.md`](framework-backlog.md) (Now / Next / Later / Parking Lot). Do not implement without passing the sprint checklist.

---

## 4. Decision rule

> **If a task improves AtlasFront as a reusable system, it may belong in the roadmap.**
>
> **If a task only makes the starter website nicer, defer it unless it exposes a framework problem.**

Framework problems include: broken routes/build, boundary violations, missing contracts, adapter gaps blocking client forks, or documented Core API defects.

---

## 5. Starter-site work gate

Before doing starter/reference site work, answer **all** of:

| Question | If yes → may proceed |
| -------- | -------------------- |
| Does this improve **Core API stability**? | Document in Core docs |
| Does this improve **feature module maturity**? | Use [`module-maturity-checklist.md`](module-maturity-checklist.md) |
| Does this improve **client reuse** (fork/setup/deploy)? | Update client docs |
| Does this **validate a documented framework pattern**? | Tie to roadmap/backlog item |
| Does this **fix a broken route/build**? | Minimal fix only |

**If all answers are no → defer.** Add to backlog if worth remembering.

---

## 6. Feature module advancement rule

Before advancing a module (e.g. Level 1 → Level 2, or adding adapter seam):

| Requirement | Action |
| ----------- | ------ |
| Current maturity level identified | See [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) |
| Target maturity level identified | Do not skip levels without reuse justification |
| Reuse benefit explained | Who/what consumes the new API or component? |
| Starter/demo impact limited | No fake client content; no demo-only polish |
| Docs updated | Contract, audit, customization map as needed |
| No unnecessary dependencies | Prefer Next.js and existing stack |

Use [`module-maturity-checklist.md`](module-maturity-checklist.md) as sign-off.

---

## 7. Provider/integration rule

For contact providers, analytics, booking, CMS, payments, and similar integrations:

1. **Document the contract first** — env shape, error codes, adapter boundary (design doc or backlog item).
2. **Choose provider only when a real project needs it** — not “might use Resend someday.”
3. **Avoid provider lock-in until justified** — prefer adapter seam behind Core/feature API.
4. **Do not add secrets or provider env vars** before implementation is approved.
5. **Do not claim production capability before it exists** — contact remains **501** until delivery ships.

Implementation candidates live in [`framework-backlog.md`](framework-backlog.md); selection via [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

---

## 8. Implementation readiness rule

Before implementing a new capability, document:

| Item | Required |
| ---- | -------- |
| Problem statement | What reusable gap exists? |
| Module or Core area affected | e.g. `contact`, `gallery`, Core layout |
| Current maturity level | From audit |
| Target maturity level | Realistic end state |
| Non-goals | Explicit out-of-scope list |
| Acceptance criteria | Verifiable done state |
| Docs impacted | List files to update |
| Rollback/failure considerations | When user-facing or API behavior changes |

Future implementation sprints should include these in the handoff packet. Use [`implementation-rules.md`](implementation-rules.md) during execution.

---

## 9. Stop conditions

**Stop or rewrite a sprint** if it begins to look like:

- Demo-site polish (visual/copy without framework benefit)
- Fake client content expansion in Core repo
- Provider-specific implementation **without** provider decision doc
- Large refactor without clear reuse benefit
- Platform automation before a repeatable manual process exists
- Feature work not tied to module maturity or Core stability
- Many modules touched without a single clear reason

When stopped, reclassify work using [Work classification](#3-work-classification) and [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

---

## Known limitations (accurate)

Governance does not change current product reality:

- Contact: **501** stub — no email delivery
- Legal: **placeholder** — not counsel-approved
- Assets: no default client **favicon/OG**
- Packages: **none** — no extraction, no generator/CLI
- CMS / admin / auth / ecommerce: **not implemented**

---

*Governance version: Sprint 017.*
