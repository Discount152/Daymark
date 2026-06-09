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

1. **Phase 1 — Bootstrap. _(done)_** Copy the working tree into the Daymark repo, reconfigure identity (package name, port 3001, env, README/start-here), and get gates green: `lint`, `typecheck`, `test`, `build`. AtlasFront is left untouched.
2. **Phase 3 — Strip AtlasFront. _(done)_** Remove platform/product code (`src/platform`, `src/app/app`, `src/app/platform`, `src/app/sign-in`, site/auth APIs, `auth.ts`, `prisma/`) and platform docs from AtlasFront; rewrite AtlasFront as framework-only. _(Run before Phase 2 to make the package boundary clean.)_
3. **Phase 2/4 — Consume the package. _(done)_** Daymark imports the framework from `@atlasfront/core` via a local `link:` to a sibling AtlasFront checkout, with `transpilePackages` compiling its raw TypeScript source. The duplicated framework code was deleted from Daymark. See **Consuming the framework locally** below.

## Consuming the framework locally

Daymark imports the presentational framework layer from **`@atlasfront/core`** (AtlasFront's package name). It links to a local checkout rather than a published package, so framework edits are picked up live.

**Required layout** — the two repos must sit side by side under a shared parent:

```
F:\Frameworks\
├─ AtlasFront\   # the @atlasfront/core package
└─ Daymark\      # this app (link: ../AtlasFront)
```

This co-location is **not optional**: Turbopack sandboxes module resolution to `turbopack.root`. Daymark sets `turbopack.root` to the shared parent (`next.config.ts`) so Turbopack can resolve the linked sibling. A checkout outside this layout will fail to build with `Module not found: @atlasfront/core/...`.

**Setup after clone/pull:**

```powershell
cd F:\Frameworks\Daymark
pnpm install      # recreates the link: junction to ../AtlasFront
pnpm db:generate  # regenerate the Prisma client
```

**What comes from the package vs. stays local:**

| From `@atlasfront/core` | Local to Daymark |
| ----------------------- | ---------------- |
| `components/*` | `config/*`, `content/*` |
| `features/*/components`, `features/*/types`, `features/*/lib` | `features/*/data` (content loaders) |
| `lib/cn`, `styles/globals.css` | `lib/metadata`, `lib/prisma`, `platform/*`, `app/*`, `types/*` |

**Tailwind v4:** `src/styles/globals.css` is a shim that re-imports the package theme and adds an `@source` pointing at the package so Tailwind scans the linked component classes (auto-detection is rooted at the consumer, which would otherwise miss them).

**Adding framework files:** when AtlasFront gains/removes/renames a file in its public surface (`components`, `features`, `lib`), run `pnpm generate-exports` **in the AtlasFront repo** to refresh its `exports` map, otherwise Daymark can't import the new subpath. Explicit per-file exports are required because no `exports` wildcard form resolves under TypeScript, Turbopack, and Node simultaneously.

## Local differences from AtlasFront

| Concern | AtlasFront | Daymark |
| ------- | ---------- | ------- |
| Dev port | 3000 | **3001** |
| Postgres host port | 5433 | **5434** (own DB) |
| Package name | `atlasfront` | `daymark` |
| OAuth callback | `http://localhost:3000/...` | `http://localhost:3001/api/auth/callback/google` |
