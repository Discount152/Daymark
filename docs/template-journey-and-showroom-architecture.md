# Template journey and showroom architecture

**Status:** Template browsing repair **complete**. Phase E **E0 complete**; **E1 portfolio-studio differentiation complete** (PO accepted 2026-06-24); **E2 local service + storefront differentiation implemented — in independent review** (Daymark-composed, `E2_READY_DAYMARK_ONLY`); **E3 next**; E4–E6 pending.

**Showroom routes:** [`src/app/(daymark)/templates/[templateSlug]/page.tsx`](../src/app/(daymark)/templates/[templateSlug]/page.tsx) — public guided-demo showrooms powered by the registry (JPEG heroes, honest placeholder sections).

**Gallery:** [`src/app/(daymark)/templates/page.tsx`](../src/app/(daymark)/templates/page.tsx) — registry-driven 4:5 image-led gallery with left filter rail and whole-card showroom links.

**Homepage carousel:** [`src/features/templates/homepage-template-carousel.tsx`](../src/features/templates/homepage-template-carousel.tsx) — registry-driven focus carousel on `/` with focus-first side cards and showroom links.

**Protected baselines:** [`homepage-template-carousel-accepted-behavior.md`](homepage-template-carousel-accepted-behavior.md), gallery commits `d486ac4`/`27e2801`, [`templates-showroom-accepted-behavior.md`](templates-showroom-accepted-behavior.md), [`template-browsing-journey-accepted-behavior.md`](template-browsing-journey-accepted-behavior.md) (after journey QA PO sign-off).

**Related:** [`templates-page-implementation-handoff.md`](templates-page-implementation-handoff.md), [`solutions/onboarding-wizard.md`](solutions/onboarding-wizard.md), [`account-creation-flow.md`](account-creation-flow.md), [`../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-visual-matrix.md`](../Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-visual-matrix.md), AtlasFront Phase 2A (`MediaHeroSection`, `EditorialMediaMosaic`, `SiteHeader` customer-site variants).

---

## Purpose

Plan how Daymark templates become part of the **customer-facing website journey** — not only internal visual references or AtlasFront `/recipes/*` previews.

Templates should appear on:

1. Homepage template belt (future three-up carousel)
2. `/templates` gallery
3. `/templates/[templateSlug]` showroom / demo page
4. New-site wizard / editor starter flow

This document answers routing, click behavior, metadata, wizard mapping, and implementation sequencing **before** further template UI or component work.

---

## Current baseline (as of pushed main)

| Layer | What exists today |
| ----- | ----------------- |
| **Public `/templates`** | Registry-driven **4:5 image-led gallery** — left filter rail (4 facets), whole-card links → showrooms; JPEG previews (`d486ac4`, `27e2801`) |
| **Homepage carousel** | `/` focus carousel — registry JPEGs, focus-first side cards, focused card → showroom; PO baseline `c43aaea` chain |
| **Template showrooms** | `/templates/[slug]` guided demos — registry JPEG hero, honest placeholders, keyboard scroll region; PO baseline `13acc2b` chain |
| **Wizard** | `/app/sites/new?template=` preserves chosen archetype; showroom **Use this template** → same path |
| **Generated draft** | Archetype draft profiles + `build-onboarding-draft.ts` — E0 skeleton for five archetypes; **`studio-portfolio` differentiated (E1)**; remaining templates E2+ |
| **Owner preview** | `/sites/[siteSlug]` — owner snapshot preview (not template showroom) |
| **Template registry** | `src/platform/templates/` — slugs, archetype ids, JPEG `runtimeSrc`, showroom/use-template paths |

**Known gap:** Five archetypes still use the E0 hero → FAQ → CTA skeleton. **`studio-portfolio` now has portfolio/work rhythm (E1 complete).** Remaining templates await E2–E5 per [`phase-e-template-starter-differentiation-plan.md`](phase-e-template-starter-differentiation-plan.md).

---

## Route model

### Public marketing routes (recommended)

