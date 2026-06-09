# AtlasFront Sprint 177 Report — Publish Validation Architecture Planning

## 1. Preflight

- **Starting commit:** `ae12a64` — `docs(platform): fix Sprint 176 report commit note`
- **Working tree before changes:** `.cursor/` untracked (intentionally not committed); otherwise clean
- **Pull status:** Already up to date with `origin/main`
- **Sprint 176 report inspected:** [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md)
- **Sprint 175 planning inspected:** [`publish-architecture-planning.md`](publish-architecture-planning.md), [`publish-architecture-planning-report.md`](publish-architecture-planning-report.md)
- **Publish/data/save docs inspected:** [`site-page-draft-data-model-planning.md`](site-page-draft-data-model-planning.md), [`draft-persistence-architecture-planning.md`](draft-persistence-architecture-planning.md), [`draft-save-api-architecture-planning.md`](draft-save-api-architecture-planning.md), [`editor-save-navigation-safety-review.md`](editor-save-navigation-safety-review.md), [`auth-site-ownership-architecture-planning.md`](auth-site-ownership-architecture-planning.md)
- **Source inspected (no changes):** `prisma/schema.prisma`, `prisma/migrations/20260608150729_add_published_snapshot/migration.sql`, `src/platform/publishing/`, `src/platform/schema/`, `src/platform/schema/defaults/`, `src/platform/rendering/`, `src/app/api/sites/[siteId]/pages/[pageId]/draft/route.ts`, `src/app/app/sites/[siteId]/editor/page.tsx`, `src/platform/registry/parse-section-props.ts`, `src/platform/schema/layout-placement-audit.ts`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass
- **`pnpm prisma generate`:** Not run this sprint; Sprint 176 EPERM caveat still applies — not a blocker for docs-only sprint

## 2. Summary Of Planning

- **Docs-only planning sprint** — no validation module, publish API, UI, routes, or snapshot writes.
- **Boundary locked:** draft save = store private work with warnings; publish = strict server validation on saved DB state before snapshot write.
- **Unknown / invalid sections block publish** — aligns with render registry and `invalidPropsMessage` behavior visitors must not see.
- **Reuse existing parsers and layout audits** — `parse*SectionProps`, `getPageLayoutFullAudit`; responsive issues are warnings only.
- **Result shape:** `PublishValidationResult` with `blocker` | `warning` severities; `canPublish` derived from zero blockers.
- **Future module location:** `src/platform/publishing/validation/`
- **Recommended Sprint 178:** Publish Validation Scaffold (pure functions, no API).

## 3. Source Files Created

None — docs-only planning sprint.

## 4. Source Files Updated

None — docs-only planning sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-validation-architecture-planning.md` | Durable publish validation blueprint |
| `docs/publish-validation-architecture-planning-report.md` | Sprint 177 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-architecture-planning.md` | Sprint 177 status; Sprint 178 pointer |
| `docs/published-snapshot-data-model-scaffold-report.md` | Forward pointer to Sprint 177/178 |
| `README.md` | Sprint 177 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 177 entries |
| `docs/framework-backlog.md` | Validation planning done; scaffold next |
| `docs/core-boundary.md` | Sprint 177 note |
| `docs/public-usage-matrix.md` | Validation planning row |

## 7. Main Sprint Areas Covered

### 4.1 Validation boundary

- Draft save lenient; publish strict; server-only; DB-sourced; failed validation = no snapshot write.

### 4.2 Validation inputs

- `Site` + `siteSchema` + all `PageDraft` rows + `actorUserId`; optional latest snapshot deferred.

### 4.3 Validation result shape

- `PublishValidationIssue`, `PublishValidationResult`, `canPublish` rules documented.

### 4.4 Site-level rules

- Blockers: archived site, invalid schema, missing drafts, nav unknown pages, duplicate slugs.
- Warnings: missing description/metadata.

### 4.5 Page-level rules

- Blockers: invalid schema, id mismatch, zero sections, unknown/invalid sections.
- Warnings: duplicate titles.

### 4.6 Section-level rules

- Per-type rules for hero, page-hero, marketing-cta, faq-preview, testimonials-preview aligned with `parse-section-props.ts`.

### 4.7 Unsupported section handling

- Unknown type and parser-null props = blockers; layout missing/duplicate = blockers; unreferenced = warning.

### 4.8 Layout / navigation validation

- Reuse `getPageLayoutFullAudit`; placement blockers; responsive warnings only.

### 4.9 Snapshot payload validation

- Pre-write checks for home page and navigation resolution in `PublishedPageSchemaMap`.

### 4.10 Auth / ownership boundary

- 401/404 before validation; validation module auth-agnostic.

### 4.11 Error / response boundary

- `validation_failed` 422 with issues; success may include warnings.

### 4.12 Failure safety

- Validate first; transactional publish; no partial public state.

### 4.13 Deferrals

- Full list in planning doc.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No validation module in `src/` | Yes |
| No publish API route | Yes |
| No publish button / UI | Yes |
| No PublishedSnapshot writes | Yes |
| No public / owner preview routes | Yes |
| No `Site.slug` | Yes |
| No Prisma schema / migration changes | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

**Grep summary:**

- No `src/platform/publishing/validation/` directory
- No `/publish` API route in build output
- `git diff prisma/` — no changes

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass |
| No source changes | Confirmed |
| No schema/migration changes | Confirmed |

## 10. Runtime / Docs Check Notes

- **No browser QA required** — docs-only sprint.
- **Build routes unchanged:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, `/api/auth/[...nextauth]`, `/api/contact`, `/api/sites/[siteId]/pages/[pageId]/draft`.
- Draft save still warns (not blocks) on empty hero text; publish plan elevates those to blockers.

## 11. Commit

- **Commit hash:** `ea54a86` — `docs(platform): plan publish validation architecture`
- **Commit message:** `docs(platform): plan publish validation architecture`
- **Pushed to origin/main:** Yes (`ae12a64..ea54a86`)
- **Follow-up commits:** None

## 12. Remaining Caveats / Follow-Up

- **`pnpm prisma generate` EPERM** (Windows) — carry forward from Sprint 176; regenerate before publish API work.
- **Validation not implemented** — Sprint 178 scaffold next.
- **Placeholder/demo copy detection** — light warnings only; no fuzzy seed-copy matching in v1.
- **Publish API, UI, preview, public routes** — still deferred.

## 13. Recommended Next Sprint

**AtlasFront Sprint 178 — Publish Validation Scaffold**

Implement `validatePublishReadiness()` under `src/platform/publishing/validation/` as pure functions reusing existing parsers and layout audits — **no** publish API, **no** `PublishedSnapshot` writes.

**Not recommended next:** Publish API or public routes.

**Alternative:** Sprint 178 — Publish Validation Planning Follow-Up — **not needed** if this plan is accepted.
