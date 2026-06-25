# Changelog

All notable Daymark changes are tracked here. Daymark versions describe **product capability**, not AtlasFront framework capability. This changelog was added retroactively without rewriting git history; see [`docs/versioning-policy.md`](docs/versioning-policy.md), the [release ledger](docs/releases/daymark-release-ledger.md), and the [commit inventory](docs/releases/daymark-commit-inventory.md). Cross-repo compatibility lives in [`docs/dependency-compatibility.md`](docs/dependency-compatibility.md).

Format is loosely [Keep a Changelog](https://keepachangelog.com/); versions follow [`docs/versioning-policy.md`](docs/versioning-policy.md).

## [Unreleased]

### Added
- **Phase E2 local service + local storefront starter differentiation (implemented; in independent review)** — Daymark-composed (`E2_READY_DAYMARK_ONLY`; no AtlasFront `ActionInfoBand`/release cut). `service-business` draft uses hero → trust/action band → services → process → CTA → optional proof; `local-business` draft uses place-led hero → visit-info band → offerings → visit guidance → CTA → optional proof. New section types `action-info-band`, `services-preview`, `process-preview`, `offerings-preview`, `visit-guidance` composed from existing `@atlasfront/core` exports; new sections render read-only in the editor (E1 policy); other four archetypes retain prior behavior; proof gating preserved; no new wizard questions; summary [`docs/runs/2026-06-25-phase-e2-local-service-storefront-starter-differentiation-summary.md`](docs/runs/2026-06-25-phase-e2-local-service-storefront-starter-differentiation-summary.md).
- **Phase E1 portfolio/studio starter differentiation (PO accepted 2026-06-24)** — `studio-portfolio` draft uses media hero, editorial work mosaic, specialties, studio intro, CTA, optional proof; AtlasFront 2A primitives via existing exports; other five archetypes retain E0 skeleton; editor read-only for new portfolio section types (PO accepted); summary [`docs/runs/2026-06-23-phase-e1-portfolio-studio-starter-differentiation-summary.md`](docs/runs/2026-06-23-phase-e1-portfolio-studio-starter-differentiation-summary.md).
- **Phase E0 draft profile infrastructure (PO accepted 2026-06-23)** — `ArchetypeDraftProfile` per archetype; `build-onboarding-draft.ts` consumes profiles; review `pageSummary` from blueprint order (hero → FAQ → CTA → optional proof); proof gating preserved ([`src/platform/onboarding/archetype-draft-profiles.ts`](src/platform/onboarding/archetype-draft-profiles.ts); summary [`docs/runs/2026-06-24-phase-e0-draft-profile-infrastructure-summary.md`](docs/runs/2026-06-24-phase-e0-draft-profile-infrastructure-summary.md)).
- **Phase E template/starter differentiation plan** — PO accepted 2026-06-24; E0 draft profile infrastructure required before E1; [`docs/phase-e-template-starter-differentiation-plan.md`](docs/phase-e-template-starter-differentiation-plan.md).

### Changed
- **Milestone Protocol V2.5** — Independent engineering Review Gate (§18): `INTERNAL_REVIEW_ONLY` separate review pass replaces external (unavailable); new stop signals; strict separation rule; templates updated (PO accepted 2026-06-23; Daymark `7384f22`/`234d4ea`, AtlasFront `27829ac`).
- **Milestone Protocol V2.4** — Graph-First Repository Navigation Gate (§17): Graphify before broad grep for non-trivial source/code work; milestone evidence report; independent reviewer graph-navigation check (§17.7) (PO accepted 2026-06-24).
- **Milestone Protocol V2.3** — Reference Document Sync Gate evidence requirements (§16): milestone-type search terms, expanded closeout report, engineering primary responsibility, independent reviewer reference-sync check (§16.8), boundary-tag vs current-state clarification (PO accepted 2026-06-24).

## [0.14.0-alpha.0] - 2026-06-24

### Added
- **Template browsing journey QA baseline** — PO accepted full journey (`/` → gallery → showroom → wizard); [`docs/template-browsing-journey-accepted-behavior.md`](docs/template-browsing-journey-accepted-behavior.md).
- **Milestone Protocol V2.2** — Reference Document Sync Gate (§16): mandatory reference-doc sync and stale-reference search before `MILESTONE_COMPLETE` ([`docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md`](docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md)).
- **Milestone Protocol V2.1** — Full Milestone Bundle requirement ([`docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md`](docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md) §15).
- **Daymark + AtlasFront Milestone Protocol V2** — project-wide operating protocol ([`docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md`](docs/workflow/daymark-atlasfront-contributor-loop-protocol-v2.md)).

### Changed
- **Homepage template carousel** — full-bleed belt, width-only desktop cards (400px height, 3 layout slots), visual-layer scale with crisp labels, matched 22px corners; canonical baseline [`docs/homepage-template-carousel-accepted-behavior.md`](docs/homepage-template-carousel-accepted-behavior.md) (`169c98a`, PO accepted 2026-06-24).
- **`/templates` gallery** — image-led 4:5 cards, browse-by facet filter rail, whole-card showroom links; Open Design gallery CSS (901px/560px breakpoints).
- **`/templates/[templateSlug]` showroom** — Open Design guided demo shell with registry JPEG hero, template-specific sections, keyboard-operable demo scroll; canonical baseline [`docs/templates-showroom-accepted-behavior.md`](docs/templates-showroom-accepted-behavior.md) (PO accepted 2026-06-24).

### Fixed
- **390px homepage overflow** — coordinated with AtlasFront **`atlasfront-v0.12.0-alpha.0`** (`a154730`) hosting-handoff panel repair.

### Reverted
- Squarespace-inspired slot-based desktop carousel attempt (`00d5399`) — layout rejected; restored track-translate belt.

### Known limitations
- **Use this template** wizard URL may change; current contract is registry `useTemplatePath`.
- Export/hosting handoff package remains planned, not live.
- Phase E (wizard/starter differentiation per archetype) unblocked for planning only.

## [0.13.1-alpha.0] - 2026-06-21

### Changed
- **AtlasFront compatibility** — requires **`atlasfront-v0.11.1-alpha.0`** (`1192447`) for the formally tagged preset-driven header/logo/nav baseline. No Daymark source changes in this patch; Daymark-specific header/logo values remain scoped through the `daymarkProductMarketing` visual preset.

### Docs
- Open Design reference sync for header/logo baseline (`4480e9b`).

## [0.13.0-alpha.0] - 2026-06-20

### Added
- **Email/password accounts** alongside Google — verification email, password creation, profile setup, forgot/reset password, and Credentials sign-in with Argon2id hashes.
- Auth routes: `/create-account`, `/create-account/check-email`, `/create-account/create-password`, `/create-account/profile`, `/sign-in/password`, `/forgot-password`, `/reset-password`, and `/api/auth/email/verify-signup` (legacy `/sign-in/check-email`, `/sign-in/create-password`, `/sign-in/profile` aliases retained).
- [`docs/account-creation-flow.md`](docs/account-creation-flow.md) — flow, session strategy checkpoint, env vars.

### Changed
- **Auth visual system** — account routes use AtlasFront `AuthSplitShell`, auth-only header, helper rail, and saved-work preview; `DaymarkProductShell` skips full marketing chrome on auth paths. Mobile shows a compact reassurance line above the form; desktop keeps the full helper rail.
- `/sign-in` — **Continue with Google** + **Continue with email**; preserves `callbackUrl` (including `/app/sites/new?template=…`).
- **Split auth entry points** — `/sign-in` for returning users; `/create-account` for new users. Marketing “Create your site” CTAs point to `/create-account`. Unauthenticated new-site wizard visits redirect to `/create-account`; other app/editor routes redirect to `/sign-in`.

### Fixed
- Email/password sign-in after password creation — Auth.js Credentials always writes a JWT cookie, which is incompatible with database sessions; password flows now create a Prisma `Session` row and set the Auth.js session cookie directly so `/sign-in/profile` and `/app` recognize the user.
- **Forgot password** discoverability — link on `/sign-in` and next to the password field on `/sign-in/password`; dev reset link shown inline when `EMAIL_PROVIDER=console`.
- Password requirements — minimum 8 characters with at least one capital letter, number, and symbol; shown on create/reset password forms and enforced server-side.
- Google sign-in — moved to a dedicated server action (fixes PKCE cookie issues with inline page actions); enabled email account linking when Google email matches an existing user.

### Known Limitations
- Production email delivery is not wired yet; local development uses `EMAIL_PROVIDER=console` for verification and reset links.
- Website export packages remain planned, not live; helper copy uses future-facing handoff language.
- `faq-preview` and `testimonials-preview` remain read-only in the editor.

## [0.12.0-alpha.0] - 2026-06-20

### Changed
- Product-marketing header uses **`appearance="detached-transparent"`** — Warm tint mega-menu popovers from AtlasFront Direction B (hover/open/scroll surface, trigger-anchored panels).

### Docs
- Open Design Warm tint nav sync — `nav-visual-direction.html`, homepage PoC, handoff decision doc (`marketing-nav-mega-menu-2026-06-20`).

### Known Limitations
- Structural templates only; export package generation is not live yet.
- Open Design HTML mirrors localhost nav behavior; content config remains authoritative for wizard pre-selection.

### Compatibility
- Requires AtlasFront **`atlasfront-v0.10.0-alpha.0`** (`bc0f1c8` or later) for Warm tint detached-transparent nav popovers.

## [0.11.0-alpha.0] - 2026-06-19

### Added
- **Marketing nav mega-menu v1** — Products / Solutions / Resources on product-marketing surfaces via `productMarketingNavGroups` and AtlasFront `ProductMarketingHeader`.

### Changed
- Homepage product-marketing parity through Open Design milestones: hero ultrawide scene (1900/2400), six-card template belt carousel, ownership handoff + preview note styling, Geist embed in handoff packets.
- Homepage template belt **Use template** links map marketing ids to wizard archetype ids (`buildNewSiteSetupPath`); fixes silent fallback when `?template=` did not match `SiteArchetypeId`.

### Docs
- Open Design handoff promotion through nav mega-menu v1 (`?v=2026-06-20-nav`); archive 2026-06-15–17 packets; active `homepage-product-marketing-visual-system-2026-06-18` packet; workspace, decisions, split script, and solutions docs.

### Known Limitations
- Structural templates only; export package generation is not live yet.
- Open Design HTML may still use marketing template ids in belt hrefs; localhost content config is authoritative for wizard pre-selection.

## [0.10.0-alpha.0] - 2026-06-15

### Added
- **Product-marketing homepage** — `daymarkProductMarketing` preset opt-in, AtlasFront product-marketing sections, polished layout, and product-marketing header on `/`.
- **Public `/templates` page** — six archetype starting points with links into setup via `?template=<SiteArchetypeId>`.
- **Template-respecting setup** — wizard keeps the URL-selected archetype unless the user intentionally switches structure; normal `/app/sites/new` recommendation unchanged.
- Open Design integration workflow (`docs/workflows/open-design-integration.md`) and design-intake area (`design-handoffs/README.md`).
- Retroactive version-patch system: changelog, versioning policy, commit inventory, release ledger, and Daymark↔AtlasFront dependency-compatibility matrix.
- Release-cut workflow (`docs/workflows/release-cut-checklist.md`) — standard on capability PR merge.

### Known Limitations
- Templates are structural starting points (archetypes), not distinct visual skins in the editor.
- `faq-preview` and `testimonials-preview` remain read-only.
- Export package generation is not live.

### Compatibility
- Requires AtlasFront **`atlasfront-v0.8.0-alpha.0`** (`835a66e` or later) for product-marketing sections and `TemplateGallerySection`.

## [0.9.0-alpha.0] - 2026-06-14

### Added
- Editable `marketing-cta` sections in the persisted editor — title, body, primary/secondary CTA label and link, and row/stack layout, saved through the existing draft save/publish path.
- CTA href validation (relative paths or `http(s)` URLs) and secondary-CTA label/link pairing checks; draft-save content warnings for empty CTA fields.

### Known Limitations
- `faq-preview` and `testimonials-preview` remain read-only until later slices.

## [0.8.0-alpha.0] - 2026-06-14

### Added
- Completion-loop reality audit and editability matrix.

### Changed
- Current-state docs (README, start-here, documentation map) point to editable generated sections as the next product move.

### Known Limitations
- Generated `marketing-cta`, `faq-preview`, and `testimonials-preview` sections are read-only at this point.

## [0.7.0-alpha.0] - 2026-06-10

### Added
- Wizard polish: weekly-hours widget (local business) and an optional image-URL step across archetypes.
- Site folders — create/delete folders and move sites; folder filter chips on `/app`.

### Infrastructure
- `postinstall` runs `prisma generate`; `SiteFolder` model and migration added.

### Known Limitations
- No file upload; image URLs are stored in answers but not injected into the generated draft.

## [0.6.0-alpha.0] - 2026-06-10

### Added
- Per-archetype wizard branch questions.

### Changed
- Product homepage refreshed to match the wizard workflow.

### Fixed
- Reapply-confirmation red text contrast.

## [0.5.0-alpha.0] - 2026-06-10

### Added
- Site manager (duplicate, delete).
- Redo setup — reapply the wizard to an existing site (replaces homepage draft only; slug, status, snapshots preserved).

## [0.4.1-alpha.0] - 2026-06-10

### Added
- Offerings branch question in the wizard.

### Changed
- Wizard QA hardening: multi-entry offerings, stepper navigation, status badges.

## [0.4.0-alpha.0] - 2026-06-10

### Added
- Initial get-started wizard for self-service site creation.

## [0.3.0-alpha.0] - 2026-06-09

### Changed
- Reframed preview/export language: `/sites/[siteSlug]` is an in-Daymark preview, not final hosting; export package is planned.

## [0.2.2-alpha.0] - 2026-06-09

### Fixed
- Isolated tenant route layout so `/sites/*` no longer inherits Daymark product chrome.

## [0.2.1-alpha.0] - 2026-06-09

### Fixed
- Customer journey copy repair (branding, stale copy, public URL discovery).

## [0.2.0-alpha.0] - 2026-06-09

### Added
- Product homepage and public preview route foundation.

## [0.1.0-alpha.0] - 2026-06-09

### Added
- Repo split out of AtlasFront; consumes `@atlasfront/core` via `link:../AtlasFront`.

### Infrastructure
- Turbopack root pin and package exports-resolution learnings documented.