| Route | Visibility | Role |
| ----- | ---------- | ---- |
| `/` | Public | Product homepage; future three-up template carousel |
| `/templates` | **Public** | Template gallery grid + future left filters |
| `/templates/[templateSlug]` | **Public** | Per-template **showroom** — demo, structure, audience, `Use this template` |

**Recommended public slugs** (customer-facing, stable URLs):

| `templateSlug` | Wizard `SiteArchetypeId` | Matrix / marketing label |
| -------------- | ------------------------ | ------------------------ |
| `portfolio-studio` | `studio-portfolio` | Portfolio / studio |
| `local-service` | `service-business` | Local service site |
| `local-storefront` | `local-business` | Local storefront |
| `product-showcase` | `product-brand` | Product showcase |
| `personal-brand` | `personal-brand` | Personal brand |
| `single-offer` | `landing-page` | Single-offer landing page |

Use **one registry** mapping `templateSlug` ↔ `SiteArchetypeId` ↔ marketing/homepage belt ids ↔ Open Design matrix names. Avoid duplicating maps in `product-home.content.ts` and `templates.content.ts` long term.

**Legacy marketing id:** Homepage belt and audience examples now use registry slug **`single-offer`**. The old homepage-only map in `product-home.content.ts` was removed; no public `/templates/simple-offer` route.

### Authenticated product routes (unchanged role)

| Route | Role |
| ----- | ---- |
| `/app/sites/new?template={archetypeId}` | Get-started wizard with optional preselected template |
| `/app/sites/[siteId]/editor` | Edit user's draft |
| `/app/sites/[siteId]/setup` | Redo setup / reapply wizard |
| `/sites/[siteSlug]` | **Owner's** in-product site preview after publish — **not** template showroom |

### Explicit non-route

- **`/sites/[siteSlug]` is not a template demo.** Showroom lives under `/templates/[templateSlug]`.
- **AtlasFront `/recipes/*`** remains framework inspection; Daymark may **embed or mirror** recipe visuals in showrooms but does not replace customer routes with `/recipes/*`.

---

## Answers to planning questions

### 1. What customer-facing routes should exist?

Public: `/`, `/templates`, `/templates/[templateSlug]`.
Authenticated: `/app/sites/new?template=` (+ sign-in/create-account handoff).
Owner preview: `/sites/[siteSlug]`.

### 2–3. Should `/templates` and `/templates/[templateSlug]` be public?

**Yes.** They are top-of-funnel discovery surfaces. Showrooms demonstrate structure and intent without requiring an account. `Use this template` crosses into auth/wizard when needed.

### 4. Click behavior (recommended)

| Surface | Action | Recommended destination |
| ------- | ------ | ------------------------ |
| Homepage card (body click) | Explore template | `/templates/[templateSlug]` |
| Homepage `Preview` | Showroom | `/templates/[templateSlug]` |
| Homepage `Use template` | Start with template | Signed-out: `/create-account` or sign-in with callback to `/app/sites/new?template={archetypeId}`; signed-in: `/app/sites/new?template={archetypeId}` |
| `/templates` grid card (whole card) | Showroom | `/templates/[templateSlug]` |
| Showroom `Use this template` | Start wizard | Same as homepage `Use template` |

**Evaluate with product owner:** whether card click and `Preview` are identical (recommended: yes — one showroom destination).

### 5. Sign-in before using a template?

**Recommended:** Showroom and `/templates` stay public. **Sign-in required before site creation** (existing model). Preserve `?template=` through auth callback ([`account-creation-flow.md`](account-creation-flow.md)). Do not require sign-in to **view** showroom.

### 6–7. Preselected template route shape

**Keep query-based wizard entry:** `/app/sites/new?template={SiteArchetypeId}`.

**Use public slug in marketing URLs:** `/templates/portfolio-studio`, not `/templates/studio-portfolio`.

Internally resolve slug → `SiteArchetypeId` once at the registry boundary. Do not expose wizard ids in public URLs unless already shipped and redirected.

### 8. Wizard recommendation vs explicit template choice

