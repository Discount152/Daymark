# Marketing template ids vs wizard archetype ids

## Problem

Homepage Open Design and the template belt use **marketing ids** (`local-service`, `portfolio-studio`, …) for labels and `data-template` attributes. The get-started wizard only accepts **archetype ids** from `SiteArchetypeId` (`service-business`, `studio-portfolio`, …).

Invalid `?template=` values are dropped by `parseTemplateSearchParam()` — setup opens without a pre-selected template.

## Mapping

| Marketing id (O.D. / belt) | Wizard archetype id |
| -------------------------- | ------------------- |
| `local-service` | `service-business` |
| `portfolio-studio` | `studio-portfolio` |
| `local-storefront` | `local-business` |
| `simple-offer` | `landing-page` |
| `personal-brand` | `personal-brand` |
| `product-showcase` | `product-brand` |

## Fix

- **Runtime CTAs:** `product-home.content.ts` maps marketing ids → archetype ids and uses `buildNewSiteSetupPath()` (same as `/templates`).
- **Open Design HTML:** may keep marketing ids in `data-template` and hrefs for design parity; port to localhost must translate on CTA build.

## Verify

1. From homepage belt, click **Use template** for each card.
2. URL should be `/app/sites/new?template=service-business` (etc.), not `local-service`.
3. Wizard should open with the matching archetype pre-selected.
