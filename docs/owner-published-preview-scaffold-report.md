# AtlasFront Sprint 184 Report — Owner Published Preview Scaffold

## 1. Preflight

- **Starting commit:** `275f8d5` — `docs(platform): fix Sprint 183 report commit note`
- **Branch:** `main`
- **Working tree before changes:** Clean; `.cursor/` ignored
- **Pull status:** Already up to date with `origin/main`
- **Sprint 183 planning inspected:** [`owner-published-preview-planning.md`](owner-published-preview-planning.md), [`owner-published-preview-planning-report.md`](owner-published-preview-planning-report.md)
- **Publish foundation inspected:** [`publish-feature-audit-2026-06-08.md`](publish-feature-audit-2026-06-08.md), [`publish-api-review-report.md`](publish-api-review-report.md), [`publish-validation-test-harness-report.md`](publish-validation-test-harness-report.md), [`publish-api-scaffold-report.md`](publish-api-scaffold-report.md), [`publish-architecture-planning.md`](publish-architecture-planning.md)
- **Source inspected:** `src/app/app/sites/[siteId]/editor/page.tsx`, `require-site-owner.ts`, `src/platform/publishing/`, `src/platform/rendering/`, `prisma/schema.prisma`
- **Baseline checks before edits:** `pnpm prisma validate`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` — pass

## 2. Summary Of Implementation

- **Shipped authenticated owner-only preview route** at `/app/sites/[siteId]/published-preview` with optional `?page=<pageId>`.
- **Auth/ownership:** `requireSiteOwner(siteId, callbackUrl)` — unsigned → sign-in redirect; non-owned/missing → `notFound()`.
- **Data source:** Latest `PublishedSnapshot` for `siteId` by `publishedAt desc`, then `createdAt desc` tie-break; **never** reads `PageDraft`.
- **Parsing:** `parsePublishedSnapshotPayloadJson`, `getPublishedHomePage`, `getPublishedPageById` via `resolveOwnerPublishedPreviewFromSnapshot()`.
- **Rendering:** `SchemaPageRenderer` inside new `OwnerPublishedPreviewShell` — private banner, last published date, snapshot id, editor link, snapshot page nav under preview base path.
- **States:** No-snapshot empty state, invalid snapshot error state, invalid `?page=` fallback to home with message.
- **Honesty:** Private owner preview copy only; `robots: noindex`; no public URL, live site, share, or publish button.
- **Not shipped:** Publish UI, public routes, `Site.slug`, route generation.

## 3. Source Files Created

| File | Purpose |
| ---- | ------- |
| `src/app/app/sites/[siteId]/published-preview/page.tsx` | Owner-only preview route |
| `src/platform/publishing/resolve-owner-published-preview.ts` | Snapshot parse + page selection resolver |
| `src/platform/publishing/owner-published-preview-shell.tsx` | Private preview chrome + empty/error states |

## 4. Source Files Updated

None.

## 5. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/owner-published-preview-scaffold-report.md` | Sprint 184 evidence report |

## 6. Docs Updated

| Doc | Why |
| --- | --- |
| `docs/owner-published-preview-planning.md` | Sprint 184 scaffold status |
| `docs/publish-architecture-planning.md` | Phase 1 route shipped |
| `docs/publish-feature-audit-2026-06-08.md` | Next step after scaffold |
| `README.md` | Sprint 184 complete |
| `docs/start-here.md` | Current status |
| `docs/documentation-map.md` | Sprint 184 entries |
| `docs/framework-backlog.md` | Scaffold done; review next |
| `docs/core-boundary.md` | Sprint 184 note |
| `docs/public-usage-matrix.md` | Owner preview shipped row |

## 7. Main Sprint Areas Covered

### Route contract

- `/app/sites/[siteId]/published-preview` — authenticated `/app` only; `siteId` not slug.

### Auth and ownership

- `requireSiteOwner()` before snapshot query.

### Latest snapshot loading

