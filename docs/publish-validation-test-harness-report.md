# AtlasFront Sprint 182 Report — Publish Validation Test Harness

## 1. Preflight

- **Starting commit:** `3e51246` — `docs(platform): note Sprint 181 follow-up commit in report`
- **Branch:** `main`
- **Pull status:** Already up to date with `origin/main`
- **Working tree before edits:** Clean; `.cursor/` ignored
- **Sprint 181 review inspected:** [`publish-api-review-report.md`](publish-api-review-report.md)
- **Audit handoff inspected:** [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-06-08.md)
- **Source inspected:** `src/platform/publishing/validation/`, publish route, `package.json`, `tsconfig.json`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass
- **Test framework:** None existed; **Vitest** added (minimal setup)

## 2. Summary Of Implementation

**Verdict: Healthy Enough To Build On**

Added **Vitest** with `pnpm test` / `pnpm test:watch` scripts and **11 focused unit tests** for `validatePublishReadiness()` covering happy path, missing drafts, hero/page-hero empty required text, unknown section type, invalid section props, **orphan page draft** (Sprint 180A regression guard), duplicate slug/page id, navigation unknown page, and layout missing section.

**Route contract tests:** Deferred — `POST /api/sites/[siteId]/publish` requires Auth.js session + Prisma mocking or a live server; not added to avoid brittle tests. Sprint 181 HTTP **200** caveat remains; recommend **Publish API Runtime QA** only if that becomes blocking.

No publish UI, preview routes, public routes, or product features added.

## 3. Source Files Created

| File | Purpose |
| --- | --- |
| `vitest.config.ts` | Vitest config with `@/` path alias |
| `src/platform/publishing/validation/__tests__/fixtures.ts` | Small publish-validation test fixtures |
| `src/platform/publishing/validation/__tests__/validate-publish-readiness.test.ts` | 11 `validatePublishReadiness()` tests |

## 4. Source Files Updated

| File | Change |
| --- | --- |
| `package.json` | Added `vitest` devDependency; `test` and `test:watch` scripts |
| `pnpm-lock.yaml` | Lockfile updated for Vitest |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-validation-test-harness-report.md` | Sprint 182 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-feature-audit-2026-06-08.md` | Test harness addresses F3 gap |
| `docs/publish-api-review-report.md` | Sprint 182 pointer |
| `docs/publish-validation-scaffold-report.md` | Tests now exist for validation module |
| `README.md` | Sprint 182 complete; `pnpm test`; Sprint 183 pointer |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 182 entry |
| `docs/framework-backlog.md` | Test harness done |
| `docs/core-boundary.md` | Sprint 182 note |
| `docs/public-usage-matrix.md` | Validation tests row |

## 7. Main Sprint Areas Covered

### Test runner (Vitest)

- `pnpm test` → `vitest run`
- `pnpm test:watch` → `vitest`
- `vitest.config.ts` — Node environment, `src/**/*.test.ts` only

### Validation test cases (11 tests)

| # | Case | Codes / assertions |
| - | ---- | ------------------ |
| 5.1 | Happy path | `canPublish`, `payload`, home in `pageSchemas` |
| 5.2 | Missing page draft | `missing_page_draft`, `snapshot_page_missing` |
| 5.3 | Empty hero title | `empty_hero_title` |
| 5.3 | Empty page-hero description | `empty_page_hero_description` |
| 5.4 | Unknown section type | `unknown_section_type` |
| 5.5 | Invalid marketing-cta props | `invalid_section_props` |
| 5.6 | Orphan page draft | `orphan_page_draft` warning; orphan excluded from payload |
| 5.7 | Duplicate slug | `duplicate_page_slug` |
| 5.7 | Duplicate page id | `duplicate_page_id` |
| 5.8 | Navigation unknown page | `navigation_unknown_page` |
| 5.9 | Layout missing section | `layout_missing_section` |

### Route contract tests

**Deferred.** Documented in §12. Pure validation coverage is the sprint deliverable.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish UI/button | Yes |
| No owner preview route | Yes |
| No public `/sites` route | Yes |
| No `Site.slug` | Yes |
| No route generation | Yes |
| No Playwright/E2E added | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 11/11 tests |
| `pnpm build` | Pass |
| Publish UI grep | Comments only |
| `Site.slug` grep | None |

## 10. Runtime / Manual QA Notes

No browser QA required. Automated validation tests only.

Sprint 181 **HTTP 200 live-route** caveat **carried forward** — not addressed by this sprint (validation tests do not exercise the Next.js route handler over HTTP).

## 11. Commit

- **Commit hash:** `17edd07` — `test(platform): add publish validation harness`
- **Commit message:** `test(platform): add publish validation harness`
- **Pushed to origin/main:** Yes (`3e51246..17edd07`)
- **Follow-up commits:** None

## 12. Remaining Caveats / Follow-Up

- **Publish route HTTP contract** — not unit-tested; deferred to avoid Auth/Prisma mocking swamp.
- **Sprint 181 HTTP 200** — still not reliably captured on live dev server; non-blocking; optional **Publish API Runtime QA** sprint if needed.
- **`pnpm prisma generate` EPERM (Windows)** — carry forward.
- **Additional validation codes** — not every warning code has a dedicated test; blockers and Sprint 180A orphan path are covered.

### How to run tests

```bash
pnpm test
pnpm test:watch
```

## 13. Recommended Next Sprint

**AtlasFront Sprint 184 — Owner Published Preview Scaffold** — see [`owner-published-preview-planning.md`](owner-published-preview-planning.md) (Sprint 183 planning complete).
