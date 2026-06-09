# Public usage matrix

Practical guide: what AtlasFront developers can **safely reuse**, **customize**, or **must not treat as shipped** in client projects today.

Related: [`core-api-public-usage-sync-report.md`](core-api-public-usage-sync-report.md), [`core-api-stability-review.md`](core-api-stability-review.md), [`core-api.md`](core-api.md), [`customization-map.md`](customization-map.md), [`homepage-template-strategy.md`](homepage-template-strategy.md), [`layout-composition-roadmap.md`](layout-composition-roadmap.md), [`recipe-variant-strategy.md`](recipe-variant-strategy.md), [`feature-module-contract.md`](feature-module-contract.md).

---

## How to read this matrix

- This is **not** a published package API guarantee or semver contract.
- It is the **current internal/public usage guide** for safe reuse while AtlasFront matures.
- **Classification** matches [`core-api-stability-review.md`](core-api-stability-review.md).
- When in doubt, prefer content/config edits over Core code edits ([`core-boundary.md`](core-boundary.md)).

**Safe To Use values:**

| Value | Meaning |
| ----- | ------- |
| **Yes** | Safe for client sites; stable Core |
| **Yes, with config** | Reusable; customize via `src/config/` or layout injection |
| **Yes, feature-owned** | Use via feature module; customize content/helpers |
| **Use carefully** | Evolving API or starter-coupled; review before fork |
| **Starter/reference only** | Demo/reference site; do not treat as Core package API |
| **No, future-only** | Not implemented |

---

## Matrix

