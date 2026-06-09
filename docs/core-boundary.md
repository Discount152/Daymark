# AtlasFront Core boundary

Defines what belongs to **reusable AtlasFront architecture** versus the **starter/reference website** and **client-specific** customization.

Related: [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`core-api.md`](core-api.md), [`feature-module-contract.md`](feature-module-contract.md), [`framework-vs-starter.md`](framework-vs-starter.md), [`customization-map.md`](customization-map.md), [`content-architecture.md`](content-architecture.md), [`architecture.md`](architecture.md).

---

## 1. Purpose

AtlasFront is a **reusable website framework/library**—not a finished client website.

This document clarifies boundaries so:

- Core improvements benefit every future project
- Client forks customize content/config without editing framework code
- Feature modules stay reusable and content-agnostic
- The starter site remains a **reference implementation**, not the product

Sprint 011 established this doc and moved visible starter copy out of route files into `src/content/`.

Sprint 012 added [`core-api.md`](core-api.md) (Core consumption reference) and [`feature-module-contract.md`](feature-module-contract.md) (module shape, maturity, import rules). Future package split: [`package-extraction-notes.md`](package-extraction-notes.md)—not implemented.

Sprint 013 decoupled homepage section props from `home.content.ts` types—sections define generic contracts; routes pass values. See section stability tiers in [`core-api.md`](core-api.md).

Sprint 014 added [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`framework-backlog.md`](framework-backlog.md)—starter site is frozen for polish; Core is the product.

Sprint 015 added [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md) and [`module-maturity-checklist.md`](module-maturity-checklist.md)—formal maturity pass on all six feature modules; module improvements driven by reuse, not demo polish.

