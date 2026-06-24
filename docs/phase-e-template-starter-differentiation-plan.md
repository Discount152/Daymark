# Phase E — Template and Starter Differentiation Plan

**Status:** **Product-owner accepted (2026-06-24)** — planning complete; implementation requires separate E0+ milestones with `IMPLEMENTATION_OWNER`.  
**Project:** Coordinated Daymark + AtlasFront (E0 Daymark-first; reclassify if audit finds AtlasFront required)  
**Gate:** Template browsing journey QA PO accepted 2026-06-24 — Phase E planning unblocked  
**Related:** [`template-journey-and-showroom-architecture.md`](template-journey-and-showroom-architecture.md) · [`template-browsing-journey-accepted-behavior.md`](template-browsing-journey-accepted-behavior.md) · Open Design [`template-visual-matrix.md`](../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-visual-matrix.md)

---

## 1. Objective

After a owner completes setup (“Use this template” → wizard → editor), each of the **six registry templates** must produce a homepage that is **visibly and structurally distinct** — matching the matrix section rhythm and first-viewport personality — while remaining **fully customizable** (every section editable, reorderable, or removable in the editor as capabilities allow).

**In scope for Phase E (when implemented):** generated draft composition, Daymark section registry/schema, editor rendering, honest copy seeds, optional AtlasFront primitive cuts.  
**Out of scope:** new wizard questions (unless a later milestone explicitly authorizes), showroom redesign, hosting/export, unrelated cleanup.

---

## 2. Current-state audit

### 2.1 Six selected templates (registry)

Source: `src/platform/templates/template-registry.ts` — enforced 6 entries, 1:1 slug ↔ archetype.

| Marketing name | Slug | Archetype ID | Registry status | Browse facet |
| --- | --- | --- | --- | --- |
| Portfolio / studio | `portfolio-studio` | `studio-portfolio` | `foundation-ready` | creative |
| Local service site | `local-service` | `service-business` | `starter-ready` | local |
| Local storefront | `local-storefront` | `local-business` | `starter-ready` | local |
| Product showcase | `product-showcase` | `product-brand` | `starter-ready` | products |
| Personal brand | `personal-brand` | `personal-brand` | `starter-ready` | creative |
| Single-offer landing page | `single-offer` | `landing-page` | `starter-ready` | products |

Journey contract (unchanged): `/` → `/templates` → `/templates/[slug]` → **Use this template** → `/app/sites/new?template={archetypeId}`.

### 2.2 Wizard flow (unchanged in Phase E planning)

- Template-selected mode locks archetype from URL unless user changes **Structure** step.
- Steps: name → type → goal → structure → branch steps (count varies) → proof → review → generate.
- Submit: `createSiteFromOnboarding` → `buildOnboardingDraft` → DRAFT site → editor `?section=hero-main&onboarded=1`.
- Branch steps personalize copy; they do **not** change section composition today.

Key files: `src/platform/onboarding/wizard/`, `build-onboarding-draft.ts`, `apply-branch-personalization.ts`.

### 2.3 Generated starter content today — the core gap

**All six archetypes share the same structural skeleton** from `build-onboarding-draft.ts`:

```text
hero (elevated-band) → faq-preview → marketing-cta → [testimonials-preview if proof=yes]
```

| Dimension | Different today? |
| --- | --- |
| Section types & order | **No** — identical stack |
| Copy (eyebrow, titles, FAQ, CTA) | **Yes** — `ARCHETYPE_COPY` |
| CTA layout variant | **Partial** — `landing-page` → stack; others → row |
| Branch personalization | **Yes** — hero prefix, FAQ overrides, CTA label |
| Offerings in copy | **Yes** — service/local/product archetypes only |
| `site-archetypes.pageSummary` (review screen) | **Marketing labels only** — does not match emitted schema |
| Images from wizard assets step | **No** — URL paste not injected into draft |