| API / Area | Owner | Classification | Safe To Use In Client Sites? | Customization Method | Notes |
| ---------- | ----- | -------------- | -------------------------- | -------------------- | ----- |
| `Button` | Core UI | Stable Core | Yes | props | Link mode via `href` |
| `Card` | Core UI | Stable Core | Yes | props | |
| `Badge` | Core UI | Stable Core | Yes | props | |
| `Label` | Core UI | Stable Core | Yes | props | |
| `Input` | Core UI | Stable Core | Yes | props | |
| `Textarea` | Core UI | Stable Core | Yes | props | |
| `FormMessage` | Core UI | Stable Core | Yes | props | |
| `Container` | Core layout | Stable Core | Yes | props | Core-stable primitive |
| `Section` | Core layout | Stable Core | Yes | props | Core-stable primitive |
| `SiteHeader` | Core layout | Config-Coupled Reusable | Yes, with config | config injection | Props from `layout.tsx`; not a pure primitive |
| `SiteFooter` | Core layout | Config-Coupled Reusable | Yes, with config | config injection | Props from `layout.tsx`; not a pure primitive |
| `PageHeroSection` | Core sections | Stable Core | Yes | props | Pass copy from content |
| `MarketingCtaSection` | Core sections | Stable Core | Yes | props | |
| `HeroSection` | Core sections | Stable Core | Yes | props | |
| `PrinciplesSection` | Core sections | Stable Core | Yes | props | |
| `NextStepsSection` | Core sections | Stable Core | Yes | props | |
| `PlannedModulesSection` | Core sections | Starter/Reference-Specific | Starter/reference only | props + route wiring | Roadmap demo section — **not for default client homepage** |
| Starter marketing routes (`/`, `/about`, `/services`, …) | App routes | Starter/Reference routes | Starter/reference only | content + config | Nine static sitemap paths + `/services/[slug]`; not recipe previews |
| `ServiceBusinessHomepage` | Client recipe | Evolving client recipe | Yes, with content customization | props + `service-business-home.content.ts` | Optional slots via content omission (Sprint 031); not stable package API |
| `StudioPortfolioHomepage` | Client recipe | Evolving client recipe | Yes, with content customization | props + `studio-portfolio-home.content.ts` | Optional slots via content omission (Sprint 035); portfolio-led rhythm; not stable package API |
| `LocalBusinessHomepage` | Client recipe | Evolving client recipe | Yes, with content customization | props + `local-business-home.content.ts` | Optional slots via content omission (Sprint 036); location/contact-forward rhythm; not stable package API |
| `ProductBrandHomepage` | Client recipe | Evolving client recipe | Yes, with content customization | props + `product-brand-home.content.ts` | Optional slots via content omission (Sprint 038); product/category/brand-story rhythm; **not ecommerce**; not stable package API |
| `LandingPageHomepage` | Client recipe | Evolving client recipe | Yes, with content customization | props + `landing-page-home.content.ts` | Optional slots via content omission (Sprint 039); single-offer conversion rhythm; **not marketing automation**; not stable package API |
| `PersonalBrandHomepage` | Client recipe | Evolving client recipe | Yes, with content customization | props + `personal-brand-home.content.ts` | Optional slots via content omission (Sprint 040); individual/personality-led rhythm; **not blog/newsletter/booking**; not stable package API |
| `PageSchema` / `PageSectionSchema` | Platform schema | Evolving platform scaffold | No — internal/platform path | `src/platform/schema/` | Sprint 112 scaffold; not stable package API |
| `SchemaPageRenderer` | Platform rendering | Evolving platform scaffold | No — internal/platform path | pass `PageSchema` | Renders via registry; not editor preview |
| Render registry (`hero`, `page-hero`, `marketing-cta`, `faq-preview`, `testimonials-preview`) | Platform registry | Evolving platform scaffold | No — extend in platform sprints | register in `render-registry.tsx` | Maps schema `type` to Core/feature sections |
| `SectionPresentation` / `SchemaSectionShell` | Platform rendering | Evolving platform scaffold | No | `presentation` on `PageSectionSchema` | Spacing/tone wrapper only — not layout engine |
| `BuilderModuleMetadata` / builder registry | Platform builder metadata | Evolving platform scaffold | No | `src/platform/builder/` | Field/control metadata for future editor — not form engine or UI |
| `getPlatformModuleDescriptor` | Platform pairing | Evolving platform scaffold | No | shared section `type` | Joins render + builder metadata — no runtime editor |
| `PageSchemaDefault` / page defaults | Platform schema seeds | Evolving platform scaffold | No | `src/platform/schema/defaults/` | Static wizard seeds — not persistence or recipe switching |
| `listPageSchemaDefaults` / `getPageSchemaDefault` | Platform schema seeds | Evolving platform scaffold | No | default `id` string | Lookup static page seeds only |
| `SiteSchema` / `SiteNavigationItem` / `SiteMetadata` | Platform site schema | Evolving platform scaffold | No | `site-schema.ts` | Multi-page collection — not tenants or publish |
| `SiteSchemaDefault` / site defaults | Platform site seeds | Evolving platform scaffold | No | `src/platform/schema/defaults/` | Groups page defaults — nav hrefs are seed hints only |
| `listSiteSchemaDefaults` / `getSiteSchemaDefault` | Platform site seeds | Evolving platform scaffold | No | e.g. `basic-business-site` | Static site lookup — not persistence |
| `resolveSchemaDemoPagePreview` / `?page=` demo nav | Platform demo preview | Evolving platform scaffold | No | `/platform/schema-demo?page=…` | Read-only seed page ids — not site route generation |
| `SchemaPreviewShell` | Platform preview chrome | Evolving platform scaffold | No | wraps `SchemaPageRenderer` on schema demo | Read-only site frame — not builder or publish layout |
| `auditPlatformModuleAlignment` | Platform alignment | Evolving platform scaffold | No | `platform-module-alignment.ts` | Dev check — render vs builder vs default section types |
| `BuilderPanelModel` / `createBuilderPanelModel` | Platform builder panel model | Evolving platform scaffold | No | `src/platform/builder/panel/` | Read-only grouping from metadata on schema demo — not inputs, state, or save |
| Layout zone / container schema | Platform layout foundation | Evolving platform scaffold | No | `src/platform/schema/layout-schema.ts`, `layout-helpers.ts` | Optional `page.layout`; implicit main zone when absent; not DnD or layout engine |
| `getPageLayoutZones` / `getOrderedPageSections` | Platform layout helpers | Evolving platform scaffold | No | `layout-helpers.ts` | Compatibility bridge from flat sections to zone traversal |
| `auditPageLayoutStructure` / `getPageLayoutSummary` | Platform layout integrity | Evolving platform scaffold | No | `layout-integrity.ts` | Dev/demo warnings — does not block render |
| `SchemaLayoutZoneShell` / `SchemaLayoutContainerShell` | Platform layout rendering | Evolving platform scaffold | No | `schema-layout-shell.tsx` | Read-only wrappers + metadata flow hints — not DnD |
| `LayoutPlacementRule` / `canPlaceSectionInContainer` | Platform placement constraints | Evolving platform scaffold | No | `layout-placement-rules.ts` | Read-only rules for future editor/DnD — no move/reorder |
| `auditPageLayoutPlacement` / `getPageLayoutFullAudit` | Platform placement audit | Evolving platform scaffold | No | `layout-placement-audit.ts` | Structure + placement + responsive warnings on schema demo |
| `LayoutResponsiveRule` / `getResponsiveRuleForContainer` | Platform responsive constraints | Evolving platform scaffold | No | `layout-responsive-rules.ts` | Breakpoint defaults per container type — not responsive editor |
| `auditPageLayoutResponsive` | Platform responsive audit | Evolving platform scaffold | No | `layout-responsive-audit.ts` | Non-blocking responsive warnings |
| Platform layout foundation (Sprints 122–126) | Platform layout stack | Foundation complete for planning | No | see `platform-layout-foundation-review.md` | Editor/DnD/persistence not shipped; schema-demo is dev scaffold |
| Editor shell (`ReadOnlyEditorShell`) | Platform product workspace | Evolving scaffold | No | `/platform/editor` | Read-only; static seed; not schema-demo |
| `/platform/editor` | App route | Platform editor scaffold | No | direct URL; `robots` noindex | Not in `sitemap.ts`; no save/publish |
| Editor selection / layout tree (planned) | Platform editor UX | Planning (Sprint 129) | No | [`editor-shell-page-selection-layout-tree-planning.md`](editor-shell-page-selection-layout-tree-planning.md) | `?page=` today; layout tree shipped Sprint 130 |
| Editor section selection | Platform editor UX | Evolving scaffold | No | `/platform/editor?section=` | URL-first; tree links + panel highlight; not editable |
| Editor shell alignment review | Platform editor UX | Review (Sprint 133) | No | [`editor-shell-selection-panel-alignment-review.md`](editor-shell-selection-panel-alignment-review.md) | Chrome nav Sprint 134; panel order Sprint 135 |
| `SchemaPreviewShell.showPageNav` | Platform preview chrome | Evolving scaffold | No | editor: `false`; schema-demo: default `true` | Left tree owns editor page nav |
| Read-only selected preview feedback | Platform editor UX | Shipped (Sprint 137) | No | [`read-only-selected-preview-feedback-scaffold-report.md`](read-only-selected-preview-feedback-scaffold-report.md) | Passive ring/label on `/platform/editor` via `selectedSectionId`; schema-demo unchanged |
| First editable hero panel scaffold | Platform editor UX | Shipped (Sprint 139) | No | [`first-editable-hero-panel-scaffold-report.md`](first-editable-hero-panel-scaffold-report.md) | Hero eyebrow/title/description local draft on `/platform/editor` only; not saved |
| Draft persistence architecture | Platform editor UX | Complete — planning (Sprint 143) | No | [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md) | Page-level PageSchema snapshot; auth required for save |
| Auth and site ownership architecture | Platform editor UX | Complete — planning (Sprint 144) | No | [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md) | User → SiteRecord → PageDraftRecord; owner-only v1 |
| Site and page draft data model | Platform editor UX | Complete — planning (Sprint 145) | No | [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md) | SiteRecord shell + PageDraftRecord full PageSchema |
| Auth provider and session strategy | Platform editor UX | Complete — planning (Sprint 146) | No | [`auth-provider-session-strategy-planning.md`](auth-provider-session-strategy-planning.md) | Auth.js direction; internal userId for owner checks |
| Draft save boundary | Platform editor UX | Complete — planning (Sprint 147) | No | [`draft-save-boundary-planning.md`](draft-save-boundary-planning.md) | PUT /api/sites/.../draft contract |
| Database and storage strategy | Platform editor UX | Complete — planning (Sprint 148) | No | [`database-storage-strategy-planning.md`](database-storage-strategy-planning.md) | PostgreSQL + Prisma + Auth.js adapter direction |
| Database schema architecture | Platform editor UX | Complete — planning (Sprint 149) | No | [`database-schema-architecture-planning.md`](database-schema-architecture-planning.md) | Prisma Site + PageDraft + Auth.js adapter models |
| Prisma schema scaffold | Platform editor UX | Shipped (Sprint 150) | No | [`prisma-schema-scaffold-report.md`](prisma-schema-scaffold-report.md) | `prisma/schema.prisma` exists; no app DB wiring |
| Prisma migration environment | Platform editor UX | Shipped (Sprint 151) | No | [`prisma-migration-environment-setup-report.md`](prisma-migration-environment-setup-report.md) | `prisma/migrations/*_init`; local Postgres on 5433 |
| Auth foundation scaffold | Platform editor UX | Shipped (Sprint 152) | No | [`auth-foundation-scaffold-report.md`](auth-foundation-scaffold-report.md) | `/api/auth/[...nextauth]`; no providers/login UI |
| Auth foundation review and route boundary | Platform editor UX | Shipped (Sprint 153) | No | [`auth-foundation-review-route-boundary-report.md`](auth-foundation-review-route-boundary-report.md) | Review confirms scope; `/platform/editor` public; no middleware/save |
| First auth provider planning | Platform editor UX | Shipped (Sprint 154) | No | [`first-auth-provider-planning-report.md`](first-auth-provider-planning-report.md) | Google OAuth chosen |
| Google auth provider scaffold | Platform editor UX | Shipped (Sprint 155) | No | [`google-auth-provider-scaffold-report.md`](google-auth-provider-scaffold-report.md) | Google in `auth.ts`; default Auth.js sign-in when env set; no protection/save |
| Google auth runtime verification | Platform editor UX | Shipped (Sprint 156) | No | [`google-auth-runtime-verification-report.md`](google-auth-runtime-verification-report.md) | Session/sign-in OK; full OAuth needs local Google credentials |
| Google auth runtime setup repair | Platform editor UX | Shipped (Sprint 157) | No | [`google-auth-runtime-setup-repair-report.md`](google-auth-runtime-setup-repair-report.md) | Human Google creds still required; 0 User/Account/Session rows |
| Auth provider review and sign-in boundary | Platform editor UX | Shipped (Sprint 158) | No | [`auth-provider-review-sign-in-boundary-report.md`](auth-provider-review-sign-in-boundary-report.md) | Google sign-in verified; auth records only; no Site/PageDraft |
| Auth entry UI planning | Platform editor UX | Shipped (Sprint 159) | No | [`auth-entry-ui-planning-report.md`](auth-entry-ui-planning-report.md) | /sign-in planned (shipped Sprint 160); no nav links |
| Minimal auth entry route scaffold | Platform editor UX | Shipped (Sprint 160) | No | [`minimal-auth-entry-route-scaffold-report.md`](minimal-auth-entry-route-scaffold-report.md) | `/sign-in` minimal Atlas page; Google button + sign-out; `callbackUrl`/error handling; no nav links or protection |
| Auth entry route review and navigation boundary | Platform editor UX | Complete — planning (Sprint 161) | No | [`auth-entry-route-review-navigation-boundary-planning.md`](auth-entry-route-review-navigation-boundary-planning.md) | Nav-link + post-login destination decisions; roadmap to persisted editor; no implementation |
| Persisted editor route architecture planning | Platform editor UX | Complete — planning (Sprint 162) | No | [`persisted-editor-route-architecture-planning.md`](persisted-editor-route-architecture-planning.md) | `/app/sites/[siteId]/editor` design; auth/ownership + Prisma load; read-only-first; no route built |
| Minimal signed-in landing (`/app`) | Platform editor UX | Shipped (Sprint 163) | No | [`minimal-signed-in-landing-scaffold-report.md`](minimal-signed-in-landing-scaffold-report.md) | Protected `/app`; identity + no-sites-yet; no Site/PageDraft reads |
| First site onboarding architecture planning | Platform editor UX | Complete — planning (Sprint 164) | No | [`first-site-onboarding-architecture-planning.md`](first-site-onboarding-architecture-planning.md) | `/app/sites/new` + Site/PageDraft creation design; no routes or DB writes |
| Persisted editor route (`/app/sites/[siteId]/editor`) | Platform editor UX | Shipped (Sprint 165–171) | No | [`persisted-editor-route-read-only-scaffold-report.md`](persisted-editor-route-read-only-scaffold-report.md), [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md) | Auth + ownership; Save draft loop verified (Sprint 171); no autosave/publish; `/platform/editor` unchanged |
| First site onboarding (`/app/sites/new`) | Platform editor UX | Shipped (Sprint 166) | No | [`first-site-onboarding-scaffold-report.md`](first-site-onboarding-scaffold-report.md) | Site name form; `basic-business-site` copy; `$transaction` create; redirect to editor |
| App site list (`/app`) | Platform editor UX | Shipped (Sprint 167) | No | [`app-site-list-scaffold-report.md`](app-site-list-scaffold-report.md) | Owned Site list; editor links; empty state; no PageDraft query |
| Draft save API architecture planning | Platform editor UX | Complete — planning (Sprint 168) | No | [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md) | PUT draft route design; auth/ownership/validation |
| `PUT /api/sites/[siteId]/pages/[pageId]/draft` | Platform editor API | Shipped (Sprint 169–170); E2E verified (Sprint 171) | No | [`draft-save-api-scaffold-report.md`](draft-save-api-scaffold-report.md), [`editor-save-ui-dirty-state-scaffold-report.md`](editor-save-ui-dirty-state-scaffold-report.md), [`editor-save-flow-review-boundary-report.md`](editor-save-flow-review-boundary-report.md) | Auth + ownership + PageDraft update; wired from persisted editor Save draft UI (Sprint 170); full save loop verified browser E2E (Sprint 171); `/platform/editor` does not call API |
| Unsaved navigation warning planning | Platform editor UX | Complete — planning (Sprint 172) | No | [`unsaved-navigation-warning-planning.md`](unsaved-navigation-warning-planning.md) | Tree-link intercept + Save/Discard/Stay dialog design for persisted editor |
| Unsaved navigation warning scaffold | Platform editor UX | Shipped (Sprint 173); reviewed (Sprint 174) | No | [`unsaved-navigation-warning-scaffold-report.md`](unsaved-navigation-warning-scaffold-report.md), [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md) | Guarded tree links + dialog; combined loop verified healthy |
| Editor save and navigation safety review | Platform editor UX | Complete — review (Sprint 174) | No | [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md) | Save + warning loop review; healthy enough for publish planning |
| Publish architecture planning | Platform publish | Complete — planning (Sprint 175) | No | [`publish-architecture-planning.md`](publish-architecture-planning.md) | Site-level PublishedSnapshot blueprint; save ≠ publish |
| PublishedSnapshot data model scaffold | Platform publish | Shipped (Sprint 176) | No | [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md) | Prisma model + migration + `src/platform/publishing/` helpers; no publish API/UI/routes |
| `PublishedSnapshotPayload` / publishing helpers | Platform publish | Shipped (Sprint 176) | No | `src/platform/publishing/` | Pure types + JSON parsers for future render/publish; no Prisma queries |
| Publish validation architecture planning | Platform publish | Complete — planning (Sprint 177) | No | [`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md) | Server-side blocker/warning rules before snapshot writes |
| `validatePublishReadiness` | Platform publish | Shipped (Sprint 178); tested (Sprint 182) | No | `src/platform/publishing/validation/`, [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md) | Pure validation; 11 Vitest unit tests (`pnpm test`); no Prisma/auth in tests |
| Publish API architecture planning | Platform publish | Complete — planning (Sprint 179) | No | [`publish-api-architecture-planning.md`](publish-api-architecture-planning.md) | POST publish route + transaction blueprint |
| `POST /api/sites/[siteId]/publish` | Platform publish API | Shipped (Sprint 180); reviewed (Sprint 181) | No | [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md), [`publish-api-review-report.md`](publish-api-review-report.md) | Owner-only; saved DB state; validation + snapshot write; 401/404/422 runtime-verified; transaction/orphan verified; no UI/public routes |
| Owner published preview (`/app/sites/[siteId]/published-preview`) | Platform publish preview | Shipped + reviewed (Sprints 184–185) | No | [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md), [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md) | Authenticated owner-only; snapshot-only render verified; private; no publish UI or public URL |
| Publish UI (editor control) | Platform publish UX | Shipped + reviewed (Sprints 187–188) | No | [`publish-ui-scaffold-report.md`](publish-ui-scaffold-report.md), [`publish-ui-review-report.md`](publish-ui-review-report.md) | Persisted editor **Publish snapshot**; dirty-block; private preview link; not public/live |
| Public route model | Platform public output | Shipped (Daymark Sprint 4); **meaning reframed Sprint 9–10** | No | [`sprint-004-public-route-scaffold-report.md`](sprint-004-public-route-scaffold-report.md), [`preview-export-model-reframe-planning.md`](preview-export-model-reframe-planning.md), [`sprint-010-preview-copy-and-button-scaffold-report.md`](sprint-010-preview-copy-and-button-scaffold-report.md) | `/sites/[siteSlug]` = **site preview** in Daymark (not final hosting); customer copy + editor Preview site button (Sprint 10); snapshot-only today |
| Site.slug | Platform public identifier | Shipped (Sprint 190) | No | [`site-slug-data-model-scaffold-report.md`](site-slug-data-model-scaffold-report.md) | Globally unique; generated at create; app routes still `siteId`-based |
| Product surface + public route strategy | Daymark product planning | Complete — planning (Daymark Sprint 2) | No | [`product-surface-public-route-strategy-planning.md`](product-surface-public-route-strategy-planning.md), [`sprint-002-product-surface-public-route-strategy-planning-report.md`](sprint-002-product-surface-public-route-strategy-planning-report.md) | Track A+B; Sprint 3 = product website shell; Sprint 4 = public routes |
| Daymark product marketing `/` | Product surface | Shipped (Daymark Sprint 3) | No | [`sprint-003-product-website-shell-report.md`](sprint-003-product-website-shell-report.md) | Customer-facing homepage at `/`; honest CTAs to `/sign-in` |
| `EditorLayoutTree` / `getEditorLayoutTree` | Platform editor UX | Evolving scaffold | No | `/platform/editor` left rail | Read-only pages/zones/containers/sections; URL-driven `?section=` selection shipped (Sprint 132) |
| `/platform/schema-demo` | App route | Platform dev/demo scaffold | No | direct URL only | Proves schema rendering + panel models; further demo polish deferred; not self-service product |
| `/recipes` | App route | Reference/preview index route | No — use the selected recipe component/content instead | direct URL only | Framework discovery; lists all six recipe previews; excluded from sitemap; not in primary nav |
| `/recipes/service-business` | App route | Reference/preview route | No — use recipe component in client fork | direct URL only | Framework inspection; excluded from sitemap; not in primary nav |
| `/recipes/studio-portfolio` | App route | Reference/preview route | No — use recipe component in client fork | direct URL only | Framework inspection; excluded from sitemap; not in primary nav |
| `/recipes/local-business` | App route | Reference/preview route | No — use recipe component in client fork | direct URL only | Framework inspection; excluded from sitemap; not in primary nav |
| `/recipes/product-brand` | App route | Reference/preview route | No — use recipe component in client fork | direct URL only | Framework inspection; excluded from sitemap; not ecommerce |
| `/recipes/landing-page` | App route | Reference/preview route | No — use recipe component in client fork | direct URL only | Framework inspection; excluded from sitemap; not marketing automation |
| `/recipes/personal-brand` | App route | Reference/preview route | No — use recipe component in client fork | direct URL only | Framework inspection; excluded from sitemap; not blog/newsletter/booking |
| Recipe optional feature slots | Client recipe | Evolving recipe capability | Yes, with content customization | omit content keys or empty arrays | Content-driven only; no global feature switcher |
| Recipe feature-slot controls (config) | — | Future-Only | No, future-only | not implemented | Global toggles — Stage B+ — [`recipe-variant-strategy.md`](recipe-variant-strategy.md) |
| Visual aesthetic presets | — | Future-Only | No, future-only | not implemented | Token bundles — [`visual-preset-strategy.md`](visual-preset-strategy.md) Stage C1–C3; no runtime switcher |
| `visual-presets.config.ts` | Config metadata | Concept metadata | Reference only | concept registry | Preset names/labels; **no styling side effects** |
| Manual visual preset adoption | Docs | Guidance | Yes, in client forks | [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) | Stage C1 workflow; not runtime API |
| Visual QA checklist | Docs | Guidance / safety | Yes, in client forks | [`visual-qa-checklist.md`](visual-qa-checklist.md) | Post token/visual change review; not runtime API |
| Token change safety gate | Docs | Guidance / safety | Yes, in client forks | [`token-change-safety-gate.md`](token-change-safety-gate.md) | Before/after token edits; not runtime API |
| Theme token audit | Docs | Documentation | Reference | [`theme-token-audit.md`](theme-token-audit.md) | Token surface snapshot |
| Homepage recipe adoption guide | Docs | Workflow guidance | Yes, in client forks | [`homepage-recipe-adoption-guide.md`](homepage-recipe-adoption-guide.md) | Manual recipe selection/adoption; no-clone minimum variation (Sprint 103); not runtime API |
| Homepage recipe variation metadata | Source (`recipe-variation.ts`) | Reference metadata | Yes, read in forks | import from `@/components/recipes/homepage/recipe-variation` | Section order + anti-patterns; not a registry or switcher |
| `/recipes` preview index | App route | Reference/discovery | No — comparison only | direct URL | No-clone + variation requirements surfaced in UI |
| Recipe content contract audit | Docs | Guidance / contract | Yes, in client forks | [`recipe-content-contract-audit.md`](recipe-content-contract-audit.md) | Per-recipe content shape reference; not runtime API |
| Recipe/content validation strategy | Docs | Guidance / strategy | Yes, in client forks | [`recipe-validation-strategy.md`](recipe-validation-strategy.md) | Manual TypeScript/preview/local QA gates; not runtime API |
| Asset starter pack | Docs | Guidance / checklist | Yes, in client forks | [`asset-starter-pack.md`](asset-starter-pack.md) | Client asset intake; not runtime API |
| Social preview and favicon guide | Docs | Guidance / checklist | Yes, in client forks | [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) | Favicon/OG readiness; not runtime API |
| Config-selected homepage recipe | — | Future-Only | No, future-only | not implemented | `homepage.recipe` config — Stage D |
| `cn()` | Core lib | Stable Core | Yes | — | |
| `buildPageMetadata()` | Core lib | Evolving Core | Use carefully | config + props | Uses `site.config`, `seo.config` |
| `buildRootMetadata()` | Core lib | Evolving Core | Use carefully | config | Root layout |
| `getCanonicalUrl()` | Core lib | Evolving Core | Use carefully | config | `NEXT_PUBLIC_SITE_URL` |
| Semantic tokens (`globals.css`) | Core styles | Stable Core | Yes | semantic tokens | CSS variables in `globals.css` |
| `src/app/sitemap.ts` | App convention | Evolving Core | Yes | route convention + content | Uses `getServices()` |
| `src/app/robots.ts` | App convention | Evolving Core | Yes | route convention + config | |
| **gallery** module | Feature | Feature-Owned | Yes, feature-owned | feature content/helper | Level 2; optional `image`; readiness helper (`gallery-readiness.ts`); no upload/lightbox/CMS |
| **team** module | Feature | Feature-Owned | Yes, feature-owned | `TeamMemberCard`, `TeamGrid`, getters | Level 2 (104); optional `photo`; `team-readiness.ts` |
| **services** module | Feature | Feature-Owned | Yes, feature-owned | `ServiceCard`, `ServicesList`, getters | Level 2 list UI (104); `getServiceBySlug()`; detail route in app |
| **faq** module | Feature | Feature-Owned | Yes, feature-owned | `FaqAccordionItem`, `FaqList`, getters | Level 2 list UI (106) |
| **testimonials** module | Feature | Feature-Owned | Yes, feature-owned | `TestimonialCard`, `TestimonialsGrid`, getters | Level 2 grid UI (106); `verified?` readiness |
| **contact** module | Feature | Feature-Owned | Yes, feature-owned | `ContactForm`, `ContactStudioPanel`, getters | Level 2 (105); 501 stub; `contact-api.ts` + `contact-delivery-boundary.ts` |
| `GalleryCard` | gallery | Feature-Owned | Yes, feature-owned | props | Optional `image`; placeholder when omitted — [`gallery-asset-workflow.md`](gallery-asset-workflow.md) |
| `GalleryGrid` | gallery | Feature-Owned | Yes, feature-owned | props | Empty state built-in |
| `TeamMemberCard` | team | Feature-Owned | Yes, feature-owned | props | Optional `photo`; honest placeholder when omitted |
| `TeamGrid` | team | Feature-Owned | Yes, feature-owned | props | Readiness note via `showReadinessNote` |
| `ServiceCard` | services | Feature-Owned | Yes, feature-owned | props | List card with link + detail CTA |
| `ServicesList` | services | Feature-Owned | Yes, feature-owned | props | Grid wrapper + empty state |
| `FaqAccordionItem` | faq | Feature-Owned | Yes, feature-owned | props | Native details/summary accordion row |
| `FaqList` | faq | Feature-Owned | Yes, feature-owned | props | Stacked accordion + empty state |
| `TestimonialCard` | testimonials | Feature-Owned | Yes, feature-owned | props | Demo/verified badge; optional rating/date |
| `TestimonialsGrid` | testimonials | Feature-Owned | Yes, feature-owned | props | Readiness note via `showReadinessNote`; recipe previews use `cardFooterMode="attribution"` |
| `RecipeFaqPreviewSection` | recipes | Evolving client recipe | Yes, with content | composes `FaqList` | Homepage recipe FAQ preview band |
| `RecipeTestimonialsPreviewSection` | recipes | Evolving client recipe | Yes, with content | composes `TestimonialsGrid` | Homepage recipe testimonials preview band |
| `ContactForm` | contact | Feature-Owned | Yes, feature-owned | props | Content-driven 501 message; no fake success |
| `ContactStudioPanel` | contact | Feature-Owned | Yes, feature-owned | props | mailto/tel studio block; config injected at route |
| `ContactDeliveryNotice` | contact | Feature-Owned | Yes, feature-owned | props | Honest Outcome 1 boundary on `/contact` |
| `POST /api/contact` | App API | Evolving Core (contract) | Use carefully | imports `contact-api.ts` | **501 stub** — shared codes with form |
| `getServices()` | services | Feature-Owned | Yes, feature-owned | feature content | |
| `getServiceBySlug()` | services | Feature-Owned | Yes, feature-owned | feature content | |
| `getGalleryItems()` | gallery | Feature-Owned | Yes, feature-owned | feature content | |
| `getFaqs()` | faq | Feature-Owned | Yes, feature-owned | feature content | |
| `getTestimonials()` | testimonials | Feature-Owned | Yes, feature-owned | feature content | |
| `getTeamMembers()` | team | Feature-Owned | Yes, feature-owned | feature content | |
| `getContactPageContent()` | contact | Feature-Owned | Yes, feature-owned | feature content | |
| `Service` type / helpers | services | Feature-Owned | Yes, feature-owned | feature content/helper | Content uses `Service[]` — audit: feature-content-boundary-audit |
| `GalleryImage`, `GalleryItem` | gallery | Feature-Owned | Yes, feature-owned | types | |
| `Faq` type | faq | Feature-Owned | Yes, feature-owned | types | |
| `Testimonial` type | testimonials | Feature-Owned | Yes, feature-owned | types | |
| `TeamMember` type | team | Feature-Owned | Yes, feature-owned | types | |
| `ContactPageModel` type | contact | Feature-Owned | Yes, feature-owned | types | Explicit; content `satisfies` — see [`feature-content-boundary-audit.md`](feature-content-boundary-audit.md) |
| Contact provider selection criteria | Docs | Guidance / decision | Yes, in client forks | [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md) | How to choose provider; not runtime API |
| Contact delivery launch decision gate | Docs | Guidance / decision | Yes, in client forks | [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) | When stub vs alternate path vs implementation required |
| Real contact delivery | — | Future-Only | No, future-only | not implemented | Planning: [`contact-provider-implementation-planning.md`](contact-provider-implementation-planning.md); contract: [`contact-provider-contract.md`](contact-provider-contract.md); main still **501** |
| CMS / admin / auth | — | Future-Only | No, future-only | not implemented | |
| Ecommerce / booking / dashboard | — | Future-Only | No, future-only | not implemented | |
| Package extraction / npm packages | — | Future-Only | No, future-only | not implemented | |
| Generator / CLI | — | Future-Only | No, future-only | not implemented | |
| Gallery lightbox / filters / upload | — | Future-Only | No, future-only | not implemented | |
| AI automation | — | Future-Only | No, future-only | not implemented | |

---

## Things not yet public API

Do **not** treat these as current AtlasFront capabilities:

- Published **package exports** (`@atlasfront/*`)
- **Generator** or **CLI** scaffold commands
- **CMS**, admin/backoffice, auth, ecommerce, booking, dashboard
- **Real contact provider delivery** (Resend, SendGrid, Postmark, SMTP, CRM)
- **Gallery pipeline** — lightbox, filters, upload, image processing
- **Image upload / media pipeline** and **media CMS** — not implemented
- **Automated OG image generation** — static assets + metadata only; see [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md)
- **AI automation** or maintenance contributors
- Default client **favicon/OG files** — client supplies in fork; see [`asset-starter-pack.md`](asset-starter-pack.md)
- **Config-selected homepage recipe switching** — manual six-recipe family exists (see matrix rows); global config switcher future-only (Stage D)
- **Recipe feature-slot controls** and **visual preset switching** — future-only — [`recipe-variant-strategy.md`](recipe-variant-strategy.md), [`visual-preset-strategy.md`](visual-preset-strategy.md)

See [`framework-backlog.md`](framework-backlog.md) and [`package-extraction-notes.md`](package-extraction-notes.md).

---

## Rules for adding to the matrix

Before adding a row, confirm ([`module-governance.md`](module-governance.md), [`sprint-decision-checklist.md`](sprint-decision-checklist.md)):

1. Solves a **reusable AtlasFront** problem (not starter polish alone)
2. Has clear **ownership** (Core, config-coupled, feature, starter)
3. Has documented **customization path** ([`customization-map.md`](customization-map.md))
4. Avoids **provider lock-in** unless explicitly approved
5. Updates [`core-api-stability-review.md`](core-api-stability-review.md) and related docs in the same sprint

---

*Matrix version: Sprint 183. Owner published preview planned. Gallery assets: [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md).*
