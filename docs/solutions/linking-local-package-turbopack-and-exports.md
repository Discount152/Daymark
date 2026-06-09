# Consuming a local raw-source package under Next 16 (Turbopack) + TS + Vitest

**Date:** 2026-06 · **Area:** build/tooling, monorepo-lite, Tailwind v4
**Applies when:** one app (`Daymark`) imports another local package's **raw TypeScript
source** (`@atlasfront/core`) via a pnpm `link:` + `transpilePackages`, rather than a
compiled `dist` or a published package.

## Problem

Two independent failures showed up when wiring `Daymark` to a linked `@atlasfront/core`:

1. **Turbopack build/dev:** `Module not found: Can't resolve '@atlasfront/core/...'`,
   even though the junction existed and TypeScript resolved the same imports fine.
2. **Resolving the package's subpaths:** no single `exports` wildcard form worked across
   all toolchains at once.

## Root causes

1. **Turbopack sandboxes module resolution to `turbopack.root`.** With
   `turbopack.root` pinned to the app dir (`F:\Daymark`), Turbopack refuses to read files
   whose real path is *outside* that root — and a pnpm `link:`/junction resolves to the
   sibling's real path (`F:\Frameworks\AtlasFront`). TypeScript doesn't care about
   `turbopack.root`, so typecheck passed while the build failed. (Webpack also follows the
   junction, but Turbopack is the Next 16 default and we didn't want to opt out.)

2. **No `exports` wildcard resolves under TS + Turbopack + Node (Vitest) simultaneously:**
   - `"./*": "./src/*"` → TypeScript won't extension-substitute `.tsx` → typecheck fails.
   - `"./*": ["./src/*.ts", "./src/*.tsx"]` → TS passes, but Turbopack **and** Node/Vitest
     don't resolve the array+wildcard → build/test fail.
   - **Explicit per-file targets** (`"./components/ui/button": "./src/components/ui/button.tsx"`)
     → resolve everywhere. ✅

## Fix

- **Co-locate the repos** under a shared parent and point `turbopack.root` at it, so the
  linked sibling is *inside* the root:

  ```
  F:\Frameworks\{AtlasFront, Daymark}
  ```
  ```ts
  // Daymark next.config.ts
  turbopack: { root: path.resolve(__dirname, "..") }
  ```
  Do **not** widen the root to a drive root (`F:\`) — Turbopack will treat the whole
  (messy) drive as the workspace and it re-triggers the stray-lockfile worker leak.

- **Generate an explicit `exports` map** in the package from its public surface
  (`scripts/generate-exports.mjs` → `pnpm generate-exports`). Re-run when files are
  added/removed/renamed in `components`/`features`/`lib`.

- **Tailwind v4:** the consumer's CSS entry must add an `@source` for the linked package
  (auto-detection is rooted at the consumer and skips `node_modules`/linked dirs):
  ```css
  @import "@atlasfront/core/styles/globals.css";
  @source "../../node_modules/@atlasfront/core/src/**/*.{ts,tsx}";
  ```

## How to verify

- `pnpm typecheck && pnpm lint && pnpm test && pnpm build` all green in the **consumer**.
- `pnpm dev` boots; package-rendered routes (e.g. `/services`) return 200; **node process
  count stays low** (a runaway count = `turbopack.root` misdetection again).
- Generated CSS contains theme-mapped utilities (e.g. `bg-background`), proving the package
  theme + `@source` scan are active.

## Gotchas worth remembering

- Moving the app dir on Windows can fail with `Access denied` if shells/editor watchers
  hold a handle. `robocopy /MOVE` works file-by-file where `Move-Item`/rename can't.
- Delete pnpm `node_modules` with `cmd /c rmdir /s /q` (does **not** follow junctions) —
  `Remove-Item -Recurse` can traverse a junction and delete the link **target**.
- After a fresh install, regenerate the Prisma client (`pnpm db:generate`) or the build
  fails at the type-check step with `@prisma/client has no exported member 'Prisma'`.
