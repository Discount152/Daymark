# AtlasFront framework roadmap

Roadmap for **AtlasFront as a reusable framework/library**—not for starter website polish.

**Navigation:** [`start-here.md`](start-here.md) · [`documentation-map.md`](documentation-map.md)

Related: [`project-direction.md`](project-direction.md), [`phase-1-exit-review.md`](phase-1-exit-review.md), [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`framework-backlog.md`](framework-backlog.md), [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), [`implementation-rules.md`](implementation-rules.md), [`core-api.md`](core-api.md), [`core-boundary.md`](core-boundary.md), [`feature-module-contract.md`](feature-module-contract.md), [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md), [`module-maturity-checklist.md`](module-maturity-checklist.md).

---

## 1. Purpose

This document tracks **framework/library development**: Core API stability, feature modules, repeatability, and future extraction readiness.

It does **not** track demo-site visual polish, fake marketing copy, or reference-site UX enhancements unless they expose a framework defect.

Use [`starter-freeze-policy.md`](starter-freeze-policy.md) before any starter-site work. Use [`framework-backlog.md`](framework-backlog.md) for prioritized items.

---

## 2. Current product identity

**AtlasFront is a reusable frontend framework/library and delivery foundation for building modern business websites.**

It provides:

- Reusable UI, layout, and section primitives
- Feature-shaped modules (services, gallery, FAQ, contact, …)
- Content/config architecture for client forks
- Metadata, sitemap, robots, and contact delivery **contract**
- Documentation and verification for manual repeatability

**The starter/reference website** in this repo is:

- A **reference implementation** and **test vehicle**
- Proof that Core + modules compose into a credible marketing site
- **Not** the main product, a final client site, or a place for endless demo polish

---

## 3. Current phase

AtlasFront is between:

| Phase | Status |
| ----- | ------ |
| **Phase 1 — Build the foundation** | **Mostly complete and documented** (Sprints 001–022; exit review Sprint 023) |
| **Phase 2 — Make it repeatable** | **Active focus** — gate Green; priority lanes locked in [`phase-2-product-priorities.md`](phase-2-product-priorities.md) (Sprint 026) |
| Phase 3 — Maintenance systems | Documented, not implemented |
| Phase 4 — AI-assisted automation | Documented, not implemented |

Phase 1 foundation is mostly complete and documented. **Phase 2** continues with workflow hardening, honest launch boundaries, and repeatability documentation—**without** generator, monorepo, package extraction, or contact delivery by default. See [`phase-2-product-priorities.md`](phase-2-product-priorities.md), [`phase-1-exit-review.md`](phase-1-exit-review.md), and [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md).

---

## 4. Completed foundation milestones

| Area | Status | Key sprints / docs |
| ---- | ------ | ------------------ |
| Next.js / React / TypeScript / Tailwind foundation | Done | 001 |
| Semantic token system + layout primitives | Done | 005 |
| UI + form primitives | Done | 002, 006 |
| Section patterns (generic props Sprint 013) | Done | 005, 013 |
| Content architecture (`src/content/`) | Done | 001–003, 007 |
| Metadata helpers + per-route SEO | Done | 002, 004 |
| Sitemap + robots | Done | 004 |
| Contact delivery **contract** (501 stub) | Done | 004 |
| Starter/reference marketing + legal routes | Done | 002–003 |
| Client setup + customization docs | Done | 007 |
| Deployment + asset readiness | Done | 009 |
| First fork dry run (hypothetical + real local copy) | Done | 008, 010 |
| Core boundary + content-driven route copy | Done | 011 |
| Core API + feature module contract + extraction notes | Done | 012 |
| Section prop decoupling + stability tiers | Done | 013 |
| Framework roadmap + starter freeze + backlog | Done | 014 |
| Feature module maturity audit + checklist | Done | 015 |
| Gallery module image pattern + components | Done | 016 |
| Module governance + sprint/implementation rules | Done | 017 |
| Header/footer config boundary + prop injection | Done | 018 |
| Core API stability review + public usage matrix | Done | 019 |
| Contact provider contract (no delivery) | Done | 020 |
| Contact content type decoupling | Done | 021 |
| Feature content boundary audit | Done | 022 |
| Phase 1 exit review + repeatability gate | Done | 023 |
| Phase 2 product priorities | Done | 026 — [`phase-2-product-priorities.md`](phase-2-product-priorities.md) |

The starter site has **done its job for this phase**: routing, tokens, sections, forms, metadata, deploy docs, and fork validation are proven.

---

## 5. Current framework priorities

Prioritize work that improves AtlasFront as a **reusable system**:

1. **Core API stability** — documented contracts, stable generic props ([`core-api.md`](core-api.md))
2. **Feature module maturity** — types, getters, adapter readiness ([`feature-module-contract.md`](feature-module-contract.md), audit: [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md))
3. **Starter/reference boundary enforcement** — freeze policy, no demo drift ([`starter-freeze-policy.md`](starter-freeze-policy.md))
4. **Content/config ownership clarity** — client forks edit content/config, not Core ([`core-boundary.md`](core-boundary.md))
5. **Repeatability without generator** — setup, deploy, QA checklists; dry runs
6. **Package extraction readiness without extraction** — stability tiers, no premature monorepo ([`package-extraction-notes.md`](package-extraction-notes.md))
7. **Future module planning** — CMS, delivery, gallery image pattern as **documented** tracks
8. **Maintenance / versioning planning** — changelog, upgrade notes (backlog, not built)

---

## 6. Not current priorities

