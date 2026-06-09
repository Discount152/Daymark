# AtlasFront Sprint 187 Report — Publish UI Scaffold

## 1. Preflight

- **Starting commit:** `481e72f` — `docs(platform): fix Sprint 186 report commit note`
- **Branch:** `main`
- **Working tree before changes:** Clean; `.cursor/` ignored
- **Pull status:** Already up to date with `origin/main`
- **Sprint 186 planning inspected:** [`publish-ui-planning.md`](publish-ui-planning.md), [`publish-ui-planning-report.md`](publish-ui-planning-report.md)
- **Owner preview docs inspected:** review, scaffold, planning reports
- **Publish backend docs inspected:** audit, API review, test harness, API scaffold, architecture planning
- **Source inspected:** `editor/page.tsx`, `editor-draft-workspace.tsx`, publish API, published preview, `prisma/schema.prisma`
- **Sprint 185 caveat preflight:** Signed-in owner preview browser spot-check **not completed** — Google OAuth requires manual sign-in; unsigned navigation redirects to `/sign-in` (expected). Source review clean; proceeded per sprint brief.
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

## 2. Summary Of Implementation

- **Shipped `EditorPublishControl`** on persisted editor only (`saveTarget` gate).
- **Button:** `Publish snapshot` — calls `POST /api/sites/[siteId]/publish` with no body.
- **Dirty block:** Disabled while `isDirty` or `isSaving`; helper **“Save your draft before publishing a snapshot.”**
- **422:** Issue list with severity, message, page/section/field context.
- **Success:** **“Published snapshot created”** + private preview link → `/app/sites/[siteId]/published-preview`; warnings shown when returned.
- **Errors:** Generic retry-safe copy; no false success claims.
- **Platform routes unchanged** — `/platform/editor` has no `saveTarget` → no publish UI.
- **No** public routes, `Site.slug`, app list status, or live/public copy.

**Brand context (docs only):** Atlas = umbrella; AtlasFront = framework; **Daymark** = placeholder name for the self-service builder/product layer (not final branding; no renames in this sprint).

## 3. Source Files Created

| File | Purpose |
| ---- | ------- |
| `src/platform/editor/editing/editor-publish-control.tsx` | Persisted editor publish UI + API client |

## 4. Source Files Updated

| File | Purpose |
| ---- | ------- |
| `src/platform/editor/editing/editor-draft-workspace.tsx` | Wire publish control below Save draft when `saveTarget` exists |
| `src/platform/editor/read-only-editor-shell.tsx` | Persisted editor top-bar copy references Publish snapshot |
| `src/app/app/sites/[siteId]/editor/page.tsx` | Metadata description updated |

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/publish-ui-scaffold-report.md` | Sprint 187 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/publish-ui-planning.md` | Sprint 187 scaffold status |
| `docs/owner-published-preview-review-report.md` | Forward pointer |
| `docs/publish-api-review-report.md` | Forward pointer |
| `docs/publish-feature-audit-2026-06-08.md` | Next step |
| `README.md` | Sprint 187 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 187 entry |
| `docs/framework-backlog.md` | Scaffold done; review next |
| `docs/core-boundary.md` | Sprint 187 note |
| `docs/public-usage-matrix.md` | Publish UI shipped row |

## 7. Main Sprint Areas Covered

- Placement near Save draft in builder panel
- `saveTarget` gate — no publish on platform editor
- Dirty/saving disabled states
- API integration (POST, no body)
- Validation failure + success + warning + error UI
- Private preview link only
- Double-submit guard via `isPublishing`

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| Publish UI only in persisted editor | Yes — `saveTarget` gate |
| No publish on `/platform/editor` | Yes |
| Dirty blocks publish | Yes |
| No public/live/share copy | Yes |
| No public `/sites` route | Yes |
| No `Site.slug` | Yes |
| No app list status | Yes |
| Contact 501 preserved | Yes |
| `docs/agent-handoff.md` not recreated | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass (after removing setState-in-effect) |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 11/11 |
| `pnpm build` | Pass |
| `Publish snapshot` in `src/` | Present in `editor-publish-control.tsx` |
| Live/public URL grep | No matches in publish UI |
| `Site.slug` in `prisma/` | None |

## 10. Runtime / Manual QA Notes

| Scenario | Result |
| -------- | ------ |
| **17.1 Owner preview spot-check** | **Not completed** — unsigned → sign-in redirect; OAuth manual |
| **17.2–17.5 Editor publish flows** | **Source-verified**; signed-in browser QA deferred |
| **17.6 Platform boundary** | **Source-verified** — `EditorPublishControl` only when `saveTarget` |

## 11. Commit

| Field | Value |
| ----- | ----- |
| **Hash** | `969e66c` — `feat(platform): scaffold publish ui` |
| **Message** | `feat(platform): scaffold publish ui` |
| **Pushed to `origin/main`** | Yes — `969e66c` on `main` |

## 12. Remaining Caveats / Follow-Up

- Signed-in editor publish + preview spot-check recommended in Sprint 188 review.
- Sprint 181 HTTP 200 publish capture caveat unchanged.
- `pnpm prisma generate` Windows EPERM may still occur.

## 13. Recommended Next Sprint

**Verdict: Healthy Enough To Build On**

**Sprint 188 — Publish UI Review** — complete ([`publish-ui-review-report.md`](publish-ui-review-report.md)). **Next:** Sprint 189 — Public Route Model Planning.
