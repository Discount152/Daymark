# AtlasFront Sprint 183 Report — Owner Published Preview Planning

## 1. Preflight

- **Starting commit:** `3adefd5` — `docs(platform): fix Sprint 182 report commit note`
- **Branch:** `main`
- **Working tree before changes:** Clean; `.cursor/` ignored
- **Pull status:** Already up to date with `origin/main`
- **Sprint 182 report inspected:** [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md)
- **Sprint 181 review inspected:** [`publish-api-review-report.md`](publish-api-review-report.md)
- **Publish audit inspected:** [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-08.md)
- **Source inspected (no changes):** `src/platform/publishing/`, validation module, publish route, `src/platform/rendering/`, `require-site-owner.ts`, `src/app/app/sites/[siteId]/editor/page.tsx`, `prisma/schema.prisma`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

## 2. Summary Of Planning

- **Docs-only planning sprint** — no owner preview route, publish UI, public routes, or `Site.slug`.
- **Recommended route:** `/app/sites/[siteId]/published-preview` with optional `?page=<pageId>`.
- **Auth/ownership:** Reuse `requireSiteOwner()` — sign-in redirect or `notFound()` for non-owned sites.
- **Data:** Latest `PublishedSnapshot` by `publishedAt desc`; parse via `parsePublishedSnapshotPayloadJson` and related helpers.
- **Rendering:** `SchemaPageRenderer` + new `OwnerPublishedPreviewShell` concept (not `ReadOnlyEditorShell`).
- **Honesty:** Private owner preview copy; no public/live language.
- **Recommended Sprint 184:** Owner Published Preview Scaffold.

## 3. Source Files Created

None — docs-only planning sprint.

## 4. Source Files Updated

None — docs-only planning sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/owner-published-preview-planning.md` | Durable owner preview architecture blueprint |
| `docs/owner-published-preview-planning-report.md` | Sprint 183 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-validation-test-harness-report.md` | Sprint 183 forward pointer |
| `docs/publish-api-review-report.md` | Sprint 183 forward pointer |
| `docs/publish-feature-audit-2026-06-08.md` | Next step after test harness |
| `docs/publish-architecture-planning.md` | Sprint 183 planning status |
| `README.md` | Sprint 183 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 183 entries |
| `docs/framework-backlog.md` | Preview planning done; scaffold next |
| `docs/core-boundary.md` | Sprint 183 note |
| `docs/public-usage-matrix.md` | Owner preview planning row |

## 7. Main Sprint Areas Covered

### 4.1 Route boundary

- `/app/sites/[siteId]/published-preview` — authenticated `/app` namespace; no slug.

### 4.2 Auth and ownership

- `requireSiteOwner`; no anonymous or non-owner access.

### 4.3 Latest snapshot loading

- `findFirst` + `orderBy: { publishedAt: "desc" }`; append-only history.

### 4.4 No-snapshot state

- Honest empty state; link to editor; no publish button.

### 4.5 Snapshot JSON parsing

- Existing publishing helpers; safe error state on invalid JSON.

### 4.6 Rendering strategy

- `SchemaPageRenderer` + owner-preview shell; private banner; `noindex` metadata.

### 4.7 Page selection

- `?page=<pageId>` v1; defaults to home; matches editor convention.

### 4.8 Preview navigation

- Snapshot page ids in query links; no public URLs.

### 4.9–4.13 Copy, publish UI, public routes, failures, deferrals

- Documented in durable planning doc §11–15.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No owner preview route in `src/` | Yes |
| No publish UI/button | Yes |
| No public `/sites` route | Yes |
| No `Site.slug` | Yes |
| No route generation | Yes |
| No `src/**` / `prisma/**` / `package.json` changes | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 11/11 |
| `pnpm build` | Pass — required routes present; no preview route |
| `published-preview` grep in `src/` | None |
| `Site.slug` grep | None |
| `git diff -- src prisma package.json` | Empty (docs only) |

## 10. Runtime / Docs Check Notes

No browser QA. Build route table includes `/app`, `/app/sites/[siteId]/editor`, publish API, platform editor — **no** `published-preview` or public site routes.

Sprint 181 HTTP **200** publish caveat carried forward — does not block preview planning.

## 11. Commit

- **Commit hash:** `13ec976` — `docs(platform): plan owner published preview`
- **Commit message:** `docs(platform): plan owner published preview`
- **Pushed to origin/main:** Yes (`3adefd5..13ec976`)
- **Follow-up commits:** None

## 12. Remaining Caveats / Follow-Up

- **Owner preview not implemented** — Sprint 184 scaffold.
- **Publish UI** — after preview scaffold + review.
- **Public routes + `Site.slug`** — after owner preview proven.
- **Sprint 181 HTTP 200** — optional runtime QA; non-blocking.
- **`pnpm prisma generate` EPERM** — carry forward.

## 13. Recommended Next Sprint

**AtlasFront Sprint 184 — Owner Published Preview Scaffold**

Implement `/app/sites/[siteId]/published-preview` per [`owner-published-preview-planning.md`](owner-published-preview-planning.md): auth, latest snapshot load, parse, render, empty/error states.

**Not recommended next:** Publish UI, public routes, or `Site.slug`.

**Alternative:** Sprint 184 — Owner Preview Planning Follow-Up — only if scaffold planning gaps emerge during implementation.