| Entry | Wizard behavior |
| ----- | ---------------- |
| User arrives with valid `?template=` | **Template-selected mode** — honor choice; branch questions personalize without replacing structure |
| User arrives without template | **Recommend mode** — `recommendArchetype(siteType, visitorGoal)` |
| User picks template on showroom then `Use this template` | Same as `?template=` preselect |

Recommendation logic stays in `recommend-archetype.ts`; registry supplies metadata for UI only.

### 9. Template metadata needs (single registry)

Each template record should power all surfaces:

| Field group | Used by |
| ----------- | ------- |
| `templateSlug`, `archetypeId`, display title, short description | All surfaces |
| `bestFor`, `whoItIsFor`, `sectionOutline[]` | Showroom, wizard review, `/templates` |
| `visualStyleTags[]`, `goalTags[]`, `businessTypeTags[]` | Future `/templates` filters |
| `imageWeight`: `image-led` \| `info-led` \| `balanced` | Filters + carousel ordering |
| `sectionNeeds[]`: e.g. work gallery, visit info, product rail | Filters ("Needed sections") |
| `homepageCarousel` assets: hero image, overlay copy, focus order | Homepage belt |
| `galleryCard` image (full-bleed, no buttons) | `/templates` grid |
| `showroom` assets: demo images or scoped live preview config, structure diagram, honest capability notes | Showroom page |
| `primaryCta` / `useTemplateHref` builder | All `Use template` CTAs |
| `showroomPreviewMode`: `static` \| `recipe-embed` (future) | Implementation choice |
| `atlasfrontRecipeId` (optional) | Link to AtlasFront reference for dev/showroom embed — not user-facing hosting |

### 10. Three preview concepts (do not conflate)

| Concept | URL / surface | Audience | Content |
| ------- | ------------- | -------- | ------- |
| **Public showroom** | `/templates/[templateSlug]` | Prospects | Curated demo of template direction; honest about what Daymark does **not** do |
| **Owner site preview** | `/sites/[siteSlug]` | Signed-in owner | Their published snapshot — real business copy they entered |
| **Editor starter** | Generated `PageDraft` after wizard | Signed-in owner | Personalized schema from onboarding — editable, not a marketing demo |

Showroom may reuse AtlasFront recipe **visual patterns** (especially after Phase 2A Portfolio foundation) but must not imply the user's live site is hosted by Daymark.

### 11. What to build first?

