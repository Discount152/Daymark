# AtlasFront Sprint 144 Report — Auth And Site Ownership Architecture Planning

## 1. Preflight

- **Starting commit:** `9ae839d` — `docs(platform): remove contributor handoff doc`
- **Working tree clean before changes:** Yes
- **Pull status:** Up to date with `origin/main`
- **Source inspected:** `page.tsx`, `read-only-editor-shell.tsx`, `editor-draft-workspace.tsx`, `update-section-prop-path.ts`, `editable-hero-section-panel.tsx`, `editable-page-hero-section-panel.tsx`, `page-schema.ts`, `site-schema.ts`, `site-schema-defaults.ts`, `get-site-schema-default.ts`, `site-page-collection.ts`, `schema-demo/page.tsx`, `src/app/` (no auth routes), `package.json`
- **Docs inspected:** Sprint 143 persistence planning/report, Sprint 142 cutline, Sprint 141/140 reports, first editable panel planning, editor shell architecture, visual builder architecture, strategic direction, `gated-work-registry.md`, `core-boundary.md`, `public-usage-matrix.md`, `framework-backlog.md`, hub docs. **`docs/contributor-handoff.md` — removed in `9ae839d`; not updated (intentional).**
- **Baseline checks run before edits:** `pnpm lint`, `pnpm typecheck`, `pnpm build` — pass

## 2. Summary Of Planning

- **Answer:** AtlasFront needs **User → SiteRecord → PageDraftRecord** ownership before honest save — **owner-only** v1, **no anonymous persisted drafts**, **`/platform/editor`** stays pre-auth scaffold, **authenticated editor** at **`/app/sites/[siteId]/editor`**, portable **`SiteSchema`** separate from ownership metadata.
- Auth provider, sessions, database, and save API remain deferred; Sprint 144 defines boundaries only.
- **No source changes** — docs-only planning.

## 3. Docs Created

| Doc | Purpose |
| --- | --- |
| `docs/auth-site-ownership-architecture-planning.md` | Durable Sprint 144 auth/ownership architecture |
| `docs/auth-site-ownership-architecture-planning-report.md` | Sprint 144 evidence |

## 4. Docs Updated

| Doc | Why |
| --- | --- |
| `README.md`, `docs/start-here.md`, `docs/documentation-map.md`, `docs/framework-backlog.md` | Sprint 144 complete; Sprint 145 pointer |
| `docs/draft-persistence-architecture-planning.md` | Cross-reference Sprint 144 complete |
| `docs/public-usage-matrix.md` | Ownership planning status |

## 5. Planning Areas Covered

### Auth / Ownership Purpose

Define who owns sites, who may save/publish — planning only; no auth exists now.

### Ownership Hierarchy

**User → SiteRecord → PageDraftRecord → (future) PublishedSnapshot** — Account/Team deferred.

### Site Identity Model

**SiteRecord** holds ownership/lifecycle; **SiteSchema** stays portable content; seeds never mutated.

### Page Ownership Model

Pages site-scoped; `(siteId, pageId)` composite key; v1 saves one page draft at a time.

### Draft Permission Model

Owner-only view/edit/save/publish for v1; collaborators/roles deferred.

### Auth Dependency Boundary

Production save requires auth; provider choice deferred; `/platform/editor` pre-auth; future editor at `/app/sites/[siteId]/editor`.

### Anonymous / Guest Draft Policy

No anonymous production persisted drafts; local-only guest/demo until explicitly planned.

### Route Boundary

`/platform/editor` and `/platform/schema-demo` preserved; persisted editing on authenticated app route.

### Data Model Boundary

User, SiteRecord, PageDraftRecord needed for first persistence; PublishedSnapshot deferred; no DB files.

### Save Authorization Boundary

Authenticated user + `ownerUserId` match + page belongs to site on every write.

### Publish Authorization Boundary

Owner-only conceptually; separate from save; implementation deferred.

### Security / Privacy Boundary

Drafts private to owner; site ID never sufficient auth; server validates ownership on read/write.

### Migration From Static Seeds

Copy `SiteSchemaDefault` into owned records on onboarding; never mutate seed defaults.

### First Implementation Dependency Chain

Sprint 145 data model → auth provider implementation → save scaffold → save UI → validation → publish.

### Deferrals

Auth, DB, save, autosave, publish, teams, billing, guest persisted drafts, domains — documented in planning doc §15.

## 6. Guardrail Confirmation

Confirm:

- **No auth:** Yes
- **No login/signup:** Yes
- **No sessions:** Yes
- **No middleware:** Yes
- **No database/ORM:** Yes
- **No persistence:** Yes
- **No save button:** Yes
- **No autosave:** Yes
- **No publish behavior:** Yes
- **No fake saved state:** Yes
- **No fake published state:** Yes
- **No fake account/user state:** Yes
- **No server actions:** Yes
- **No API save route:** Yes
- **No localStorage/sessionStorage/IndexedDB:** Yes
- **No route generation:** Yes
- **No CMS/admin/ecommerce:** Yes
- **No provider/contact implementation:** Yes
- **No drag/drop:** Yes
- **No move/reorder behavior:** Yes
- **No inline preview editing:** Yes
- **No wizard UI:** Yes
- **No editing for schema-demo:** Yes
- **No new editable section types:** Yes
- **No marketing-cta editing:** Yes
- **No FAQ/testimonials editing:** Yes
- **No repeatable field editing:** Yes
- **No style/layout editing:** Yes
- **No fake records:** Yes
- **No real client work:** Yes
- **/platform/editor preserved:** Yes
- **/platform/schema-demo preserved:** Yes
- **Editable hero scaffold preserved:** Yes
- **Editable page-hero scaffold preserved:** Yes
- **Existing page selection preserved:** Yes
- **Existing section selection preserved:** Yes
- **Existing selected preview feedback preserved:** Yes
- **Existing selected panel highlight/context preserved:** Yes
- **Existing panel layout order preserved:** Yes
- **Existing static routes preserved:** Yes
- **Contact 501 behavior preserved:** Yes

## 7. Verification Results

- **git status:** Clean before Sprint 144 doc edits
- **lint:** Pass
- **typecheck:** Pass
- **build:** Pass
- **build route output:** `ƒ /platform/editor`, `ƒ /platform/schema-demo`
- **removed-test search:** No `src/` artifacts
- **source-boundary search:** No auth/DB/session/save in source/package (planning docs may mention)
- **ownership planning search:** Terms documented in planning doc + hub docs
- **forbidden implementation search:** No auth/database/save in `src/` or `package.json`
- **schema-demo preservation search:** No auth/persistence/editable in schema-demo
- **existing editor behavior preservation search:** Editable scaffolds + selection preserved
- **contact/provider search:** `CONTACT_DELIVERY_NOT_CONFIGURED` / 501 unchanged

## 8. Commit

- **Commit created:** Yes (at push time)
- **Primary commit hash:** `2a9a90c`
- **Commit message:** `docs(platform): plan auth and site ownership`
- **Pushed to main:** Yes

## 9. Remaining Caveats / Follow-Up

- No save until data model + auth implementation exist.
- Auth provider not chosen — may need dedicated sprint if data model sprint does not cover session strategy.
- `/platform/editor` remains static seed scaffold until authenticated route ships.

## 10. Recommended Sprint 145

**AtlasFront Sprint 145 — Site And Page Draft Data Model Planning**

Ownership hierarchy and authorization boundaries are defined. The next blocker is concrete record shapes (`SiteRecord`, `PageDraftRecord`, keys, API contracts) before auth provider choice or save scaffold. Dev-only save without ownership remains rejected.