Sprint 017 added [`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md), and [`implementation-rules.md`](implementation-rules.md)—governance for Core vs module vs starter vs client work.

Sprint 018 decoupled `SiteHeader` / `SiteFooter` from direct `@/config/` imports—root `layout.tsx` injects nav/footer/site props. See layout stability in [`core-api.md`](core-api.md) §4.

Sprint 112 added **`src/platform/`** — schema types, render registry, and `SchemaPageRenderer` for future self-service publishing. Sprint 113 expanded registry types (CTA, FAQ/testimonials previews) and `presentation` wrappers via `SchemaSectionShell`. Sprint 114 added **`src/platform/builder/`** — field metadata for future editor UI, paired to render types by shared `type` (no editor implementation). Sprint 115 added **`src/platform/schema/defaults/`** — static `PageSchema` seed patterns for future wizard/onboarding (not persistence). Sprint 116 refined **`SiteSchema`** in `site-schema.ts` and `basic-business-site` page collection seeds (not routing or publish). Sprint 117 added read-only **`?page=`** preview on `/platform/schema-demo` (not generated routes or editor). Sprint 118 added **`SchemaPreviewShell`** — read-only site chrome around schema-rendered pages (not dashboard or publish). Sprint 119 reviewed alignment across render registry, prop parsers, builder metadata, and seeds (`auditPlatformModuleAlignment`). Sprint 120 added a read-only **builder panel model** (`src/platform/builder/panel/`) derived from metadata for `/platform/schema-demo` — grouped field paths and control types as text only, not inputs or save behavior. Sprint 121 (docs only) set the **foundation cutline**: layout zones before editor/demo polish. Sprint 122 added **layout zone / container schema** (`layout-schema.ts`, `layout-helpers.ts`, optional `PageSchema.layout`) with implicit main-zone compatibility for flat `sections[]`. Sprint 123 refined **layout-aware read-only rendering** (`schema-layout-shell.tsx`, `layout-integrity.ts`). Sprint 124 added **placement rules** (`layout-placement-rules.ts`, `layout-placement-audit.ts`). Sprint 125 added **responsive constraint defaults** (`layout-responsive-rules.ts`, `layout-responsive-audit.ts`). Sprint 126 concluded **layout foundation** is ready for editor planning. Sprint 127 defined **editor shell** boundaries; Sprint 128 shipped read-only `/platform/editor` (`ReadOnlyEditorShell`, seed preview, read-only panel models) separate from `/platform/schema-demo` dev scaffold; preview via `SchemaPageRenderer`, panels via read-only panel model; no auth/persistence/DnD yet. Sprint 129 (docs only) planned **page selection** (`?page=` retained), **section selection** (tree + `?section=` later), and **read-only layout tree** in left rail. Sprint 130 shipped **`EditorLayoutTree`** on `/platform/editor` (`getEditorLayoutTree`, layout helpers + audit badges). Sprint 131 (docs only) planned read-only **`?section=`** selection. Sprint 132 shipped URL-driven section selection on `/platform/editor` (`resolveEditorSectionSelection`, tree section links, panel highlight). Sprint 133 (docs only) reviewed alignment. Sprint 134 added `SchemaPreviewShell.showPageNav` — editor hides preview page nav; left tree owns page navigation; schema-demo unchanged. Sprint 135 aligned editor builder panels with layout traversal via `getOrderedPageSections` (`sectionOrder="layout"` on `/platform/editor`; schema-demo keeps flat order). Sprint 136 (docs only) planned **read-only selected preview feedback**. Sprint 137 shipped passive ring/label on `SchemaSectionShell` via editor-only `selectedSectionId` on `SchemaPageRenderer` (`data-schema-section-id`; schema-demo unchanged). Sprint 138 (docs only) planned **first editable hero panel** — isolated client draft, no save/persistence (not implemented). Platform code **reuses** Core and feature components; it does not replace Core or starter static routes. Sprints 139–141 shipped local editable hero/page-hero draft on `/platform/editor` (no save). Sprints 142–149 (docs only) planned persistence, auth, data model, save boundary, database/storage strategy ([`database-storage-strategy-planning.md`](database-storage-strategy-planning.md)), and schema architecture ([`database-schema-architecture-planning.md`](database-schema-architecture-planning.md)). Sprint 150 added **`prisma/schema.prisma`** and Prisma packages ([`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md)); Sprint 151 applied **initial migration** ([`prisma-migration-environment-setup-report.md`](prisma-migration-environment-setup-report.md)); Sprint 152 added **Auth.js foundation** (`auth.ts`, `/api/auth/[...nextauth]`, Prisma adapter — [`auth-foundation-scaffold-report.md`](auth-foundation-scaffold-report.md)) — no providers, no route protection, no save API yet. Sprint 153 **reviewed** auth foundation and route boundaries ([`auth-foundation-review-route-boundary.md`](auth-foundation-review-route-boundary.md)) — confirmed healthy scope. Sprint 154 **planned** first provider — **Google OAuth** ([`first-auth-provider-planning.md`](first-auth-provider-planning.md)); Sprint 155 **implemented** Google in `auth.ts` ([`google-auth-provider-scaffold-report.md`](google-auth-provider-scaffold-report.md)); Sprint 156 **runtime-verified** session/sign-in with Postgres ([`google-auth-runtime-verification-report.md`](google-auth-runtime-verification-report.md)); Sprint 157 **setup repair** re-confirmed full OAuth blocked on missing Google env ([`google-auth-runtime-setup-repair-report.md`](google-auth-runtime-setup-repair-report.md)); Sprint 158 **verified** Google sign-in and auth-only DB boundary ([`auth-provider-review-sign-in-boundary-report.md`](auth-provider-review-sign-in-boundary-report.md)); Sprint 159 **planned** auth entry UI ([`auth-entry-ui-planning.md`](auth-entry-ui-planning.md)); Sprint 160 **shipped** minimal `/sign-in` ([`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md)) — temporary Atlas umbrella copy; `pages.signIn` configured; no nav links, route protection, or save API yet; Sprint 161 **planned** auth entry route review ([`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md)); Sprint 162 **planned** persisted editor route architecture ([`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md)); Sprint 163 **shipped** minimal `/app` landing ([`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md)) — protected signed-in entry, no Site/PageDraft reads. Sprint 164 **planned** first-site onboarding ([`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md)) — `/app/sites/new`, template copy, transactional create; no implementation. Sprint 165 **shipped** persisted editor read-only route ([`persisted-editor-route-read-only-scaffold-report.md`](persisted-editor-route-read-only-scaffold-report.md)) — `/app/sites/[siteId]/editor` loads owned Site + PageDraft; no save. Sprint 166 **shipped** first-site onboarding ([`first-site-onboarding-scaffold-report.md`](first-site-onboarding-scaffold-report.md)) — `/app/sites/new` creates Site + PageDraft via `$transaction`; no save API. Sprint 167 **shipped** app site list ([`app-site-list-scaffold-report.md`](app-site-list-scaffold-report.md)) — `/app` queries owned Site rows and links to persisted editor; no dashboard. Sprint 168 **planned** draft save API ([`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md)) — `PUT` PageDraft update contract. Sprint 169 **shipped** draft save API scaffold ([`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md)) — `PUT /api/sites/[siteId]/pages/[pageId]/draft` with auth/ownership + PageDraft update. Sprint 170 **shipped** editor save UI scaffold ([`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md)) — Save draft UI, dirty state, and PUT `fetch` on persisted editor `/app/sites/[siteId]/editor` only; `/platform/editor` and `/platform/schema-demo` unchanged; no autosave or publish. Sprint 171 **reviewed** editor save flow and boundaries ([`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md)) — docs-only; full browser loop verified (edit → save → refresh persists); save flow healthy enough to build on; no source changes. Sprint 172 **planned** unsaved navigation warning ([`unsaved-navigation-warning-planning.md`](unsaved-navigation-warning-planning.md)) — docs-only; v1 tree-link intercept + Save/Discard/Stay dialog design. Sprint 173 **shipped** unsaved navigation warning scaffold ([`unsaved-navigation-warning-scaffold-report.md`](unsaved-navigation-warning-scaffold-report.md)) — `GuardedEditorLink`, `UnsavedChangesDialog`, and `saveDraft()` on persisted editor when `saveTarget && isDirty`; defers `beforeunload`, sign-out intercept, autosave, and publish; `/platform/editor` unchanged. Sprint 174 **reviewed** combined save + navigation safety ([`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md)) — docs-only; verdict healthy enough to build on; failed save during navigation verified safe; no source changes. Sprint 175 **planned** publish architecture ([`publish-architecture-planning.md`](publish-architecture-planning.md)) — docs-only; site-level `PublishedSnapshot` blueprint; save ≠ publish. Sprint 176 **shipped** `PublishedSnapshot` Prisma model, migration, and `src/platform/publishing/` typed helpers ([`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md)) — storage scaffold only; no publish API, button, routes, or snapshot rows written. Sprint 177 **planned** publish validation architecture ([`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md)) — docs-only; draft save vs publish validation boundary. Sprint 178 **shipped** pure publish validation scaffold at `src/platform/publishing/validation/` ([`publish-validation-scaffold-report.md`](publish-validation-scaffold-report.md)) — `validatePublishReadiness()` only. Sprint 179 **planned** publish API architecture ([`publish-api-architecture-planning.md`](publish-api-architecture-planning.md)). Sprint 180 **shipped** `POST /api/sites/[siteId]/publish` ([`publish-api-scaffold-report.md`](publish-api-scaffold-report.md)) — owner-only; `validatePublishReadiness()` + transactional `PublishedSnapshot` write; no publish UI, preview, or public routes. Sprint 180A **fixed** post-audit publish payload/orphan handling (`7015e0e`). Sprint 181 **reviewed** publish API ([`publish-api-review-report.md`](publish-api-review-report.md)) — docs-only; auth/422/transaction/orphan behavior verified; healthy enough to build on; no publish UI, preview, or public routes. Sprint 182 **shipped** publish validation test harness ([`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md)) — Vitest + 11 `validatePublishReadiness()` unit tests; route HTTP tests deferred; no publish UI, preview, or public routes. Sprint 183 **planned** owner published preview ([`owner-published-preview-planning.md`](owner-published-preview-planning.md)) — docs-only; `/app/sites/[siteId]/published-preview` blueprint. Sprint 184 **shipped** owner published preview scaffold ([`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md)) — authenticated route renders latest `PublishedSnapshot` via `SchemaPageRenderer` + `OwnerPublishedPreviewShell`; no publish UI, public routes, or `Site.slug`. Sprint 185 **reviewed** the route ([`owner-published-preview-review-report.md`](owner-published-preview-review-report.md)) — snapshot-only rendering and private-copy boundaries verified; healthy enough to build on. Sprint 186 **planned** publish UI ([`publish-ui-planning.md`](publish-ui-planning.md)). Sprint 187–188 **shipped and reviewed** publish UI. Sprint 189 **planned** public routes ([`public-route-model-planning.md`](public-route-model-planning.md)). Sprint 190 **shipped** `Site.slug` ([`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md)) — public `/sites` routes still **not implemented**. **Daymark** = placeholder self-service builder product name (docs context only). Evidence: platform sprint reports 112–190 under `docs/`.

---

## 2. AtlasFront Core

**Core** is the generic foundation shared across all AtlasFront-based sites.

| Area | Role |
| ---- | ---- |
| `src/components/ui/` | Form and UI primitives (`Button`, `Card`, `Input`, …) |
| `src/components/layout/` | **`Container`, `Section`** (Core-stable) + **`SiteHeader`, `SiteFooter`** (config-coupled layout; props from root layout) |
| `src/components/sections/` | Composable marketing blocks (`PageHeroSection`, `MarketingCtaSection`, …) |
| `src/lib/` | Shared helpers (`cn`, `buildPageMetadata`, `getCanonicalUrl`) |
| `src/styles/` | Semantic tokens, `@theme`, global CSS variables |
| `src/app/sitemap.ts` | Sitemap generation from config + services |
| `src/app/robots.ts` | Robots.txt generation from public URL |
| `src/app/api/contact/route.ts` | Contact **delivery contract** (501 stub today) |

Core must stay **generic**. No client business names, no one-off marketing copy, no client-specific assets.

---

## 3. Feature modules

**Feature modules** are reusable business-area systems. They provide types, data getters, and feature UI—not authored client copy.

| Module | Path | Provides |
| ------ | ---- | -------- |
| Services | `src/features/services/` | `Service` type, `getServices()`, `getServiceBySlug()` |
| Gallery | `src/features/gallery/` | `GalleryItem` type, `getGalleryItems()` |
| FAQ | `src/features/faq/` | `Faq` type, `getFaqs()` |
| Testimonials | `src/features/testimonials/` | `Testimonial` type, `getTestimonials()` |
| Team | `src/features/team/` | `TeamMember` type, `getTeamMembers()` |
| Contact | `src/features/contact/` | `ContactForm`, validation, POST wiring |

Feature modules **read from** `src/content/` via thin data helpers. They may gain CMS adapters later; they should not embed client strings.

---

## 4. Starter / reference website

The **starter** is the working demo that proves Core + feature modules compose into a real marketing site.

| Area | Role |
| ---- | ---- |
| `src/app/*/page.tsx` | Route composition—wire Core, features, and content |
| `src/app/page.tsx` | Homepage composition |
| Default content in `src/content/` | Demo copy for the reference business |
| Default config in `src/config/` | Demo identity, nav, SEO |

Routes should **compose** content and features. Visible client-facing copy belongs in `src/content/`, not hardcoded in route files.

**Acceptable in routes:** layout structure, feature wiring, metadata calls, breadcrumbs, technical fallbacks, 404 behavior.

**Not acceptable in routes:** client marketing copy, demo disclaimers, per-service body text, business-specific CTAs (use content modules).

Sprint 011 moved about eyebrow, service `detailBody`, and testimonials disclaimer into content.

---

## 5. Client-specific content / config

On a **forked client project**, these are the primary customization surfaces:

| Area | Examples |
| ---- | -------- |
| `src/content/` | Page copy, services, team, testimonials, legal placeholders |
| `src/config/` | `site.config.ts`, navigation, footer, SEO, features |
| `public/` | Logos, favicon, gallery images, OG assets |
| `.env.local` | `NEXT_PUBLIC_SITE_URL`, future provider secrets |

Client forks should **not** need route file edits for standard marketing copy changes.

---

## 6. Future modules (not Core today)

Correctly deferred—documented, not implemented:

| Module | Why deferred |
| ------ | ------------ |
| Real contact delivery | Provider choice, secrets, spam handling |
| CMS | Non-developer editing |
| Admin / backoffice | Enterprise scope |
| Auth / client portal | Not marketing-starter scope |
| Ecommerce / booking | Integration complexity |
| Analytics | Vendor + consent |
| Dashboard | Out of starter scope |
| AI automation / maintenance | Phase 3–4 |
| Package extraction / monorepo | Phase 2+ architecture |
| CLI generator | After manual repeatability is proven |

---

## 7. Decision rule

> **If a change benefits every future AtlasFront project**, it may belong in **Core** or a **feature module**.
>
> **If a change belongs to one business/client**, it belongs in **content**, **config**, or **public assets**.
>
> **If a change represents a reusable business capability** (services list, FAQ accordion, contact form contract), it belongs in a **feature module**—reading from content, not owning copy.
>
> **If a change only proves the starter works** (demo copy, placeholder legal, reference CTAs), it belongs in the **starter/reference layer** (`src/content/`, default config)—not in Core components.

When in doubt: **can a client fork change this without editing `src/components/` or `src/features/`?** If yes, it probably belongs in content/config.

---

## Known current limitations (accurate)

- Contact form returns **501** `CONTACT_DELIVERY_NOT_CONFIGURED`—no email delivery
- Gallery uses **placeholder regions**—no real image `src` pattern yet
- Legal pages are **placeholder** copy—not counsel-approved
- No default client **favicon/OG** assets in `public/`
- Some route **hero eyebrows** (e.g. “Modules”, “People”) remain generic section labels in route files—acceptable; move to content if a client needs to change them

---

*Boundary doc version: Sprint 011.*