See [Recommended implementation sequence](#recommended-implementation-sequence).

### 12. What remains deferred?

- Homepage three-up carousel redesign (interaction + overlay card layout)
- `/templates` left filter menu (metadata can ship before UI)
- Motion media on templates
- Full AtlasFront recipe parity inside editor seeds
- Export/handoff packaging per template
- AI video, checkout, booking, maps, analytics, contact delivery, CMS uploads

---

## Customer journey flow

```text
Prospect lands on /
  → browses carousel OR /templates
  → opens /templates/[templateSlug] showroom
  → Use this template
  → (sign in / create account if needed, template preserved in callback)
  → /app/sites/new?template={archetypeId}
  → wizard personalizes branch answers
  → editor with archetype-specific starter draft
  → save / publish snapshot
  → owner preview at /sites/[siteSlug]
  → (future) export handoff — not implied today
```

---

## Surface behavior specs

### Homepage template carousel (future — plan only)

**Not implemented in this planning sprint.**

Direction to preserve:

- Exactly **three** cards visible: one **center focus**, two **side** cards set back one layer
- **Left/right arrows** at screen edges, vertically centered on belt
- **Manual** advance only (no continuous auto-scroll)
- Animated transition: outgoing center card moves aside and drops back; incoming card moves to center and pushes forward
- **No white description boxes** below thumbnails
- Preview image **fills** card; description + buttons as **overlay**
- `Preview` → `/templates/[templateSlug]`
- Card click → `/templates/[templateSlug]` (recommended)
- `Use template` → wizard with preselect (+ auth handoff)

Reuse homepage belt metadata from registry; retire duplicate maps in content files when implemented.

### `/templates` gallery (future grid refresh)

**Current page exists; filter menu and image-dominant click-through cards are not implemented.**

Target:

- **3 columns** on desktop
- **Left filter menu** (planned filters below — not built yet)
- **Image-dominant** cards, **no buttons**, entire card clickable → showroom
- Showroom owns primary `Use this template`

**Planned filter dimensions (documentation only):**

- Business type
- Goal (visitor action)
- Visual style
- Needed sections
- Image-heavy vs practical / info-heavy
- In-person vs online / service / product / personal
- Simple one-page vs multi-section starter

Filters require registry tag fields; implement UI after metadata exists.

### `/templates/[templateSlug]` showroom (new route — planned)

Each page:

- Shows **one** template only
- Feels like a **showroom floor** for that direction
- Uses preview imagery and/or carefully scoped demonstration content (no fake proof)
- Explains **who it is for** and **section structure** users can expect
- Clear **`Use this template`** CTA → `/app/sites/new?template={archetypeId}` (+ auth)
- Does **not** imply Daymark hosts final sites, checkout, booking, maps, contact delivery, analytics, automations, or AI video generation

**Showroom content guardrails:**

- Use matrix no-image / honest-placeholder language where live owner media is absent
- No fake testimonials, awards, clients, or credentials
- CTAs describe visitor intent, not unavailable product behavior
- Preview/export/hosting language follows existing product-marketing safe wording

---

## Wizard-to-template mapping

| Wizard input | Maps to |
| ------------ | ------- |
| `siteType` | Default archetype via `SITE_TYPE_TO_ARCHETYPE` |
| `visitorGoal` | Optional override via `GOAL_OVERRIDE` |
| `?template=` | Locks archetype in template-selected mode |
| Showroom / marketing CTAs | Must set same `SiteArchetypeId` via slug registry |

**Starter site creation implication:** Choosing a template must continue to affect **generated** homepage schema (section set, copy templates, branch personalization). Longer term, archetypes should diverge further toward matrix section rhythms and AtlasFront customer-site primitives (Phase 2A Portfolio first; Phase 2B+ for other templates).

**Do not** create identical generic sites for every archetype — wizard + `build-onboarding-draft.ts` must remain archetype-aware; future work wires richer layouts per archetype as AtlasFront foundations land.

---

## Copy and wording guardrails

- Templates are **starting points**, not finished sites
- Prefer: "Choose a starting point", "Use this template", "Preview this direction"
- Avoid: "Go live instantly", "Full website included", "We host your site", "Built-in checkout/booking"
- Showroom demos are **illustrations**; owner preview is **their** content
- Align with [`templates-page-implementation-handoff.md`](templates-page-implementation-handoff.md) product principles

---

## Phase E — remaining scope (E0–E1 complete; E2–E6 pending)

Planning **complete** — [`phase-e-template-starter-differentiation-plan.md`](phase-e-template-starter-differentiation-plan.md) (PO accepted 2026-06-24).

**E0 draft profile infrastructure complete** (PO accepted 2026-06-23) — `ArchetypeDraftProfile`, generator consumes `blueprint.type`, review summary hero → FAQ → CTA → optional proof. Closeout: [`docs/runs/2026-06-24-phase-e0-draft-profile-infrastructure-summary.md`](runs/2026-06-24-phase-e0-draft-profile-infrastructure-summary.md).

**E1 portfolio/studio starter differentiation complete** (PO accepted 2026-06-24) — `studio-portfolio` media/work rhythm via AtlasFront 2A exports; other five archetypes unchanged. Closeout: [`docs/runs/2026-06-23-phase-e1-portfolio-studio-starter-differentiation-summary.md`](runs/2026-06-23-phase-e1-portfolio-studio-starter-differentiation-summary.md).

Still out of scope until **E2–E6** land:

- Full per-template matrix layouts (recipe-level section rhythms)
- Filter URL query state
- Live iframe/recipe embed in showrooms

---

## Recommended implementation sequence

### Phase A — Metadata and routing contract ✅ (Daymark types + registry)

1. **`template registry`** module at `src/platform/templates/` — single source: slugs, archetype ids, tags, Open Design preview asset refs, showroom/use-template paths.
2. Slug ↔ archetype ↔ matrix alignment documented here and enforced in unit tests.
3. **Deferred:** redirects/aliases for legacy homepage id `simple-offer` → public slug `single-offer`.

**What Phase A does not do:** create pages, change wizard behavior, generate starter sites, or serve preview images from `/public`. Preview metadata points at repo-relative Open Design matrix PNGs for showroom implementation to decide final asset strategy.

### Phase B — Showroom pages ✅ (v1 scaffold)

4. **`/templates/[templateSlug]`** routes implemented using registry metadata + structure-only preview stage (`src/features/templates/`).
5. **`Use this template`** CTAs link to `/app/sites/new?template={archetypeId}` via registry paths (auth callback unchanged).
6. **Deferred:** homepage `Preview`/carousel links to showrooms; final preview imagery; legacy `simple-offer` → `single-offer` redirect.

### Phase C — Gallery refresh ✅ (registry gallery + filter scaffold)

7. **`/templates`** refreshed as preview-dominant, click-through grid (3-wide desktop) using registry metadata.
8. **Filter menu** scaffold added with simple single-select client-side filtering by registry tags.

**Deferred:** homepage carousel; homepage `simple-offer` → `single-offer` migration; final preview imagery; filter URL state / multi-select.

### Phase D — Homepage carousel ✅ (three-up focus carousel)

9. Homepage **`/`** uses registry-driven **three-up focus carousel** (`HomepageTemplateCarousel`) with manual arrows, overlay copy/CTAs, preview-stage cards, and links to showrooms + wizard preselect.
10. Homepage **`simple-offer`** migrated to registry slug **`single-offer`**; legacy marketing belt map removed from `product-home.content.ts`.

**Deferred:** final preview imagery; optional redirect for any external links still pointing at `simple-offer`.

### Phase E — Wizard / starter differentiation (product depth)

**Planning artifact:** [`phase-e-template-starter-differentiation-plan.md`](phase-e-template-starter-differentiation-plan.md) (PO accepted 2026-06-24).

11. **E0 ✅** Draft profile infrastructure (PO accepted 2026-06-23).
12. **E1 ✅** Portfolio/studio starter differentiation — `studio-portfolio` media/work rhythm (PO accepted 2026-06-24).
13. **E2 🔄** Local service + storefront starter differentiation — Daymark-composed (`E2_READY_DAYMARK_ONLY`; no AtlasFront `ActionInfoBand`/release cut); `service-business` trust/action + services/process rhythm, `local-business` place/visit-info + offerings/visit-guidance rhythm — **implemented; in independent review**.
14. **E3:** Product showcase (`MediaDetailStage`, AtlasFront 2C) — **next**.
15. Optional future: recipe-embed or live preview in showroom (evaluate performance and honesty boundaries first).

**Do not start Phase 2B AtlasFront component work inside this documentation sprint.**

---

## Unresolved product-owner questions

1. **Showroom preview mode:** Static matrix/screenshot assets only for v1, or embed AtlasFront recipe iframe/component on Daymark domain?
2. **Homepage card click vs `Preview`:** Confirm both go to showroom (recommended).
3. **Signed-out `Use template`:** Always `/create-account` first vs optional anonymous wizard start — current flow favors account creation; confirm unchanged.
4. **Filter taxonomy:** Final labels and whether multi-select vs single-select per dimension.
5. **Showroom URL permanence:** Commit to marketing slugs (`portfolio-studio`) vs wizard ids — recommend marketing slugs with internal map only (Phase A registry uses marketing slugs).
6. **Legacy slug alias:** Homepage marketing id `simple-offer` vs registry/showroom slug `single-offer` — redirect vs migrate belt ids?
7. **When to promote Open Design matrix from `Open_Design/` to approved handoff packet** for showroom implementation sign-off.

---

## Verification note

Phase D adds the homepage registry carousel. No wizard changes, AtlasFront edits, or Open Design asset moves.
