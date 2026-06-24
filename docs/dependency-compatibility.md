# Dependency Compatibility

Daymark consumes AtlasFront through `link:../AtlasFront` (`@atlasfront/core`). Until AtlasFront is published as a real package, compatibility is documented by **AtlasFront git tag/commit**, not by package-manager version resolution. AtlasFront release tags are defined in `AtlasFront/docs/releases/atlasfront-release-ledger.md`.

## How to read this

- "Required AtlasFront tag/commit" is the minimum AtlasFront baseline that makes the Daymark version build and run as documented.
- Because the dependency is a local link, the actually-resolved AtlasFront source is whatever is checked out in `../AtlasFront` at the time. Keep `../AtlasFront` at or ahead of the required baseline.
- The packageable `@atlasfront/core` consumption surface stabilized at AtlasFront `0.7.0-alpha.0` (`62434a7` / non-merge `3e6a163`); the footer hydration fix that Daymark relies on landed in `0.7.1-alpha.0` (`09405ce`).

| Daymark version | Daymark commit | Required AtlasFront tag/commit | AtlasFront package version | Notes |
| --------------- | -------------- | ------------------------------ | -------------------------- | ----- |
| 0.14.0-alpha.0 | 33802d1 | **atlasfront-v0.12.0-alpha.0** (`a154730`) | 0.12.0-alpha.0 (informational) | Template browsing journey QA — carousel, gallery, showrooms, 390px handoff overflow fix |
| 0.13.1-alpha.0 | 4480e9b | **atlasfront-v0.11.1-alpha.0** (`1192447`) | 0.11.1-alpha.0 (informational) | Compatibility patch; header/logo/nav baseline formally tagged on AtlasFront; no Daymark source changes |
| 0.13.0-alpha.0 | db94583 | **atlasfront-v0.11.0-alpha.0** (`ac5a866`) | 0.11.0-alpha.0 (informational) | Email/password accounts and AtlasFront auth visual primitives |
| 0.12.0-alpha.0 | df5c2d2 | **atlasfront-v0.10.0-alpha.0** (`bc0f1c8`) | 0.10.0-alpha.0 (informational) | Warm tint detached-transparent nav; Open Design nav sync |
| 0.11.0-alpha.0 | 19c4cee | **atlasfront-v0.9.0-alpha.0** (`e021e77`) | 0.9.0-alpha.0 (informational) | Mega-menu nav, homepage PM parity, template belt wizard-link fix |
| 0.10.0-alpha.0 | 2c4ffbb | **atlasfront-v0.8.0-alpha.0** (`835a66e`) | 0.8.0-alpha.0 (informational) | Product-marketing homepage, `/templates`, `TemplateGallerySection`, template-respecting wizard |
| 0.9.0-alpha.0 | 4b1462c | atlasfront-v0.7.1-alpha.0 (09405ce) | 0.7.1-alpha.0 (informational) | Editable CTA; pre-product-marketing homepage |
| 0.8.0-alpha.0 | 47f67de | atlasfront-v0.7.1-alpha.0 (09405ce) recommended | 0.7.1-alpha.0 (informational) | Completion-loop docs only; no AtlasFront API change |
| 0.7.0-alpha.0 | 7335747 | atlasfront-v0.7.1-alpha.0 (09405ce) recommended | 0.7.1-alpha.0 (informational) | Wizard/folders baseline; Daymark renders `@atlasfront/core` UI |

> Daymark releases `0.1.0`–`0.6.0` predate the wizard/folders/editor surface tracked here; they consumed the pre-packaging AtlasFront source from the same local checkout. They are not pinned to a specific AtlasFront tag because the consumption boundary was still settling. Run them against AtlasFront `0.7.0-alpha.0` or later.

> The AtlasFront package `version` field is now `0.12.0-alpha.0` and is **informational** while AtlasFront is private and locally linked. The authoritative AtlasFront release identity is its annotated tag (`atlasfront-v0.12.0-alpha.0` at `a154730`).

## Update this matrix whenever

- Daymark consumes a new AtlasFront export.
- AtlasFront changes its public exports.
- AtlasFront changes component props that Daymark uses.
- Daymark requires an AtlasFront bug fix.