Defer unless a **first real client launch** or **framework defect** forces the issue:

| Deferred | Why |
| -------- | --- |
| Demo-site visual polish | Does not improve reusable Core |
| Visual redesign / animations | Starter freeze |
| Real contact delivery | Launch track—see backlog; not required for framework docs sprints |
| Gallery image implementation | Module pattern validation—backlog until chosen |
| CMS / admin / auth / ecommerce / booking | Phase 2+ modules |
| Monorepo / package extraction | [`package-extraction-notes.md`](package-extraction-notes.md)—too early |
| CLI / generator | After 2–3 manual forks prove pain |
| AI automation / maintenance dashboards | Phase 4 |
| New demo marketing pages | Starter freeze |

---

## 7. Near-term roadmap tracks

### Track A — Core stabilization

- Core API audit (ongoing—[`core-api.md`](core-api.md))
- Section/component stability tiers (Sprint 013)
- Layout/header/footer boundary — **config-coupled layout via props** (Sprint 018; decision + refactor complete)
- Config-coupled layout policy
- Public component usage rules in docs

### Track B — Feature module maturity

Sprint 015 audit complete — see [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) and [`module-maturity-checklist.md`](module-maturity-checklist.md).

- Services — **Level 3**; detail body in content (Sprint 011)
- Gallery — **Level 2**; `GalleryImage` type, `GalleryCard`/`GalleryGrid`, optional `image` (Sprint 016)
- FAQ / testimonials / team — **Level 3** helpers; inline route UI (components deferred)
- Contact — **Level 2** `ContactForm`; API 501 stub; provider decision pending
- Adapter-readiness rules ([`feature-module-contract.md`](feature-module-contract.md))

### Track C — Repeatability

- Manual client fork process ([`client-site-setup.md`](client-site-setup.md), [`client-fork-procedure.md`](client-fork-procedure.md))
- Real client workflow — kickoff + index (Sprint 046); readiness gate (Sprint 047)
- Setup + deploy checklists (009)
- Dry-run validation (008, 010, 044 recipe adoption)
- **Starter freeze policy** (Sprint 014)
- **Road Repave Audit** — **gated** — Sprint 055: **do not run now** — [`road-repave-decision-gate.md`](road-repave-decision-gate.md), plan [`road-repave-audit-plan.md`](road-repave-audit-plan.md) — execution **not** started
- **Doc navigation** — Sprint 056 start-here + map; Sprint 057 [`core-backlog-review.md`](core-backlog-review.md) — next recommended: Sprint 058 docs pruning
- Future generator criteria (document only — **after** repave audit)

### Track D — Launch readiness (client-facing, not framework-only)

- Contact delivery provider decision
- Gallery image pattern
- Favicon/OG asset baseline ([`assets-and-media.md`](assets-and-media.md))
- Legal replacement workflow
- Production deployment checklist ([`first-deploy-checklist.md`](first-deploy-checklist.md))

### Track E — Future growth (after Road Repave Audit)

- Config-selected homepage recipe switching (Stage D)
- Runtime recipe/content validation helpers
- Static visual preset token files
- Package extraction / monorepo
- Generator / CLI
- CMS adapters
- Admin / backoffice, auth, booking, ecommerce, analytics
- Maintenance systems
- AI-assisted workflows (Phase 4)

See [`framework-backlog.md`](framework-backlog.md) for Now / Next / Later items.

---

## 8. Decision rule

> **If a task improves AtlasFront as a reusable system** (Core, modules, repeatability, documentation, adapter seams), **prioritize it**.
>
> **If a task only makes the starter website nicer**, **defer it** unless it exposes a framework boundary bug, breaks build/routes, or is required for a documented client launch.

When in doubt, check [`starter-freeze-policy.md`](starter-freeze-policy.md).

---

## 9. Choosing the next implementation sprint

After Sprint 017, **do not assume** a fixed next sprint (contact delivery, gallery polish, starter redesign).

Instead:

1. Review [`framework-backlog.md`](framework-backlog.md) (Now / Next).
2. Run [`sprint-decision-checklist.md`](sprint-decision-checklist.md).
3. Apply [`module-governance.md`](module-governance.md) (starter gate, module advancement, provider rule).
4. Choose **one** track with clear reuse benefit—do not combine large tracks in a single sprint.

### Example implementation candidates (not automatic)

| Track | Focus | When checklist green-lights |
| ----- | ----- | --------------------------- |
| **A — Header/footer config-coupling** | ~~Complete Sprint 018~~ — props from `layout.tsx`; components config-free |
| **C — Contact module contract decision** | Provider choice, env shape, error codes—**design doc only** | Real client needs contact; delivery still deferred until provider chosen |
| **Core API stability review** | Docs vs code gap list | Any Core-touching need |

**Completed tracks:** Option B (module maturity audit, Sprint 015); Option D (gallery image pattern, Sprint 016); Sprint 017 governance docs.

Provider **implementation** (Resend, SendGrid, SMTP, etc.) remains deferred until contract decision + explicit sprint approval.

---

## Known limitations (accurate)

- Contact form: **501** `CONTACT_DELIVERY_NOT_CONFIGURED` — no email
- Gallery: **placeholder when `image` omitted** — `<Image>` when `image` set; no lightbox/filters
- Legal: **placeholder** copy — not counsel-approved
- Assets: no default client **favicon/OG** in `public/`
- Packages: **no extraction** — single repo
- `PlannedModulesSection`: **reference-specific** by design

---

*Framework roadmap version: Sprint 047.*
