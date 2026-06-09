# AtlasFront Sprint 146 Report — Auth Provider And Session Strategy Planning

## 1. Preflight

- **Starting commit:** `8c22874` — `docs(platform): finalize Sprint 145 report metadata` (feature `8c6f190`)
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `package.json`, `src/app/` (no auth routes, no middleware), `platform/editor/page.tsx`, `schema-demo/page.tsx`, `site-schema.ts`, `page-schema.ts`, `editor-draft-workspace.tsx`, editable hero/page-hero panels, site/page schema defaults
- **Docs inspected:** Sprint 145/144/143 planning + reports, editor shell architecture, visual builder architecture, strategic direction, gated-work registry, core-boundary, public-usage matrix, framework backlog, hub docs. **`docs/contributor-handoff.md` absent — not recreated.**
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Planning

- **Answer:** Auth must provide server-verifiable **internal `userId` + email**; **`ownerUserId`** maps to **UserRecord**; **Auth.js (NextAuth v5)** preferred direction; **`/platform/editor`** stays pre-auth; **`/app/sites/[siteId]/editor`** requires session + ownership; owner-only v1.
- No packages, login, middleware, or fake users added.
- **No source changes** — docs-only planning.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/auth-provider-session-strategy-planning.md` | Durable Sprint 146 auth/session strategy |
| `docs/auth-provider-session-strategy-planning-report.md` | Sprint 146 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 146 complete; Sprint 147 pointer |
| `docs/site-page-draft-data-model-planning.md` | Auth provider direction cross-reference |
| `docs/auth-site-ownership-architecture-planning.md` | Session strategy alignment |
| `docs/draft-persistence-architecture-planning.md` | Dependency map update |
| `docs/public-usage-matrix.md` | Auth planning status |

## 5. Planning Areas Covered

### Auth Strategy Purpose

Map sessions to ownerUserId for load/save authorization — planning only.

### Required Session Capabilities

Internal userId + email; displayName optional.

### Provider Evaluation Criteria

Auth.js preferred; Clerk/Supabase/Better Auth documented as alternatives.

### Session Access Boundary

Session on /app/sites/* and future APIs; not on /platform/editor or schema-demo.

### Route Protection Strategy

Per-route server auth + ownership; middleware optional later.

### Owner Authorization Flow

Load and save both verify SiteRecord.ownerUserId === session.userId.

### Internal User Model Boundary

UserRecord + provider identity mapping; ownerUserId = internal id.

### Account / Team Deferral

Owner-only v1.

### Anonymous / Demo Boundary

No anonymous persisted drafts; platform editor local-only.

### Auth And Onboarding Boundary

Auth before owned record creation; template copy unchanged from Sprint 145.

### Auth Provider Vs Database Timing

Auth.js direction now; adapter when database sprint runs; JWT possible for early dev.

### Security / Privacy Requirements

siteId not auth; server validates all reads/writes.

### Save API Dependency

Save needs session.userId, owner check, updatedByUserId.

### Provider Recommendation / Decision

**Auth.js (NextAuth v5)** preferred direction — sufficient clarity for next sprint.

### Next Sprint Decision

Sprint 147 — Draft Save Boundary Planning.

### Deferrals

Documented in planning doc §16.

## 6. Guardrail Confirmation

All guardrails confirmed — no auth implementation, fake users, contributor-handoff recreation, or editor regressions. Contact 501 preserved.

## 7. Verification Results

- **git status:** Clean before Sprint 146 doc edits
- **lint / typecheck / build:** Pass
- **build route output:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **source-boundary / forbidden implementation:** No auth/DB/save in `src/` or `package.json`
- **auth planning search:** Documented in new planning doc
- **schema-demo / editor preservation:** Pass
- **contributor handoff removal check:** absent as expected
- **contact/provider search:** 501 unchanged

## 8. Commit

- **Commit created:** Yes (at push time)
- **Primary commit hash:** `3f60eea`
- **Commit message:** `docs(platform): plan auth provider session strategy`
- **Pushed to main:** Yes

## 9. Remaining Caveats / Follow-Up

- Auth.js OAuth providers and session storage mode (JWT vs DB) decided at implementation.
- Database adapter choice waits for storage sprint.
- Login/signup UI not designed.

## 10. Recommended Sprint 147

**AtlasFront Sprint 147 — Draft Save Boundary Planning**

Session requirements and Auth.js direction are clear enough to plan future draft load/save HTTP contracts without installing auth yet.
