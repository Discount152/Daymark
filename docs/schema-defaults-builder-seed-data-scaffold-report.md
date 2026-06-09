# AtlasFront Sprint 115 Report — Schema Defaults And Builder Seed Data Scaffold

## 1. Preflight

- **Starting commit:** `0874848` — `feat(platform): scaffold builder module metadata` (report metadata `cf918a5` on main)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `src/platform/schema/`, `registry/`, `rendering/`, `builder/`, `schema-demo`, prop parsers, builder metadata registry, `package.json`
- **Docs inspected:** Sprint 112–114 reports, visual-builder architecture, strategic direction, gated-work-registry, core-boundary, public-usage-matrix, framework-backlog, README, start-here, documentation-map
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` pass after implementation

## 2. Summary Of Implementation

- Added **`PageSchemaDefault`** type and static defaults under `src/platform/schema/defaults/`.
- Created **`basic-business-home`** and **`lead-generation-home`** seed pages using only registered section types.
- Added **`listPageSchemaDefaults`**, **`getPageSchemaDefault`**, and **`getSchemaDemoRenderPage`** (demo default + fallback section).
- Replaced inline demo schema with defaults-driven render; read-only defaults list on `/platform/schema-demo`.
- Seed copy is generic and explicitly placeholder — no fake clients, metrics, or named testimonials.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/platform/schema/defaults/page-schema-default.ts` | `PageSchemaDefault` type |
| `src/platform/schema/defaults/create-section-defaults.ts` | `createSectionDefault` helper |
| `src/platform/schema/defaults/page-schema-defaults.ts` | Two default page patterns |
| `src/platform/schema/defaults/get-page-schema-default.ts` | Lookup + demo render helper |
| `src/platform/schema/defaults/schema-defaults-demo-summary.tsx` | Read-only defaults list UI |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/schema/demo-page-schema.ts` | Delegates to `getSchemaDemoRenderPage()` |
| `src/app/platform/schema-demo/page.tsx` | Sprint 115 copy + defaults summary |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/schema-defaults-builder-seed-data-scaffold-report.md` | Sprint 115 evidence |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Status + Sprint 116 pointer |
| `docs/public-usage-matrix.md`, `docs/core-boundary.md`, `docs/visual-builder-architecture-planning.md` | Defaults alignment |

## 7. Schema Defaults Areas Covered

### Default Schema Types / Concept

- `PageSchemaDefault`: `id`, `label`, `description`, `category`, `page: PageSchema`

### Default Page Schemas

- **`basic-business-home`:** hero, faq-preview, testimonials-preview, marketing-cta (row)
- **`lead-generation-home`:** page-hero, faq-preview, marketing-cta (stack), testimonials-preview

### Honest Seed Content

- Placeholder testimonials labeled “replace before launch”
- No fake companies, metrics, or named customers

### Parser Alignment

- All `props` shapes match `parse-section-props` (e.g. CTA `body`, FAQ `items`, testimonials `idPrefix` + `attribution`)

### Builder Metadata Alignment

- Field paths unchanged; defaults use only metadata-documented fields

### Default Lookup Helpers

- `listPageSchemaDefaults()`, `getPageSchemaDefault(id)`, `getSchemaDemoRenderPage()`, `SCHEMA_DEMO_DEFAULT_ID`

### Demo Route Integration

- Renders `basic-business-home` + one unsupported section for fallback demo
- Static list of available defaults (no selection UI)

### Source / Docs Reality

- Defaults are static seeds — not wizard, persistence, or client records

## 8. Guardrail Confirmation

All sprint guardrails held (no editor, wizard UI, DnD, persistence, auth, fake records, static route breakage, contact 501).

## 9. Verification Results

- **lint / typecheck / build:** Pass
- **Build route:** `○ /platform/schema-demo`
- **Guardrails / contact:** Unchanged from prior sprints

## 10. Commit

- **Commit created:** Yes
- **Commit hash:** `d6c107f`
- **Commit message:** `feat(platform): scaffold schema defaults seed data`
- **Pushed to main:** Yes (`cf918a5..d6c107f`)

## 11. Remaining Caveats / Follow-Up

- Defaults use placeholder slugs (`home`, `landing`) — not wired to app routes
- No runtime validation against builder `required` flags
- `SiteSchema` still unused for multi-page sites

## 12. Recommended Sprint 116

**AtlasFront Sprint 116 — Site Schema And Page Collection Scaffold**

Defaults work cleanly and align with parsers/metadata. Next step: group pages into a basic `SiteSchema` / page collection model for future multi-page onboarding — still no persistence or wizard UI.
