# AtlasFront Sprint 186 Report — Publish UI Planning

## 1. Preflight

- **Starting commit:** `35996ee` — `docs(platform): fix Sprint 185 report commit note`
- **Branch:** `main`
- **Working tree before changes:** Clean; `.cursor/` ignored
- **Pull status:** Already up to date with `origin/main`
- **Sprint 185 report inspected:** [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md)
- **Sprint 184/183 docs inspected:** [`owner-published-preview-scaffold-report.md`](owner-published-preview-scaffold-report.md), [`owner-published-preview-planning.md`](owner-published-preview-planning.md), [`owner-published-preview-planning-report.md`](owner-published-preview-planning-report.md)
- **Publish foundation inspected:** [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-06-08.md), [`publish-api-review-report.md`](publish-api-review-report.md), [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md), [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md)
- **Source inspected (no changes):** `editor/page.tsx`, `published-preview/page.tsx`, `editor-draft-workspace.tsx`, publish route, `src/platform/publishing/`, `prisma/schema.prisma`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

## 2. Summary Of Planning

- **Docs-only planning sprint** — no publish UI, button, API wiring, public routes, or `Site.slug`.
- **Placement:** Primary **Publish snapshot** control in persisted editor near Save draft controls; **no** publish on preview route; **no** `/app` list status in v1 scaffold.
- **Copy:** Button **`Publish snapshot`**; success **“Published snapshot created”**; forbid live/public/launch language.
- **Dirty state:** **Block publish while dirty** — Save draft first (Option A).
- **Validation:** 422 issues panel; 200 warnings shown; no auto-navigate to preview on failure.
- **Success:** Link to private **`/app/sites/[siteId]/published-preview`** only.
- **Sprint 185 caveat:** Signed-in preview spot-check required in **Sprint 187 preflight**, not a separate sprint.
- **Recommended Sprint 187:** Publish UI Scaffold.

## 3. Source Files Created

None — docs-only planning sprint.

## 4. Source Files Updated

None — docs-only planning sprint.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-ui-planning.md` | Durable publish UI architecture blueprint |
| `docs/publish-ui-planning-report.md` | Sprint 186 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/owner-published-preview-review-report.md` | Sprint 186 forward pointer |
| `docs/owner-published-preview-scaffold-report.md` | Sprint 186 forward pointer |
| `docs/publish-api-review-report.md` | Sprint 186 forward pointer |
| `docs/publish-feature-audit-2026-06-08.md` | Next step after preview review |
| `docs/publish-architecture-planning.md` | Publish UI planning status |
| `README.md` | Sprint 186 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 186 entries |
| `docs/framework-backlog.md` | Planning done; scaffold next |
| `docs/core-boundary.md` | Sprint 186 note |
| `docs/public-usage-matrix.md` | Publish UI planning row |

## 7. Main Sprint Areas Covered

### 4.1 Placement

- Editor primary; preview read-only; app list deferred.

### 4.2 Button copy

- **Publish snapshot** chosen; forbidden live/public labels documented.

### 4.3 Status copy

- Draft / snapshot exists / last published / blocked states — no “Live”.

### 4.4 Validation UI

- 422 panel; warning display on success.

### 4.5 Success UI

- Banner + private preview link; no public URL.

### 4.6 Dirty state

- Option A — block while dirty.

### 4.7–4.8 Loading and errors

- Disabled matrix; 401/404/422/500/network behaviors.

### 4.9–4.11 Preview, public routes, app list

- Private preview link only; public deps deferred; list badges later.

### 4.12 Sprint 185 caveat

- Sprint 187 preflight spot-check.

### 4.13 Deferrals

- Full list in durable planning doc §15.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish UI/button in `src/` | Yes |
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
| `pnpm build` | Pass — required routes present; no publish UI route |
| `git diff -- src prisma package.json` | Empty (docs only) |
| Publish button in editor `src/` | None |

## 10. Runtime / Docs Check Notes

- **Browser QA:** Not required — docs-only sprint.
- **Build route inventory:** `/app`, `/app/sites/new`, `/app/sites/[siteId]/editor`, `/app/sites/[siteId]/published-preview`, `/sign-in`, `/platform/editor`, `/platform/schema-demo`, auth/contact/draft/publish APIs — all present; no publish UI or public routes.

## 11. Commit

| Field | Value |
| ----- | ----- |
| **Hash** | `0bda54c` — `docs(platform): plan publish ui` |
| **Message** | `docs(platform): plan publish ui` |
| **Pushed to `origin/main`** | Yes — `0bda54c` on `main` |
| **Follow-up commits** | None expected |

## 12. Remaining Caveats / Follow-Up

- Sprint 187 preflight: signed-in owner preview browser spot-check.
- Sprint 181 HTTP 200 publish capture caveat unchanged.
- `pnpm prisma generate` Windows EPERM may still occur.

## 13. Recommended Next Sprint

**Verdict: Planning complete — proceed to implementation scaffold**

**Sprint 187 — Publish UI Scaffold**

- Implement `EditorPublishControls` (or equivalent) on persisted editor per [`publish-ui-planning.md`](publish-ui-planning.md).
- **Preflight:** owner preview signed-in browser spot-check.
- **Then:** Sprint 188 — Publish UI Review.

**Do not** start public routes or `Site.slug` until publish UI is reviewed.
