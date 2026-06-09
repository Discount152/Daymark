# Daymark

Daymark is a **self-service website builder** — sign in, create a site, edit it in a visual editor, and publish a snapshot you can privately preview. It is built on the **AtlasFront** framework (reusable Next.js components, sections, and feature modules).

> **Naming:** *Atlas* = umbrella/platform identity · *AtlasFront* = the reusable framework layer ([repo](https://github.com/Discount152/AtlasFront)) · *Daymark* = this product (placeholder name, not final branding).

## What works today

- **Google sign-in** (`/sign-in`) via Auth.js + Prisma adapter
- **App shell** at `/app` — lists the signed-in owner's sites
- **Create site** at `/app/sites/new` — seeds a Site + PageDraft rows; auto-generates a unique `Site.slug`
- **Persisted editor** at `/app/sites/[siteId]/editor` — edit hero/page-hero drafts, Save draft, dirty-state guard
- **Publish snapshot** — `POST /api/sites/[siteId]/publish` writes an immutable `PublishedSnapshot`
- **Private owner preview** at `/app/sites/[siteId]/published-preview` — renders the latest snapshot (owner-only)
- **Site preview inside Daymark** at `/sites/[siteSlug]` — preview route after publish (not final hosting; export coming later)
- **Dev tooling** at `/platform/editor` and `/platform/schema-demo` — local-only schema/editor scaffolds

**Not yet built:** website export packages, custom domains, contact-provider delivery (contact API is 501 stub).

## Quick start

```bash
pnpm install

# Database (Docker) — Daymark uses host port 5434
docker compose up -d

cp .env.example .env   # set AUTH_SECRET, AUTH_GOOGLE_ID/SECRET, DATABASE_URL
pnpm prisma migrate deploy
pnpm prisma generate

pnpm dev               # http://localhost:3001
```

Then open **http://localhost:3001/sign-in** and continue with Google. After sign-in you land on `/app`.

> Google OAuth: add the redirect URI `http://localhost:3001/api/auth/callback/google` to your Google Cloud OAuth client.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router, `src/`) + React 19 + React Compiler
- TypeScript (strict)
- Tailwind CSS v4
- Prisma 6 + PostgreSQL
- Auth.js (`next-auth` v5 beta) with the Prisma adapter
- Vitest
- pnpm

## Scripts

| Command          | Purpose                                  |
| ---------------- | ---------------------------------------- |
| `pnpm dev`       | Dev server on port **3001**              |
| `pnpm build`     | Production build                         |
| `pnpm start`     | Serve production build on port 3001      |
| `pnpm lint`      | ESLint                                   |
| `pnpm typecheck` | `tsc --noEmit`                           |
| `pnpm test`      | Vitest — publish validation + slug tests |
| `pnpm db:migrate`| `prisma migrate dev`                     |

## Project layout

- `src/app` — routes: marketing, `sign-in`, `app/*` (product), `platform/*` (dev tools), `api/*`
- `src/platform` — schema, render registry, editor, builder panels, publishing, sites (slug)
- `src/config`, `src/content`, `src/features/*/data`, `src/lib/metadata` — Daymark-local content and config
- Presentational UI — imported from `@atlasfront/core` (see [`MIGRATION.md`](docs/MIGRATION.md))
- `prisma` — schema + migrations (`Site`, `PageDraft`, `PublishedSnapshot`, auth models)
- `docs` — product planning, architecture, and sprint reports

## Documentation

- [`docs/start-here.md`](docs/start-here.md) — orientation and task routing
- [`docs/MIGRATION.md`](docs/MIGRATION.md) — split from AtlasFront and `@atlasfront/core` consumption
- [`docs/product-surface-public-route-strategy-planning.md`](docs/product-surface-public-route-strategy-planning.md) — Track A+B strategy (Sprint 2)
- [`docs/sprint-004-public-route-scaffold-report.md`](docs/sprint-004-public-route-scaffold-report.md) — Sprint 4 public routes
- [`docs/sprint-005-customer-journey-qa-report.md`](docs/sprint-005-customer-journey-qa-report.md) — Sprint 5 customer journey QA
- [`docs/sprint-006-customer-journey-repair-pass-report.md`](docs/sprint-006-customer-journey-repair-pass-report.md) — Sprint 6 copy/branding repair
- [`docs/sprint-009-preview-export-model-reframe-planning-report.md`](docs/sprint-009-preview-export-model-reframe-planning-report.md) — Sprint 9 preview/export planning
- [`docs/sprint-010-preview-copy-and-button-scaffold-report.md`](docs/sprint-010-preview-copy-and-button-scaffold-report.md) — Sprint 10 preview copy + editor button
- [`docs/preview-export-model-reframe-planning.md`](docs/preview-export-model-reframe-planning.md) — delivery model (preview + export handoff)
- [`docs/public-route-model-planning.md`](docs/public-route-model-planning.md) — planned public `/sites/[siteSlug]` model
- [`docs/site-slug-data-model-scaffold-report.md`](docs/site-slug-data-model-scaffold-report.md) — `Site.slug` foundation (legacy platform Sprint 190)

## Status

**Daymark Sprint 1–9 complete.** `/sites/[siteSlug]` is **site preview inside Daymark** (not final hosting); export handoff planned. **Next:** Sprint 10 — Preview Copy And Button Scaffold. See [`docs/preview-export-model-reframe-planning.md`](docs/preview-export-model-reframe-planning.md).