**Registered but unused:** `page-hero` exists in `render-registry.tsx` but is not emitted by onboarding.

**Showroom demos** (`template-showroom-demo-data.ts`) are already per-slug and matrix-aligned — **pre-wizard only**. Owners do not receive that structure after setup.

### 2.4 AtlasFront reference recipes (not wired to wizard)

Six homepage recipes at `/recipes/*` (`AtlasFront/docs/client-homepage-recipes.md`) define the **target rhythms**. They are preview/reference only — not seeds for `build-onboarding-draft.ts`.

Daymark editor bridge today: **5 section types** — `hero`, `page-hero`, `marketing-cta`, `faq-preview`, `testimonials-preview`. Recipes use many more slots (services preview, process, featured work, etc.).

### 2.5 Editor constraints (current product)

- `faq-preview` and `testimonials-preview` are **read-only** in editor (Daymark 0.13.0+).
- Phase E must either extend editability for new section types or accept read-only middle sections until a near-term editor milestone lands.

---

## 3. User-story alignment

Source: `src/user-stories.md`, ingestion principles.

| Principle | Phase E response |
| --- | --- |
| Ask only what changes the site | **No new wizard questions in Phase E v1** — use existing branch answers + archetype to select a **draft profile** |
| Never generate fake proof | Preserve honesty rule; testimonials only when `proof === "yes"` with explicit placeholders |
| Recommend structure, plain language | Update `site-archetypes.pageSummary` to match **actual** generated sections after E0 |
| Story 2 — six archetypes 1:1 with templates | Each archetype gets a **draft profile** mapping to matrix rhythm |
| End with editor task list | Task list should name **archetype-specific** first edits (e.g. portfolio: “Add work images”; local: “Confirm hours”) |
| Fully customizable | Generated layout is a **starting composition**, not a locked template — sections removable when editor supports delete |

**Gap vs user stories:** Stories 3–6 imply richer homepage structures (service-led, portfolio-led, local, product, landing, personal) than the current hero→FAQ→CTA skeleton. Phase E closes that gap structurally, not only in copy.

---

## 4. AtlasFront capability audit

Source: `Open_Design/.../template-visual-matrix.md`, AtlasFront `0.12.0-alpha.0` changelog, `client-homepage-recipes.md`.

### 4.1 Landed (Phase 2A — usable for Portfolio first)

| Primitive | AtlasFront | Daymark editor wired? |
| --- | --- | --- |
| `MediaHeroSection` | ✅ | ❌ |
| `EditorialMediaMosaic` | ✅ | ❌ |
| `SiteHeader` customer nav modes | ✅ | N/A (site chrome separate) |
| `StudioPortfolioHomepage` recipe + content keys | ✅ | ❌ (recipe not in schema) |

### 4.2 Not built — required for full matrix differentiation

| Primitive | Templates needing it | Matrix phase |
| --- | --- | --- |
| `ActionInfoBand` (service + visit variants) | local-service, local-storefront | 2B |
| `MediaDetailStage` | product-showcase | 2C (deferred in matrix) |
| `ProfileIntroSection` | personal-brand | 2D (deferred) |
| `OfferDecisionStack` | single-offer | 2E (deferred) |

### 4.3 Existing AtlasFront building blocks (sufficient for interim sections)

`HeroSection`, `ServicesList`/`ServiceCard`, `GalleryGrid`/`GalleryCard`, `FaqList`, `MarketingCtaSection`, `Card`, `Section`, `Container` — can compose **interim** Daymark section types before named gap primitives land, if product accepts “good enough” v1 rhythms.

**Coordinated release rule:** Any new `@atlasfront/core` export → AtlasFront release cut first, then Daymark adoption per compatibility matrix.

---

## 5. Differentiation target — per template

Matrix **six-section rhythm** is the acceptance target. Proof sections remain optional and honesty-gated.

