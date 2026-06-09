# AtlasFront Sprint 178 Report — Publish Validation Scaffold

## 1. Preflight

- **Starting commit:** `6943cf3` — `docs(platform): fix Sprint 177 report commit note`
- **Working tree before changes:** `.cursor/` untracked (intentionally not committed); otherwise clean
- **Pull status:** Already up to date with `origin/main`
- **Sprint 177 docs inspected:** [`publish-validation-architecture-planning.md`](publish-validation-architecture-planning.md), [`publish-validation-architecture-planning-report.md`](publish-validation-architecture-planning-report.md)
- **Sprint 176/175 docs inspected:** [`published-snapshot-data-model-scaffold-report.md`](published-snapshot-data-model-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md)
- **Source inspected:** `prisma/schema.prisma`, `src/platform/publishing/`, `src/platform/registry/parse-section-props.ts`, `src/platform/schema/layout-placement-audit.ts`, draft save API route
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Implementation

- Added pure publish validation module at **`src/platform/publishing/validation/`**.
- **`validatePublishReadiness(input)`** inspects caller-supplied `Site` + `PageDraft` JSON and returns `PublishValidationResult` with blockers and warnings.
- Reuses **`parseSiteSchemaJson`**, **`parsePageSchemaJson`**, **`getRenderModule`**, **`parse*SectionProps`**, **`getPageLayoutFullAudit`**, **`createPublishedSnapshotPayload`**.
- **No Prisma**, **no auth**, **no publish API**, **no UI**, **no snapshot writes**.
- Issue codes use **`snake_case`** per Sprint 177 plan.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `src/platform/publishing/validation/publish-validation-types.ts` | Result types + `hasPublishBlockers` / `pushPublishIssue` |
| `src/platform/publishing/validation/publish-validation-input.ts` | `PublishValidationInput` shape |
| `src/platform/publishing/validation/validate-publish-site.ts` | Site-level checks |
| `src/platform/publishing/validation/validate-publish-pages.ts` | Page-level checks |
| `src/platform/publishing/validation/validate-publish-sections.ts` | Section-level checks |
| `src/platform/publishing/validation/validate-publish-layout.ts` | Layout audit mapping |
| `src/platform/publishing/validation/validate-publish-snapshot-readiness.ts` | Snapshot payload readiness |
| `src/platform/publishing/validation/validate-publish-readiness.ts` | Main orchestrator |
| `src/platform/publishing/validation/index.ts` | Barrel exports |

## 4. Source Files Updated

| File | Why |
| --- | --- |
| `src/platform/publishing/index.ts` | Re-export validation API |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-validation-scaffold-report.md` | Sprint 178 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-validation-architecture-planning.md` | Sprint 178 shipped status |
| `docs/publish-architecture-planning.md` | Prerequisites + Sprint 179 pointer |
| `docs/published-snapshot-data-model-scaffold-report.md` | Forward pointer |
| `README.md` | Sprint 178 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 178 entry |
| `docs/framework-backlog.md` | Scaffold done; API planning next |
| `docs/core-boundary.md` | Sprint 178 note |
| `docs/public-usage-matrix.md` | `validatePublishReadiness` row |

## 7. Main Sprint Areas Covered

### Validation API shape

- `PublishValidationSeverity`, `PublishValidationIssue`, `PublishValidationResult`, helpers.

### Input shape

- `PublishValidationInput` with `siteId`, optional `siteStatus`/`homePageId`, `siteSchema`, `pageDrafts[]`.

### Site-level validation

- Blockers: archived, invalid schema, missing drafts, nav unknown pages, duplicate slugs.
- Warnings: missing description/metadata, empty navigation.

### Page-level validation

- Blockers: invalid schema, id mismatch, zero sections, home draft missing.
- Warnings: duplicate titles, short titles.

### Section-level validation

- Blockers: unknown type, invalid props (via parsers), empty hero/page-hero title/description.
- Warnings: missing eyebrow, short text.

### Layout validation

- Explicit-layout pages only: missing/duplicate section = blocker; unreferenced = warning; placement = blocker; responsive = warning.

### Snapshot payload readiness

- Home page + navigation resolution via `createPublishedSnapshotPayload` / `getPublishedHomePage`.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| Validation module pure (no Prisma) | Yes — grep confirmed |
| No auth/session in validation | Yes |
| No publish API | Yes |
| No publish button / UI | Yes |
| No PublishedSnapshot writes | Yes |
| No public / owner preview routes | Yes |
| No `Site.slug` | Yes |
| No Prisma schema / migration changes | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm build` | Pass |
| No publish routes in build | Confirmed |
| No `publishedSnapshot.create` in src | Confirmed |

## 10. Runtime / Manual QA Notes

- **No browser QA required** — pure module; no app route changes.
- **Build routes unchanged** — no publish API added.
- **`pnpm prisma generate` EPERM** — not run; Sprint 176 caveat still applies.

## 11. Commit

- **Commit hash:** `951c3c9` — `feat(platform): scaffold publish validation`
- **Commit message:** `feat(platform): scaffold publish validation`
- **Pushed to origin/main:** Yes (`6943cf3..951c3c9`)
- **Follow-up commits:** None

## 12. Remaining Caveats / Follow-Up

- Validation not wired to any API or UI yet.
- Seed/demo copy detection is lightweight (short text warnings only).
- **`pnpm prisma generate` EPERM** carries forward from Sprint 176.
- Future publish API must load DB state and call `validatePublishReadiness()` before writes.

## 13. Recommended Next Sprint

**AtlasFront Sprint 179 — Publish API Architecture Planning** — completed ([`publish-api-architecture-planning.md`](publish-api-architecture-planning.md)).

**Sprint 180 — Publish API Scaffold** — completed ([`publish-api-scaffold-report.md`](publish-api-scaffold-report.md)); route calls `validatePublishReadiness()`.

**Sprint 181 — Publish API Review** — completed ([`publish-api-review-report.md`](publish-api-review-report.md)).

**Sprint 182 — Publish Validation Test Harness** — completed ([`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md)); 11 Vitest tests for `validatePublishReadiness()`.

**Current recommendation:** Sprint 183 — Owner Published Preview Planning.
