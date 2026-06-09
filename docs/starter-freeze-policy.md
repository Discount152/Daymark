# Starter freeze policy

How the **starter/reference website** in this repo should be treated going forward.

Related: [`framework-roadmap.md`](framework-roadmap.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`homepage-template-strategy.md`](homepage-template-strategy.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`framework-vs-starter.md`](framework-vs-starter.md), [`core-boundary.md`](core-boundary.md), [`framework-backlog.md`](framework-backlog.md), [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md).

---

## 1. Purpose

The starter site **proved** AtlasFront works: routes, content, tokens, sections, metadata, sitemap, robots, contact boundary, deployment path, and manual fork repeatability (Sprints 001–013).

Going forward, the starter must **not** become the main product. Endless demo polish drains effort from **AtlasFront Core** and **feature module** work.

This policy prevents future sprints from drifting into “make the demo prettier” without improving the framework.

---

## 2. Starter site role

### The starter site **is**

| Role | Description |
| ---- | ----------- |
| **Reference implementation** | Shows how Core + modules compose |
| **Test vehicle** | Validates build, routes, lint, smoke checks |
| **Manual fork baseline** | Source for clone/copy client projects |
| **Demo of common modules** | Services, gallery, FAQ, contact, legal, etc. |

### The starter site **is not**

| Anti-role | Description |
| --------- | ----------- |
| A **final client site** | Real clients fork and replace content/config |
| A **polished marketing site** | Visual perfection is out of scope for Core sprints |
| **The product itself** | The product is AtlasFront Core + module contracts |
| A place to **endlessly add features** | New pages/modules need framework justification |

---

## 3. Allowed starter-site work

Starter changes are allowed **only** when they support AtlasFront:

- Reveals a **framework boundary** issue (e.g. hardcoded copy in routes—fixed Sprint 011)
- Validates a **reusable component API** (generic props—Sprint 013)
- Validates **content/config replacement** path for forks
- Validates a **module pattern** (getter + type + optional component)
- Fixes **stale demo leakage** into Core or routes
- Fixes **broken route or build** behavior
- Improves **starter repeatability** (docs, checklists, dry runs)
- Documents **homepage/layout strategy** without redesigning the reference homepage for visual polish (Sprint 028)

Allowed work should land as **content/config changes** or **Core/module improvements**—not one-off demo-only hacks in shared components.

---

## 4. Deferred starter-site work

**Defer** unless escalation rule applies:

- Visual polish for its own sake (spacing tweaks, “make it pop”)
- New demo pages without a module/framework reason
- More fake client copy or “better” marketing prose
- Animations, motion libraries, theme toggles
- Fancy gallery (lightbox, filters) without module contract first
- Extra homepage/marketing sections
- Starter-specific UX polish that does not improve Core APIs
- Redesigning the demo brand for aesthetics

If the change would only appear in **this repo’s demo** and would not help the **next client fork**, defer it.

---

## 5. Escalation rule

Before starter-site work, ask:

> **Does this improve AtlasFront Core, module reuse, or repeatability?**

| Answer | Action |
| ------ | ------ |
| **Yes** | Proceed—prefer content/config or Core; document in sprint notes |
| **No** | **Defer** — add to [`framework-backlog.md`](framework-backlog.md) Parking Lot if worth remembering |
| **Unsure** | Treat as framework investigation sprint (docs/audit), not implementation |

---

## 6. Known allowed exceptions

Starter/reference work may still be justified when:

| Exception | Example |
| --------- | ------- |
| **First real client fork** exposes route/content gap | Fix content field or doc—not demo polish |
| **Route is broken** | 404, build failure, wrong metadata |
| **Reusable component needs real-page validation** | Generic section prop change (Sprint 013 pattern) |
| **Deployment/QA reveals framework problem** | Env URL, sitemap, contact 501 honesty |
| **Legal/compliance placeholder** must be updated for fork template | Content module only; not counsel replacement in Core |

These exceptions fix **framework or repeatability** issues—they are not licenses for open-ended demo redesign.

---

## Relationship to other docs

| Doc | Role |
| --- | --- |
| [`framework-roadmap.md`](framework-roadmap.md) | What to build next at framework level |
| [`framework-backlog.md`](framework-backlog.md) | Prioritized backlog |
| [`module-governance.md`](module-governance.md) | Work classification and advancement rules |
| [`sprint-decision-checklist.md`](sprint-decision-checklist.md) | Pre-sprint gate |
| [`core-boundary.md`](core-boundary.md) | Where client vs Core edits go |
| [`starter-readiness-checklist.md`](starter-readiness-checklist.md) | Pre-fork sign-off |
| [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md) | Phase 2 gate before client fork |
| [`phase-2-product-priorities.md`](phase-2-product-priorities.md) | Phase 2 lanes — avoids starter polish drift |
| [`phase-1-exit-review.md`](phase-1-exit-review.md) | Phase 1 completion assessment |

---

*Starter freeze policy version: Sprint 028.*