| Template | First-viewport personality | Target section rhythm (generated homepage) | Primary structural differentiator |
| --- | --- | --- | --- |
| **portfolio-studio** | Editorial, image-led, spacious | Visual work hero → featured work → specialties → studio context → proof? → inquiry CTA | Dominant media/work block before biography |
| **local-service** | Professional, action-led | Service promise → trust/action band → services → process → proof? → contact CTA | Trust/contact band + services list |
| **local-storefront** | Place-led, visit utility | Location hero → visit info → offerings → visit guidance → proof? → visit CTA | Visit-info band as anchor |
| **product-showcase** | Lookbook, tactile | Product hero → collection → materials → use cases → proof? → inquiry CTA | Product stage + detail rail |
| **personal-brand** | Human, credible | Intro hero → who they help → offers/resources → story → proof? → contact CTA | Portrait/identity + offer rail |
| **single-offer** | Campaign-focused, decisive | Offer hero → problem → what visitors get → benefits/FAQ → proof? → repeated CTA | Decision stack; image secondary |

**Customization contract (all templates):**

- Owner can edit all text fields supported by each section type.
- Owner can add/remove/reorder sections when editor supports it (Phase E should not block future reorder/delete).
- No section may imply checkout, booking, hosting, or fake credentials.
- No-image states must be first-class (matrix rule) — empty media slots with guidance, not broken images.

---

## 6. Phased technical plan

Phase E is **multiple implementation milestones**, not one commit. Order balances AtlasFront dependency, user-visible impact, and registry status (`portfolio-studio` = `foundation-ready` → implement first).

### Phase E0 — Draft profile infrastructure (Daymark) — **required, not optional**

**Goal:** Introduce archetype-specific section composition infrastructure. **Mandatory prerequisite** for all template-specific implementation — all six registry templates currently share the same generated skeleton from `build-onboarding-draft.ts`, so E1 must not proceed without E0 in place.

| Work | Owner | Notes |
| --- | --- | --- |
| Introduce `ArchetypeDraftProfile` — ordered section specs per archetype | Daymark | New module e.g. `src/platform/onboarding/archetype-draft-profiles.ts` |
| Refactor `build-onboarding-draft.ts` to consume profiles | Daymark | Replace monolithic `buildHomeSections` |
| Align `site-archetypes.pageSummary` with emitted sections | Daymark | Review screen honesty |
| Unit tests per archetype section count, order, types | Daymark | Extend `build-onboarding-draft.test.ts` |
| Document draft profiles in architecture doc | Daymark | Update `template-journey-and-showroom-architecture.md` |

**E0 alone is not “Phase E complete.”** E0 delivers infrastructure; visible matrix-level distinction begins at E1.

**Product-owner sequencing rule (2026-06-24):** E1 may be bundled only as an explicitly scoped **`E0 + E1`** milestone. E1 must not proceed without draft profile infrastructure.

### Phase E1 — Portfolio / studio (`foundation-ready`, AtlasFront 2A landed)

**Goal:** First **visible, template-specific** implementation; proves Daymark ↔ AtlasFront section bridge. **Requires E0 complete** (or same milestone explicitly scoped as `E0 + E1`).

| Work | Owner | Notes |
| --- | --- | --- |
| Export-facing wrappers for `MediaHeroSection`, `EditorialMediaMosaic` in Daymark registry | Coordinated | AtlasFront cut if API surface changes |
| New Daymark section types: e.g. `media-hero`, `editorial-work`, `specialties-preview`, `studio-intro` | Daymark | Map to recipe content shape |
| Portfolio draft profile: 5–6 sections per matrix | Daymark | Opt-in keys mirror `StudioPortfolioHomepage` |
| Editor: edit support for new text fields; media placeholders | Daymark | Read-only vs editable per near-term editor policy |
| Tests + snapshot/render tests | Both | |
| Update registry status note if `foundation-ready` → fully differentiated | Daymark | |

