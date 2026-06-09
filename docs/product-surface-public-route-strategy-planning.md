# Product Surface + Public Route Strategy Planning

**Daymark Sprint 2 — durable planning.** Aligns Track A (Daymark product website + customer journey) with Track B (public tenant routes) after the repo split and customer-facing pivot. **No implementation in Sprint 2.**

**Product naming:** Atlas = umbrella · AtlasFront = framework (`@atlasfront/core`) · **Daymark** = self-service builder product (placeholder name).

**Prerequisites:** [`MIGRATION.md`](MIGRATION.md), [`public-route-model-planning.md`](public-route-model-planning.md), [`publish-ui-planning.md`](publish-ui-planning.md), [`publish-architecture-planning.md`](publish-architecture-planning.md).

**Related:** [`sprint-002-product-surface-public-route-strategy-planning-report.md`](sprint-002-product-surface-public-route-strategy-planning-report.md), [`start-here.md`](start-here.md), [`public-usage-matrix.md`](public-usage-matrix.md).

---

## Planning answer (summary)

| Question | Decision |
| -------- | -------- |
| **Three surfaces?** | **Yes** — product marketing (`/`), signed-in builder (`/app/*`), tenant public sites (`/sites/[siteSlug]/*`) |
| **Current `/`?** | Inherited **AtlasFront framework reference** — must become **Daymark product marketing** |
| **Public routes belong in Daymark?** | **Yes** — tenant routes, resolver, and `PublicSiteShell` live in Daymark `src/app/sites/` and `src/platform/` |
| **Generic rendering in AtlasFront?** | **Only** presentational primitives already in `@atlasfront/core`; no platform/publish/tenant routing in framework |
| **Sprint 2 implements?** | **No** — planning/docs only |
| **Sprint 3 recommendation?** | **Daymark Sprint 3 — Product Website Shell** (Track A) |
| **Sprint 4 recommendation?** | **Daymark Sprint 4 — Public Route Scaffold** (Track B) |
| **Report filename convention?** | **`docs/sprint-<NNN>-<kebab-slug>-report.md`** (3-digit Daymark sprint number) |
| **Planning doc convention?** | **`docs/<topic>-planning.md`** (durable); optional **`docs/<topic>-planning-report.md`** (evidence) |
| **Legacy “Sprint 191”?** | **Superseded** — was AtlasFront platform-era next step; Daymark Sprint 2 replaces combined planning |
| **Preview / export model (Sprint 9+)?** | [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md) — Daymark does not host final customer sites; `/sites/*` = in-product **site preview**; export package = deliverable |

---

## 1. Purpose

Daymark split from AtlasFront so the **product** (auth, editor, publish, `/app`) owns its repo while the **framework** ships as `@atlasfront/core`. Sprint 1 bootstrap and package consumption are complete.

The private publish chain works, but testing still feels developer-centric: `siteId` URLs, private preview only, and `/` still sells AtlasFront the framework—not Daymark the builder.

Sprint 2 plans two coordinated tracks so near-term work answers: **Can a normal person discover Daymark, start building, publish, and eventually view a public site—without dishonest copy?**

---

## 2. Repo split baseline

| Repo | Role | GitHub |
| ---- | ---- | ------ |
| **Daymark** | Product app — primary work target | `https://github.com/Discount152/Daymark` |
| **AtlasFront** | `@atlasfront/core` — components, sections, feature UI | `https://github.com/Discount152/AtlasFront` |

```txt
F:\Frameworks\
├── AtlasFront\     # link target
└── Daymark\        # consumes link:../AtlasFront
```