- `prisma.publishedSnapshot.findFirst({ where: { siteId }, orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }] })`.

### No-snapshot state

- `OwnerPublishedPreviewEmptyState` — honest copy; editor link; no publish button.

### Snapshot parsing

- Existing publishing helpers; `invalid_snapshot` error state on parse/home failure.

### Rendering

- `SchemaPageRenderer` + `OwnerPublishedPreviewShell` wrapping `SchemaPreviewShell` with owner-specific banner.

### Page selection

- `?page=<pageId>`; default home; invalid page → home + status message.

### Preview navigation

- `SchemaDemoPageNav` via shell with `pageNavBasePath` = preview route; `?page=` links only.

## 8. Guardrail Confirmation

| Guardrail | Status |
| --------- | ------ |
| No publish UI/button | Yes |
| No public `/sites` route | Yes — build shows no public `/sites/*` |
| No `Site.slug` column | Yes |
| No route generation | Yes |
| Preview reads snapshots only (not drafts) | Yes — source-verified; no `PageDraft` import on route |
| No public/live URL copy in new code | Yes |
| Contact 501 preserved | Yes — `CONTACT_DELIVERY_NOT_CONFIGURED` unchanged |
| `docs/agent-handoff.md` not recreated | Yes |
| `.cursor/` not committed | Yes |

## 9. Verification Results

| Check | Result |
| ----- | ------ |
| `pnpm prisma validate` | Pass |
| `pnpm lint` | Pass |
| `pnpm typecheck` | Pass |
| `pnpm test` | Pass — 11/11 |
| `pnpm build` | Pass — `/app/sites/[siteId]/published-preview` listed as dynamic route |
| `published-preview` grep in `src/app` | Route + page present |
| `publicUrl\|liveUrl\|Live site\|Visit live` in `src/` | No matches |
| `CONTACT_DELIVERY_NOT_CONFIGURED` in contact API | Present |
| `Site.slug` in `prisma/schema.prisma` | Not present |

## 10. Runtime / Manual QA Notes

- **Unauthenticated access:** Source-verified — `requireSiteOwner` redirects to `/sign-in?callbackUrl=...` when session missing. Full browser redirect not re-run this sprint (no active dev session in agent context).
- **Non-owned/missing site:** Source-verified — `notFound()` when site not owned.
- **No snapshot:** Source-verified — empty state component; no publish button.
- **Valid snapshot:** Source-verified — resolver + `SchemaPageRenderer` path; private shell copy.
- **Page selection:** Source-verified — `resolveOwnerPublishedPreviewFromSnapshot` handles valid/invalid `?page=`.
- **Draft divergence:** Source-verified — route queries `PublishedSnapshot` only; no `PageDraft` reads.

**Verdict:** Source clean; runtime browser QA deferred to Sprint 185 review.

## 11. Commit

| Field | Value |
| ----- | ----- |
| **Hash** | `a3eae69` — `feat(platform): scaffold owner published preview` |
| **Message** | `feat(platform): scaffold owner published preview` |
| **Pushed to `origin/main`** | Yes — `a3eae69` on `main` |
| **Follow-up commits** | `docs(platform): fix Sprint 184 report commit note` (metadata) |

## 12. Remaining Caveats / Follow-Up

- `pnpm prisma generate` Windows EPERM rename issue may still occur (non-blocking).
- Sprint 181 HTTP **200** on live publish route not reliably captured — unchanged.
- Publish route HTTP contract tests still deferred.
- Sprint 185 review complete — see [`owner-published-preview-review-report.md`](owner-published-preview-review-report.md).

## 13. Recommended Next Sprint

**Sprint 185 — Owner Published Preview Review** — complete. **Sprint 186 — Publish UI Planning** — complete ([`publish-ui-planning.md`](publish-ui-planning.md)). **Next:** Sprint 187 — Publish UI Scaffold.

**Verdict: Healthy Enough To Build On** (scaffold); review confirmed in Sprint 185.