**Acceptance:** PO can complete wizard for `portfolio-studio`, land in editor, and **visually distinguish** result from e.g. `local-service` without reading copy only.

### Phase E2 — Local service + local storefront (AtlasFront 2B)

**Goal:** Shared `ActionInfoBand` primitive; two distinct draft profiles.

| Work | Owner | Notes |
| --- | --- | --- |
| Implement `ActionInfoBand` — service variant + visit variant | AtlasFront | Per matrix; single primitive, two content modes |
| AtlasFront release cut + Daymark compatibility row | Coordinated | |
| Daymark section types: `action-info-band`, `services-preview`, `process-preview`, `offerings-preview`, `visit-guidance` | Daymark | Compose from ServicesList, Card, FaqList as needed |
| Draft profiles for `service-business` and `local-business` | Daymark | |
| Branch answer wiring (service area, hours prompts → band copy) | Daymark | Uses **existing** branch fields only |

### Phase E3 — Product showcase (AtlasFront 2C)

**Goal:** Lookbook rhythm; no ecommerce implication.

| Work | Owner | Notes |
| --- | --- | --- |
| `MediaDetailStage` or approved interim gallery composition | AtlasFront | Matrix deferred primitive |
| Daymark: `product-hero`, `collection-preview`, `materials-preview`, `use-cases-preview` | Daymark | |
| Draft profile for `product-brand` | Daymark | |

### Phase E4 — Personal brand (AtlasFront 2D)

**Goal:** Portrait/identity-first viewport.

| Work | Owner | Notes |
| --- | --- | --- |
| `ProfileIntroSection` | AtlasFront | |
| Daymark section types + `personal-brand` draft profile | Daymark | |

### Phase E5 — Single-offer landing (AtlasFront 2E)

**Goal:** Decision-stack rhythm; minimal nav.

| Work | Owner | Notes |
| --- | --- | --- |
| `OfferDecisionStack` | AtlasFront | |
| Daymark: `offer-hero`, `problem-block`, `benefits-preview`, stacked CTAs | Daymark | |
| Draft profile for `landing-page`; consider `SiteHeader` `minimal`/`none` mode on generated site chrome | Coordinated | |

### Phase E6 — Cross-cutting polish

| Work | Owner | Notes |
| --- | --- | --- |
| Editor task list per archetype (post-onboard hints) | Daymark | |
| Wizard review screen reflects true section list | Daymark | |
| Optional: inject wizard image URLs into media sections when assets step populated | Daymark | Separate milestone if scope grows |
| Registry + docs sync | Daymark | |
| Full journey regression (browsing unchanged; setup output differentiated) | Daymark | Browser QA 1280/900/390 |

**Explicit non-goals for E0–E6:** showroom recipe embed, filter URL state, new wizard steps, export/hosting, Open Design file edits without authorization.

---

## 7. Developer handoff

### 7.1 Architecture pattern

```text
template-registry (slug → archetypeId)
       ↓
wizard answers (archetypeId + branch fields)
       ↓
archetype-draft-profile (ordered SectionSpec[])
       ↓
build-onboarding-draft → PageSchema sections
       ↓
render-registry → AtlasFront section components
       ↓
editor (field editability per section type)
```

**Single source for composition:** `archetype-draft-profiles.ts` (name TBD) — not scattered in `build-onboarding-draft.ts`.

### 7.2 File touch list (by phase)

| Area | Paths |
| --- | --- |
| Draft generation | `src/platform/onboarding/build-onboarding-draft.ts`, new profile module, `apply-branch-personalization.ts` |
| Archetype metadata | `src/platform/onboarding/site-archetypes.ts` |
| Schema/defaults | `src/platform/schema/defaults/create-section-defaults.ts` |
| Render registry | `src/platform/registry/render-registry.tsx` |
| AtlasFront primitives | `AtlasFront/src/components/...`, `docs/core-api.md` |
| Tests | `src/platform/onboarding/__tests__/build-onboarding-draft.test.ts`, new profile tests |
| Docs | `docs/template-journey-and-showroom-architecture.md`, accepted behavior if setup output changes |

