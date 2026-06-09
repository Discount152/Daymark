# AtlasFront Strategic Platform Direction

**Sprint 110 — planning only.** Defines company **strategic phases** (market conquest), the **two-layer** doc model, and what to **stop vs continue** building. Supersedes the old product ceiling of “not a Wix-style builder.”

**Framework era frozen at:** git tag `framework-era-final` (`e433858`) — [`framework-era-snapshot.md`](framework-era-snapshot.md).

Related: [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md), [`strategic-roadmap-realignment-and-architecture-report.md`](strategic-roadmap-realignment-and-architecture-report.md), [`gated-work-registry.md`](gated-work-registry.md), [`product-code-roadmap-decision.md`](product-code-roadmap-decision.md) (historical Path B), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md).

---

## North star

**Make it Disney.** Non-technical users should feel guided, confident, and in control — not like they are “configuring software.” Technical machinery stays hidden behind plain-language choices.

AtlasFront is the **machine**. The customer’s site is **output**.

---

## Strategic phases (company — not “thin MVP”)

These are **demographic / market** phases, not a single release slice.

| Phase | Audience | Product promise |
| ----- | -------- | ---------------- |
| **Phase 1** | Layperson / small-business owners who would otherwise use Wix, WordPress, Elementor, Squarespace, GoDaddy | Self-service launch: wizard → templates by industry → visual builder → module library → drag-and-drop layout → faithful preview → publish → edit later. **Disney-level ease is a launch tenet**, including drag-and-drop composition on a **real layout engine** (not unbounded chaos). |
| **Phase 2** | Freelancers, small agencies, technical operators managing **many clients** | B2B workspace: multi-client dashboard, roles, white-label options, reusable packs, handoff/change/maintenance workflows as **platform features**. |
| **Phase 3** | Franchise / strategic partners running an AtlasFront-powered business | Business-in-a-box: operator dashboards, BI, territories, training/SOPs, revenue tooling — **after** Phase 1–2 prove operations. |

**Do not** implement Phase 2 or Phase 3 before Phase 1 proves conversion, support load, and technical foundation.

---

## Two documentation layers

| Layer | Role | Examples |
| ----- | ---- | -------- |
| **Layer 1 — Product platform** | What we **sell** and **build** | Schema-driven builder, module registry, wizard, style presets, draft/preview/publish, dashboards, AI assist |
| **Layer 2 — Operating system / governance** | How we **stay disciplined** | No-clone, readiness/launch gates, contact outcomes, QA, change/maintenance templates, sprint reports, honest limitations |

**Rule:** Layer 2 docs **inform** the product (wizard steps, checklists, warnings) but must **not** cap Layer 1 ambition. Old “do not build a visual builder” language is **obsolete as a product ceiling**.

---

## Preserve from the framework era (carry forward)

| Concept | Platform evolution |
| ------- | ------------------- |
| AtlasFront = product, site = output | Unchanged |
| No-clone / visual differentiation | Industry templates + variants + presets + content tone |
| Asset & launch readiness | User-facing checklist / blockers (gallery, team photos, contact outcomes) |
| Contact outcomes 1 / 2 / 3 | Plain-language setup; no fake delivery |
| Feature render components (Sprints 102–109) | Become **render modules** in a registry |
| Design tokens / semantic theme | Style preset / palette system |
| Content/type separation | Becomes **page schema** |

---

## Reclassify (obsolete as product ceiling)

| Old assumption | New status |
| -------------- | ---------- |
| Not a Wix-style builder | **Wrong** — build a **cleaner** guided builder |
| Manual recipe adoption only | **Wrong** for customers — self-service template + wizard |
| Runtime recipe / preset switching gated forever | **Authorized** for platform (schema-driven, validated) |
| Visual builder in §4 “future-only” | **Moved** to authorized Phase 1 lanes |

---

## Stop building (framework-era-only) until explicitly rescoped

Do **not** auto-continue:

- More **manual** homepage recipes as the primary product path.
- **Workflow-doc polish** sprints (OS closed; evidence only).
- **Module hardening** sprints whose only goal is manual route dedup (baseline done 102–109).
- **Real-client simulation** or fake `CLIENT-*` records in main.
- **Contact provider in main** by default (fork / Outcome 3 unless product decides otherwise).
- **“Finish framework 100%”** on demoted governance-only work.

**Continue** only work that also advances Layer 1 (components, schema foundation, registry design).

---

## Phase 1 launch tenets (non-negotiable direction)

1. Onboarding wizard (business category → style variant → guided content).
2. Template library: curated industries, **≥3 visual variants** per category (start with fewer categories, done well).
3. Module library (Elementor-like **spirit**, not clone): thumbnails + plain language.
4. Paired **render module + builder module** per feature.
5. Editor ≈ final layout; **faithful preview** from same render path.
6. **Drag-and-drop** with grab handles, ghost previews, undo/redo, autosave — on a **constrained layout engine**.
7. Draft / preview / **published** separation.
8. Basic site dashboard after publish.
9. Honest contact behavior (no fake success).

**Later packs** (classify, do not smuggle into core): Admin, Commerce, Booking, CRM, Agency workspace, Franchise BI.

---

## Initial industry categories (Phase 1 planning)

Start **narrow, premium** — expand after quality proof:

1. Local service business  
2. Restaurant / food service  
3. Professional services  
4. Health / wellness  
5. Retail / boutique (showcase — not full ecommerce in Phase 1 core)  
6. Creative portfolio  
7. Real estate / property  
8. Event / venue  

Each: **3 variants** — e.g. clean/modern, premium/elegant, bold/energetic.

---

## Repo strategy

- **One repo for now** (`AtlasFront` on GitHub). Tag `framework-era-final` = scissors point.
- **Second repo later** optional — migration via tag/filter/copy; not required to start platform work.

---

## Recommended implementation sequence (high level)

See [`visual-builder-architecture-planning.md`](visual-builder-architecture-planning.md) for technical ordering. Summary:

1. Page/site **schema** + types  
2. **Render registry** (reuse existing components)  
3. **Builder modules** (paired editors)  
4. **Layout engine** (zones, DnD, responsive rules)  
5. **Wizard** + template schemas  
6. **Editor shell** + persistence (draft/preview/publish)  
7. **Dashboard** + auth/tenancy  
8. AI assist + production hardening  

---

*Sprint 110 — strategic platform direction. Architecture detail: visual-builder-architecture-planning.md. Sprint 127: editor shell at /platform/editor (product path); schema-demo dev-only — editor-shell-architecture-planning.md.*
