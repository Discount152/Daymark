# Changelog

All notable Daymark changes are tracked here. Daymark versions describe **product capability**, not AtlasFront framework capability. This changelog was added retroactively without rewriting git history; see [`docs/versioning-policy.md`](docs/versioning-policy.md), the [release ledger](docs/releases/daymark-release-ledger.md), and the [commit inventory](docs/releases/daymark-commit-inventory.md). Cross-repo compatibility lives in [`docs/dependency-compatibility.md`](docs/dependency-compatibility.md).

Format is loosely [Keep a Changelog](https://keepachangelog.com/); versions follow [`docs/versioning-policy.md`](docs/versioning-policy.md).

## [Unreleased]

### Added
- Public `/templates` starting-point page (PR #3) with six archetype cards linking into setup via `?template=<SiteArchetypeId>`. Template-selected wizard mode keeps the chosen structure unless the user intentionally switches on the structure step.
- Adopted AtlasFront **product-marketing visual system** on the Daymark product homepage: `daymarkProductMarketing` preset opt-in on the root layout and composition of `BuilderHeroShowcaseSection`, `TemplateShowcaseSection`, `GuidedCreationFlowSection`, and `HostingHandoffSection` (requires linked AtlasFront `c8768d6` or later). No editor or export-package behavior shipped.
- Approved Open Design homepage/product-marketing visual system handoff (`design-handoffs/open-design/02-approved-for-technical-review/homepage-product-marketing-visual-system-2026-06-15/`) plus decision note (`design-handoffs/open-design/04-decisions/homepage-product-marketing-visual-system-2026-06-15.md`). Handoff only - no runtime UI, editor/export implementation, package version bump, or AtlasFront source changes.
- Open Design integration workflow documentation (`docs/workflows/open-design-integration.md`) and a `design-handoffs/` design-intake area (`design-handoffs/README.md`). Documentation only — no runtime UI, routes, or AtlasFront changes; no design prototypes are claimed to exist.
- Retroactive version-patch system: changelog, versioning policy, commit inventory, release ledger, and Daymark↔AtlasFront dependency-compatibility matrix.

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