- Daymark dev: `http://localhost:3001` · Postgres Docker host port **5434**
- Dependency direction: **Daymark → AtlasFront only**
- Co-location under `F:\Frameworks\` is **required** (`turbopack.root` in `next.config.ts`)
- After AtlasFront public surface changes: run `pnpm generate-exports` in AtlasFront

**Sprint numbering:** Daymark Sprint 1 = bootstrap (done). Legacy docs referencing Sprint 110–190 or pivot-draft 191–196 are **AtlasFront platform-era background** — not Daymark sprint order.

---

## 3. Current Daymark product state

### Works today

| Step | Route / capability |
| ---- | ------------------ |
| Sign in | `/sign-in` (Google / Auth.js) |
| Site list | `/app` |
| Create site | `/app/sites/new` — assigns `Site.slug` |
| Edit + save draft | `/app/sites/[siteId]/editor` |
| Publish snapshot | Editor control + `POST /api/sites/[siteId]/publish` |
| Private preview | `/app/sites/[siteId]/published-preview` |
| Dev scaffolds | `/platform/editor`, `/platform/schema-demo` |

### Not built

- Public tenant routes: `/sites/[siteSlug]`, `/sites/[siteSlug]/[pageSlug]`
- Public site shell (anonymous, no owner banner)
- Daymark **product** marketing site (distinct from inherited `/`)
- Template selection persistence / gallery backend
- Dashboard site status badges on `/app`
- Contact delivery (501 stub)
- “Site is live on the internet” UX

### Inherited marketing problem

Current homepage content (`src/content/pages/home.content.ts`) positions **AtlasFront** (“A modular frontend framework…”). Navigation and `/about`, `/services`, `/recipes` remain **framework reference** routes. These must not be mistaken for the future Daymark product surface.

---

## 4. Three-surface model

| Surface | Audience | Purpose | Today | Target |
| ------- | -------- | ------- | ----- | ------ |
| **Product website** | Prospects | Explain Daymark; honest CTAs to sign in / start | AtlasFront framework demo at `/` | Daymark marketing shell at `/` (+ optional `/features`, pricing placeholder) |
| **Builder (`/app`)** | Signed-in owners | Create, edit, save, publish, private preview | Functional; feels internal | Clearer status labels; no dashboard redesign yet |
| **Tenant sites** | Customer’s visitors | View published snapshot | **Missing** | `/sites/[siteSlug]` per [`public-route-model-planning.md`](public-route-model-planning.md) |

**Do not conflate** AtlasFront port-3000 framework demo with Daymark product marketing.

---

## 5. Product website surface plan (Track A)

### Target customer (v1)

Small business owners and solo operators who want a credible website without hiring a developer—**not** framework contributors or agency devs evaluating AtlasFront.

### Homepage purpose

Answer in one screen: **What is Daymark? Why should I trust it? What do I do next?**

### Primary CTA (v1)

**Sign in with Google** → `/sign-in` → `/app` (real today).

Label examples: **Get started**, **Sign in to build**, **Start your site**.

### Secondary CTA (v1)

**See how it works** — anchor scroll or `/features` placeholder explaining sign-in → create → edit → publish → preview (honest about private preview until public routes ship).

Optional later: **View example sites** — static screenshots or `/recipes`-style teasers **only if** copy says “style inspiration” not “pick a template.”

### Allowed homepage sections (Sprint 3 scope)

| Section | Content rule |
| ------- | ------------ |
| Hero | Daymark value prop; primary CTA to `/sign-in` |
| How it works | 4–5 steps; mark public view as “coming after publish” until Sprint 4+ |
| Features | Only what exists: editor, drafts, publish snapshot, private preview |
| Templates teaser | **Static** cards; “Templates coming later” — no selection persistence |
| Pricing | Placeholder: “Plans coming later” — no payment UI |
| Footer | Honest links; contact may note delivery not configured |

### Forbidden claims (until supported)

See §9. No “your site is live,” marketplace templates, billing, AI builder, custom domains, or working contact submission.

### Pages — v1 IA proposal

| Route | Sprint | Notes |
| ----- | ------ | ----- |
| `/` | Sprint 3 | Product homepage — **replace** framework hero |
| `/features` | Sprint 3 or 6 | Optional; can be homepage sections only in v1 |
| `/pricing` | Sprint 6+ | Placeholder page OK |
| `/templates` | Sprint 6+ | Static teaser only until backend exists |
| `/sign-in` | Exists | Keep |
| `/about`, `/services`, `/recipes`, … | **Defer repositioning** | Framework reference; remove from product nav in Sprint 3 shell or leave unlinked |

**Sprint 3 should not** repurpose every legacy marketing route—focus on `/` + product layout shell + honest nav.

### Visual direction (mood only — not a design system)

Premium, clear, modern, approachable. Reuse `@atlasfront/core` tokens and layout primitives (`Container`, `Section`, `HeroSection`) where possible—**new product chrome**, not a second design language. Final visual identity remains **UNDECIDED**.

---

## 6. Signed-in builder journey plan (Track A polish, later sprints)

### Vertical slice (success criterion)

```txt
sign in → create site → edit → save draft → publish snapshot → private preview → public view → understand status
```

Steps 1–6 work. Step 7 requires Sprint 4+. Step 8 (status clarity) is partial.

### Understandable today

- Save draft / dirty guard / unsaved navigation warning
- Publish snapshot with validation errors surfaced
- Private preview link after publish
- Honest “Published snapshot created” messaging

### Still feels developer/internal

| Area | Issue | Near-term fix (no full redesign) |
| ---- | ----- | ------------------------------ |
| `/app` site list | Minimal cards; no published/draft badges | Defer badges per publish-ui planning; optional Sprint 5 QA note |
| URLs | `siteId` UUIDs in editor/preview | Acceptable for owners; public slug is visitor-facing (Sprint 4) |
| `/app/sites/new` | Instant create, no business type | Defer onboarding wizard (Sprint 7+ planning) |
| Editor chrome | Functional, not marketing-polished | Out of Sprint 3 scope |
| Post-publish | No public URL to copy | Sprint 4 unlocks; until then keep private preview only |

**Sprint 2 does not** scope dashboard redesign or onboarding wizard.

---

## 7. Public route strategy alignment (Track B)

### Confirmed from existing planning

[`public-route-model-planning.md`](public-route-model-planning.md) remains the engine blueprint:

```txt
/sites/[siteSlug]              → home (snapshot home page)
/sites/[siteSlug]/[pageSlug]   → non-home pages
```

| Rule | Detail |
| ---- | ------ |
| Data source | Latest `PublishedSnapshot` only — never `PageDraft` |
| Availability | `Site.status = PUBLISHED` + valid snapshot — else **404** |
| Rendering | `parsePublishedSnapshotPayloadJson` + `SchemaPageRenderer` |
| Shell | New **public site shell** — no owner banner (distinct from owner preview) |
| Owner preview | **Keep** `/app/sites/[siteId]/published-preview` by `siteId` |
| `Site.slug` | **Shipped** — generated at create |

### Repo ownership

| Concern | Owner |
| ------- | ----- |
| Route files `src/app/sites/[siteSlug]/...` | **Daymark** |
| Snapshot resolver, public shell, 404 rules | **Daymark** `src/platform/publishing/` |
| `SchemaPageRenderer`, section components | **Reuse** Daymark `src/platform/rendering/`; presentational sections from `@atlasfront/core` where applicable |
| Tenant routing in framework package | **No** — not a framework concern |

### Cross-repo concerns

- If public shell needs new **generic** layout primitives, add to `@atlasfront/core` in a **future AtlasFront sprint**, then consume from Daymark.
- Sprint 4 should **prefer Daymark-local** `PublicSiteShell` wrapping existing renderers before expanding framework surface.
- No AtlasFront edits required for Sprint 3 or Sprint 4 unless boundary issue discovered during implementation.

### Marketing ↔ public route relationship

After Sprint 4, product website may add honest copy: “Published sites are available at `/sites/your-slug`” in help/docs—not before routes are verified (Sprint 5+ review).

Publish UI copy transition (“live on the internet”) waits until **public route review** passes (proposed Daymark Sprint 8).

---

## 8. Real vs placeholder matrix

| Capability | Status today | Product website | Builder `/app` | Notes |
| ---------- | ------------- | --------------- | -------------- | ----- |
| Sign in (Google) | **Real** | CTA → `/sign-in` | Entry | |
| Create site | **Real** | CTA after sign-in | `/app/sites/new` | |
| Edit content | **Real** | Describe only | Editor | Hero/page-hero today |
| Save draft | **Real** | Describe only | Editor | |
| Publish snapshot | **Real** | Describe only | Editor | |
| Private preview | **Real** | Describe only | Link after publish | |
| Public route | **Not built** | “Coming soon” OK | No public URL field yet | Sprint 4 |
| Templates (selectable) | **Not built** | Static teaser only | N/A | Sprint 7+ planning |
| Pricing / billing | **Not built** | Placeholder page OK | N/A | Gated |
| Contact form delivery | **501 stub** | Must not claim “message sent” | N/A | |
| Custom domains | **Not built** | Forbidden claim | N/A | Gated |
| SEO automation | **Not built** | Forbidden claim | N/A | Defer |
| AI assistant | **Not built** | Forbidden claim | N/A | Gated |
| Team accounts | **Not built** | Forbidden claim | N/A | Gated |
| Dashboard status badges | **Deferred** | N/A | Internal only | publish-ui planning |

---

## 9. Honesty / copy guardrails

### Allowed (product + builder)

```txt
Create your site · Edit your draft · Save draft · Publish snapshot
Private preview · Published snapshot created
Sign in with Google · Get started
Public routes planned / coming soon
Templates coming later · Plans coming later
Contact delivery not configured (where relevant)
```

### Forbidden until supported

```txt
Your site is live · Go live · Launch site · Public URL (as available feature)
Share your site (with the world) · Accept payments · Send messages (contact)
AI builds your site · Marketplace templates · Custom domain ready · SEO automated
```

### State meanings (carry in all tracks)

| State | Meaning |
| ----- | ------- |
| `PublishedSnapshot` row | Frozen bundle exists — **not** “on the internet” |
| `Site.status = PUBLISHED` | At least one publish succeeded — **not** publicly reachable until routes exist |
| Owner preview | Authenticated, private |
| Public route | Anonymous, slug-based — **Sprint 4+** |

---

## 10. Track A/B sequencing and near-term roadmap

### Operating rules

- **Parallel planning** (A+B) OK — Sprint 2
- **One primary risky implementation track** per sprint
- Alternate A/B after planning unless user reprioritizes

### Recommended order: Sprint 3 = Track A, Sprint 4 = Track B

**Rationale (Option A):**

1. **Low coupling** — Product homepage is static content + layout; does not fake engine features.
2. **Customer lens sooner** — Landing page tests positioning before engine sprint complexity.
3. **Risk isolation** — Public routes touch auth boundaries, 404 rules, and snapshot resolver—deserve focused sprint.
4. **Vertical slice** — Still completes at Sprint 5 review after Sprint 4; only ~one sprint later than engine-first.

**Option B (public routes first)** remains valid if user prioritizes engine doorway; would swap Sprint 3 and 4 scopes only.

### Proposed sprints

| Sprint | Track | Type | Title |
| ------ | ----- | ---- | ----- |
| **2** | A+B | planning | Product Surface + Public Route Strategy Planning — **done (this doc)** |
| **3** | A | implementation | Product Website Shell |
| **4** | B | scaffold | Public Route Scaffold |
| **5** | Review | review | Customer Journey QA |
| **6** | A | implementation | Product Website Polish |
| **7** | A+B | planning | Builder Entry Flow Planning |
| **8** | B+Review | review/plan | Public Route Review + publish copy transition |

---

## 11. Sprint 3 proposed scope (Track A — next implementation)

**In:**

- Product layout shell (header/footer/nav for Daymark product—not framework demo)
- Replace `/` with Daymark product homepage (hero, how-it-works, features, honest CTAs)
- Content in `src/content/` for product copy (Daymark-specific)
- Primary CTA → `/sign-in`; secondary → how-it-works section
- Remove or de-emphasize framework “AtlasFront” positioning on `/`

**Out:**

- Public routes, Prisma changes, publish UI changes
- Template persistence, billing, onboarding wizard
- Repurposing all legacy routes (`/recipes`, etc.) in one sprint

**Definition of done:** `/` reads as Daymark product; gates green; copy audit passes §9.

---

## 12. Sprint 4 proposed scope (Track B)

**In:**

- `src/app/sites/[siteSlug]/page.tsx` and `[pageSlug]/page.tsx` per existing public route plan
- Public resolver + `PublicSiteShell` (no owner banner)
- 404 when unpublished or missing snapshot
- Reuse `SchemaPageRenderer` + snapshot parsers

**Out:**

- Publish UI “live” copy; custom domains; sitemap for tenants
- Marketing homepage changes (unless copy fix only)

**Definition of done:** Anonymous visitor can view published site by slug; unpublished → 404; gates green.

---

## 13. Documentation conventions (confirmed Sprint 2)

| Artifact | Pattern | Example |
| -------- | ------- | ------- |
| Durable planning | `docs/<topic>-planning.md` | `product-surface-public-route-strategy-planning.md` |
| Planning evidence | `docs/sprint-<NNN>-<slug>-report.md` | `sprint-002-product-surface-public-route-strategy-planning-report.md` |
| Implementation/review evidence | `docs/sprint-<NNN>-<slug>-report.md` | `sprint-003-product-website-shell-report.md` |
| Report template (blank) | `docs/daymark-sprint-report-template.md` | Format A (planning) and Format B (implementation) |

`<NNN>` = 3-digit Daymark sprint number.

**Do not recreate** `docs/contributor-handoff.md`.

---

## 14. Explicit deferrals

Unchanged from pivot reconciliation and [`gated-work-registry.md`](gated-work-registry.md):

Full drag-and-drop builder · template marketplace · billing/payments · functional onboarding wizard · full dashboard redesign · advanced style controls · custom domains · SEO automation · team accounts · AI assistant · contact provider · publish UI “live” copy until public route review.

---

## 15. Recommended next sprint

**Daymark Sprint 5 — Customer Journey QA**

- **Track:** Review
- **Type:** review
- **Repo:** `F:\Frameworks\Daymark`
- **Purpose:** Full vertical slice after Sprint 4 public routes — sign-in through public view; copy audit including product homepage public-route step.

**Shipped (reference):** Sprint 3 — [`sprint-003-product-website-shell-report.md`](sprint-003-product-website-shell-report.md); Sprint 4 — [`sprint-004-public-route-scaffold-report.md`](sprint-004-public-route-scaffold-report.md).
