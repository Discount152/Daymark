# Daymark migration notes

Daymark was split out of the combined **AtlasFront** repo so that:

- **AtlasFront** stays a reusable website **framework** (components, feature modules, starter/reference site, client-fork docs).
- **Daymark** owns the **product**: auth, database, the visual editor, publishing, and the signed-in app shell.

Dependency direction is always **Daymark → AtlasFront** (never the reverse).

## Origin

Fresh import (no git history carried over) from the AtlasFront working tree.

- Source repo: https://github.com/Discount152/AtlasFront
- Imported at AtlasFront commit: `61b0e31` (Sprint 190 — site slug data model scaffold)
- Import date: 2026-06

Sprint numbering **resets at Sprint 1** for Daymark. The Sprint 110–190 history referenced in the imported `docs/` belongs to the AtlasFront platform era and is retained here as background for the product code.

## Migration phases

1. **Phase 1 — Bootstrap (this commit).** Copy the working tree into the Daymark repo, reconfigure identity (package name, port 3001, env, README/start-here), and get gates green: `lint`, `typecheck`, `test`, `build`. AtlasFront is left untouched.
2. **Phase 2 — Workspace link.** Link Daymark to a local AtlasFront checkout via a pnpm workspace so framework code is imported rather than duplicated.
3. **Phase 3 — Strip AtlasFront.** Once Daymark passes gates and a manual sign-in works, remove platform/product code (`src/platform`, `src/app/app`, `src/app/platform`, `src/app/sign-in`, site/auth APIs, `auth.ts`, `prisma/`) and platform docs from AtlasFront; rewrite AtlasFront as framework-only.
4. **Phase 4 — Package.** Extract AtlasFront as an installable package (`@atlasfront/core`).

## Temporary duplication

Phase 1 deliberately copies AtlasFront framework code (`src/components`, `src/features`, `src/lib`, `src/styles`, `src/config`, `src/content`) plus the marketing routes so Daymark builds standalone. This duplication is removed in Phase 2/4. The inherited marketing site and AtlasFront branding in `src/config`/`src/content` are placeholders until Daymark ships its own marketing site.

## Local differences from AtlasFront

| Concern | AtlasFront | Daymark |
| ------- | ---------- | ------- |
| Dev port | 3000 | **3001** |
| Postgres host port | 5433 | **5434** (own DB) |
| Package name | `atlasfront` | `daymark` |
| OAuth callback | `http://localhost:3000/...` | `http://localhost:3001/api/auth/callback/google` |
