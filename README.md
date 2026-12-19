# Daymark

Daymark is a **self-service website builder** — sign in, run a guided get-started wizard, edit drafts in a visual editor, publish a snapshot, and preview inside Daymark. It is built on the **AtlasFront** framework (reusable Next.js components, sections, and feature modules).

> **Naming:** *Atlas* = umbrella/platform identity · *AtlasFront* = the reusable framework layer ([repo](https://github.com/Discount152/AtlasFront)) · *Daymark* = this product (placeholder name, not final branding).

## What works today

- **Google sign-in** (`/sign-in`) and **Create account** (`/create-account`) via Auth.js + Prisma adapter
- **Email/password accounts** — verify email, create password, profile setup, forgot/reset password
- **Product homepage** at `/` — Open Design product-marketing direction via AtlasFront preset + sections; **Warm tint detached-transparent** marketing nav mega-menu (`0.12.0-alpha.0`)
- **App workspace** at `/app` — signed-in site list with draft/published status badges, **folder filter chips**, and **Manage sites**
- **Get-started wizard** at `/app/sites/new` — six archetypes, per-archetype branch questions, optional image URLs, weekly hours (local business), proof/review, personalized homepage draft
- **Redo setup** at `/app/sites/[siteId]/setup` — re-run the wizard; replaces homepage draft only (slug, status, snapshots preserved)
- **Site manager** — duplicate, delete, create/delete folders, move sites to folders (Manage sites modal)
- **Persisted editor** at `/app/sites/[siteId]/editor` — edit and **Save draft** for **hero**, **page-hero**, and **marketing-cta** sections; publish snapshot; dirty-state guard; first-run setup checklist after wizard
- **Publish snapshot** — `POST /api/sites/[siteId]/publish` writes an immutable `PublishedSnapshot`
- **Private owner preview** at `/app/sites/[siteId]/published-preview`
- **Site preview inside Daymark** at `/sites/[siteSlug]` — after publish (not final hosting; export planned)
- **Dev tooling** at `/platform/editor` and `/platform/schema-demo` — local-only scaffolds

**Editor gap (known):** `marketing-cta` is now editable. The wizard also generates `faq-preview` and sometimes `testimonials-preview`, which still render and publish but are **read-only in the editor today** — see [`docs/completion-loop-reality-audit.md`](docs/completion-loop-reality-audit.md).

**Not yet built:** website export packages, custom domains, contact-provider delivery (contact API is 501 stub), wizard file upload, final hosting.

## Quick start

```bash
pnpm install

# Database (Docker) — Daymark uses host port 5434
docker compose up -d

cp .env.example .env   # set AUTH_SECRET, AUTH_GOOGLE_ID/SECRET, DATABASE_URL
pnpm prisma migrate deploy
pnpm prisma generate   # also runs on postinstall

pnpm dev               # http://localhost:3001
```

Then open **http://localhost:3001/sign-in** and continue with Google. After sign-in you land on `/app`.

> Google OAuth: add the redirect URI `http://localhost:3001/api/auth/callback/google` to your Google Cloud OAuth client.

> If you change `prisma/schema.prisma`, run `pnpm db:generate` and restart the dev server so the Prisma client reloads.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router, `src/`) + React 19 + React Compiler
- TypeScript (strict)
- Tailwind CSS v4
- Prisma 6 + PostgreSQL
- Auth.js (`next-auth` v5 beta) with the Prisma adapter
- Vitest
- pnpm

## Scripts

| Command            | Purpose                                      |
| ------------------ | -------------------------------------------- |
| `pnpm dev`         | Dev server on port **3001**                  |
| `pnpm build`       | Production build                             |
| `pnpm start`       | Serve production build on port 3001          |
| `pnpm lint`        | ESLint                                       |
| `pnpm typecheck`   | `tsc --noEmit`                               |
| `pnpm test`        | Vitest — **108 tests** (onboarding, publish, sites, editor, auth) |
| `pnpm db:migrate`  | `prisma migrate dev`                         |
| `pnpm db:generate` | Regenerate Prisma client after schema changes |

## Project layout

- `src/app` — routes: marketing, `sign-in`, `app/*` (product), `platform/*` (dev tools), `api/*`, `sites/*` (tenant preview)
- `src/platform` — onboarding wizard, schema, render registry, editor, builder panels, publishing, sites
- `src/config`, `src/content`, `src/features/*/data`, `src/lib/metadata` — Daymark-local content and config
- Presentational UI — imported from `@atlasfront/core` (see [`MIGRATION.md`](docs/MIGRATION.md))
- `prisma` — schema + migrations (`User`, `Site`, `SiteFolder`, `PageDraft`, `PublishedSnapshot`, auth models)
- `docs` — product planning, architecture, sprint reports, solution notes

## Documentation

**Start here:**

- [`docs/start-here.md`](docs/start-here.md) — orientation and task routing
- [`docs/near-term-completion-loop-plan.md`](docs/near-term-completion-loop-plan.md) — active next moves (audit → editable sections → export)
- [`docs/completion-loop-reality-audit.md`](docs/completion-loop-reality-audit.md) — Sprint A audit + editability matrix

**Solutions (how shipped features work):**

- [`docs/solutions/onboarding-wizard.md`](docs/solutions/onboarding-wizard.md)
- [`docs/solutions/site-manager.md`](docs/solutions/site-manager.md)
- [`docs/solutions/redo-setup-wizard.md`](docs/solutions/redo-setup-wizard.md)

**Releases and versioning:**

- [`CHANGELOG.md`](CHANGELOG.md) — notable changes per release
- [`docs/versioning-policy.md`](docs/versioning-policy.md) — how Daymark releases are numbered and tagged
- [`docs/releases/daymark-release-ledger.md`](docs/releases/daymark-release-ledger.md) — release buckets + verification
- [`docs/releases/daymark-commit-inventory.md`](docs/releases/daymark-commit-inventory.md) — every commit classified
- [`docs/dependency-compatibility.md`](docs/dependency-compatibility.md) — Daymark ↔ AtlasFront compatibility matrix

**Migration and history:**

- [`docs/MIGRATION.md`](docs/MIGRATION.md) — split from AtlasFront and `@atlasfront/core` consumption
- [`docs/preview-export-model-reframe-planning.md`](docs/preview-export-model-reframe-planning.md) — preview + export delivery model (Sprint 9)
- Sprint reports under `docs/sprint-*` — historical evidence

## Status

**Current release:** `0.13.1-alpha.0` - AtlasFront `atlasfront-v0.11.1-alpha.0` compatibility for header/logo/nav baseline (requires AtlasFront `atlasfront-v0.11.1-alpha.0`). See [`CHANGELOG.md`](CHANGELOG.md) and [`docs/dependency-compatibility.md`](docs/dependency-compatibility.md).

**Phase 1 self-service ingestion and workspace (wizard, site manager, folders, redo setup, publish, in-Daymark preview) — shipped.**

**Product marketing (shipped):** Homepage PM visual system (`0.10.0`), mega-menu nav IA (`0.11.0`), Warm tint detached popovers (`0.12.0`).

**Next (authorized):** **Move 2 — Editable generated sections** continues with `faq-preview`, then `testimonials-preview` (`marketing-cta` shipped in `0.9.0-alpha.0`). See [`docs/completion-loop-reality-audit.md`](docs/completion-loop-reality-audit.md) for the editability matrix and slice order.


## Development Workflow
Built and maintained by **Bronson Murray** ([Bronson Murray](https://github.com/Discount152)) using AI-accelerated engineering workflows (**Cursor, Claude, ChatGPT, Codex, Gemini**) paired with human-led system architecture, automated testing (Vitest), and release management.