### 7.3 Implementation milestone packets (recommended)

Each of E0–E6 should be a **Full Milestone Bundle** (V2.1) with:

- Protected baselines: journey accepted behavior, carousel/showroom unchanged unless scoped
- external review when `@atlasfront/core` exports change
- PO review when customer-visible setup output changes
- Reference Document Sync Gate (V2.3) with release-type searches if version docs touched

### 7.4 Verification commands (each implementation milestone)

```bash
# Daymark
git status --short
pnpm test
pnpm typecheck
pnpm lint
pnpm build

# AtlasFront (when exports change)
pnpm test && pnpm typecheck && pnpm lint && pnpm build
```

Browser QA: complete wizard per archetype; compare homepage section order; 390px overflow check on generated preview.

### 7.5 Acceptance criteria (implementation)

For each template when its phase lands:

1. Generated homepage section **order and types** match draft profile (documented in tests).
2. Side-by-side comparison with another archetype shows **structural** difference in editor/preview, not copy-only.
3. Honesty rules preserved (no fake proof; placeholder testimonials labeled).
4. Owner can edit supported fields; no locked “template skin”.
5. Template browsing journey **unchanged** (links, auth gate, wizard URL contract).
6. `site-archetypes.pageSummary` matches generated sections.

---

## 8. Risks and deferred PO decisions

| Risk | Mitigation |
| --- | --- |
| Editor read-only sections limit “customizable” feel | Phase E pairs with editor editability milestones for new types; document in PO review |
| E0 interim approach too weak | Do not mark Phase E complete at E0; PO sign-off per template phase |
| AtlasFront primitive delay blocks E2–E5 | Parallelize E1; local/product/personal/landing wait on 2B–2E cuts |
| `pageSummary` / showroom / generated draft divergence | Single draft profile source; update review screen when profile changes |
| `useTemplatePath` contract change | Registry + accepted behavior docs sync in same milestone (V2.3 gate) |

**Unresolved PO questions** (from architecture doc — not blocking planning, blocking some showroom work):

1. Static showroom vs recipe embed — Phase E does not require embed.
2. Signed-out wizard — unchanged unless PO revisits.
3. Filter taxonomy / URL state — out of scope.

---

## 9. Implementation sequencing (PO accepted 2026-06-24)

**Mandatory order:**

1. **E0 — Draft profile infrastructure** (required; not optional)
2. **E1 — Portfolio starter differentiation** (first visible/template-specific implementation; AtlasFront 2A landed)
3. **E2** — local-service + local-storefront (`ActionInfoBand`, 2B)
4. **E3** — product-showcase (`MediaDetailStage`, 2C)
5. **E4** — personal-brand (`ProfileIntroSection`, 2D)
6. **E5** — single-offer (`OfferDecisionStack`, 2E)
7. **E6** — Cross-cutting polish + journey regression

**Bundling rule:** E1 may ship in the same milestone as E0 **only** when the packet is explicitly scoped **`E0 + E1`**. E1 must not proceed without draft profile infrastructure.

**Next authorized implementation milestone:** [`docs/milestones/phase-e0-draft-profile-infrastructure-packet.md`](milestones/phase-e0-draft-profile-infrastructure-packet.md) — Daymark-first; stop and reclassify as coordinated if E0 audit requires AtlasFront changes.

---

## 10. Planning sign-off

**Product-owner accepted 2026-06-24** — six template-specific draft profiles; no new wizard questions in Phase E v1; existing wizard answers feed profiles; journey unchanged; honesty rules preserved; Open Design REPORT_ONLY; AtlasFront 2B–2E order; editor FAQ/testimonial read-only gap documented; **E0 required before E1**.

Implementation requires separate milestone packets with `IMPLEMENTATION_OWNER` per phase.
