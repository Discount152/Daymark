# AtlasFront Sprint 119 Report — Schema Preview Module Controls Metadata Review

## 1. Preflight

- **Starting commit:** `2163400` — `feat(platform): scaffold schema preview shell` (report `70d03e8` on main)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** Full `src/platform/schema/`, `registry/`, `rendering/`, `builder/`, `schema-demo/page.tsx`, `package.json`
- **Docs inspected:** Sprint 112–118 reports, visual-builder architecture, strategic direction, gated-work-registry, core-boundary, public-usage-matrix, framework-backlog, README, start-here, documentation-map
- **Baseline checks:** `pnpm lint`, `typecheck`, `build` pass after alignment updates

## 2. Summary Of Review / Alignment

**Answer:** Yes — schema defaults, prop parsers, builder metadata, render registry, page/site schema, and preview shell **agree closely enough** to begin future **read-only** editor-control planning (Sprint 120). Runtime validation remains **prop parsers**; builder `required` is **documentary**.

| Layer | Status |
| --- | --- |
| Five registered types | Aligned across registry, parsers, builder metadata, defaults |
| Field paths | Aligned; `marketing-cta` gained optional `props.layout` metadata to match parser |
| Presentation | `compact` / `normal` / `spacious` and `default` / `muted` / `accent` consistent |
| Variant | `marketing-cta` applied; `hero` stored-only — documented in metadata + registry |
| Defaults / site seeds | Honest placeholders; only registered types |
| Preview shell | Shows real `SiteSchema` / `PageSchema` fields only |
| Fallbacks | Unknown section, invalid props, invalid `?page=` — honest |

**Intentional gap (not fixed):** `parseHeroSectionProps` accepts optional `props.className`; builder metadata does not expose it yet — advanced/dev-only until editor v1 scope is defined.

## 3. Source Files Changed

| File | Why |
| --- | --- |
| `src/platform/builder/platform-module-alignment.ts` | `auditPlatformModuleAlignment()` helper |
| `src/platform/builder/builder-metadata.ts` | Document `required` as parser-backed later |
| `src/platform/builder/builder-metadata-registry.ts` | CTA `props.layout` + clearer secondary/variant help |
| `src/platform/builder/builder-metadata-demo-summary.tsx` | Shows alignment status on demo |
| `src/platform/builder/presentation-builder-fields.ts` | Clarify shell mapping |
| `src/platform/rendering/schema-preview-shell.tsx` | Read-only preview copy |

## 4. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/schema-preview-module-controls-metadata-review-report.md` | Sprint 119 evidence |

## 5. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 119 complete; Sprint 120 pointer |
| `docs/public-usage-matrix.md`, `docs/core-boundary.md`, `docs/visual-builder-architecture-planning.md` | Alignment + read-only editor path |

## 6. Metadata Review Areas Covered

### Registered Module Coverage

| Type | Render | Parser | Builder | Defaults | Demo |
| --- | --- | --- | --- | --- | --- |
| `hero` | Yes | Yes | Yes | home | Yes |
| `page-hero` | Yes | Yes | Yes | landing | Yes |
| `marketing-cta` | Yes | Yes | Yes | both | Yes |
| `faq-preview` | Yes | Yes | Yes | both | Yes |
| `testimonials-preview` | Yes | Yes | Yes | both | Yes |

### Field Path Alignment

- Props paths match parsers (`body` not `description` on CTA, `attribution` on testimonial items, etc.)
- `presentation.spacing` / `presentation.tone` match `SectionPresentation` + `SchemaSectionShell`
- `variant` on section level for hero (stored) and marketing-cta (applied)

### Required Field Alignment

- Metadata `required` matches parser minimums for title/description/body/cta/items/idPrefix
- Documented: parsers enforce at render; editor does not exist yet

### Presentation Metadata Alignment

- Types and shell classes agree; defaults use supported values only

### Variant Alignment

- **marketing-cta:** `stack` / `row` via `variant` (and optional `props.layout`)
- **hero:** `elevated-band` stored only — help text states no render effect today

### Defaults And Seed Content Alignment

- `basic-business-home`, `lead-generation-home`, `basic-business-site` — generic copy, placeholder testimonials labeled
- Nav `href` values remain `#seed-*` hints only

### Preview Shell Field Alignment

- Site name, description, page title, id, slug, section count from schema — accurate
- Invalid page message preserved

### Unknown / Invalid Fallback Alignment

- Home preview retains unsupported-section demo block
- Invalid props and unknown section types show status UI

### Naming / Language Consistency

- Docs use “read-only preview”, “site seed”, “builder metadata”, “future editor” — not “live builder” or “published site”

### Source / Docs Reality

- Platform stack 112–118 documented; still no editor, DnD, persistence, or generated routing

## 7. Guardrail Confirmation

All sprint guardrails held. No editable controls, wizard, persistence, or route generation added.

## 8. Verification Results

- **lint / typecheck / build:** Pass
- **Build route:** `ƒ /platform/schema-demo`
- **auditPlatformModuleAlignment():** `isAligned: true` (no registry or default section drift)
- **Contact 501:** Unchanged

## 9. Commit

- **Commit created:** Yes
- **Commit hash:** `17e52d7`
- **Commit message:** `fix(platform): align schema preview metadata`
- **Pushed to main:** Yes (`70d03e8..17e52d7`)

## 10. Remaining Caveats / Follow-Up

- `props.className` on hero/CTA parsers — not in builder metadata yet
- `boolean` builder field type unused
- No automated test suite for alignment — manual `auditPlatformModuleAlignment()` on demo page only
- Dev server: Turbopack may panic on Windows — use `pnpm exec next dev --webpack` if needed (local workaround, not committed)

## 11. Recommended Sprint 120

**AtlasFront Sprint 120 — Read-Only Builder Panel Model Scaffold**

Metadata review is clean. Next safe step: a **read-only** panel layout showing how future controls would group by module (labels + field list from metadata) — **no inputs, no state, no save**.
