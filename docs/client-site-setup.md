# Client site setup (manual)

AtlasFront is a **reusable website framework/starter**—not a hosted CMS or project generator. A new client site starts by **copying, forking, or cloning** this repo, then replacing starter/demo content and configuration.

There is **no CLI scaffold** in Core today. Follow the **canonical fork procedure** in [`client-fork-procedure.md`](client-fork-procedure.md), then use this doc for post-fork setup, env, and deploy steps.

See also: [`local-preview-checklist.md`](local-preview-checklist.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`framework-roadmap.md`](framework-roadmap.md), [`starter-freeze-policy.md`](starter-freeze-policy.md), [`core-boundary.md`](core-boundary.md), [`core-api.md`](core-api.md), [`feature-module-contract.md`](feature-module-contract.md), [`customization-map.md`](customization-map.md), [`framework-vs-starter.md`](framework-vs-starter.md), [`qa-checklist.md`](qa-checklist.md), [`template-readiness-audit.md`](template-readiness-audit.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md), [`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md), [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md), [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`assets-and-media.md`](assets-and-media.md).

## Purpose

AtlasFront provides:

- Reusable components, layouts, sections, and form primitives
- Marketing route patterns (services, gallery, FAQ, contact, legal, etc.)
- Metadata, sitemap, and robots helpers
- TypeScript-first content architecture

The **demo site** in this repo proves the framework works. For a real client, you replace demo copy, config, and assets while keeping reusable framework code intact.

**Before creating a client fork**, complete [`client-intake-packet.md`](client-intake-packet.md) (identity, scope, contact/legal decisions, assets, deployment). **Create the copy** with [`client-fork-procedure.md`](client-fork-procedure.md). **Before local stakeholder review**, run [`local-preview-checklist.md`](local-preview-checklist.md). **Before public launch**, run [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

## Create a local copy (fork without Git history)

**Canonical procedure:** [`client-fork-procedure.md`](client-fork-procedure.md) (clone + remove origin, or robocopy). Summary below—see that doc for remote safety, baseline verification, and customization zones.

For a new client repo, copy the project **outside** AtlasFront Core. Exclude build artifacts and Git metadata:

```powershell
robocopy "C:\path\to\AtlasFront" "C:\path\to\client-site" /E /XD node_modules .next .git
```

Robocopy exit codes `0–7` mean success. Then `cd` into the client folder, run `git init` (or connect to a new remote), and continue setup there.

**Do not** copy `node_modules` or `.next`—run `pnpm install` fresh in the client folder.

Validated in [`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md) (Sprint 010) and [`dry-runs/controlled-client-fork-validation.md`](dry-runs/controlled-client-fork-validation.md) (Sprint 024).

## Basic setup flow

1. **Create a repo for the client project** — fork/clone/copy AtlasFront into a new Git repository (one repo per client site today).
2. **Install dependencies** — `pnpm install`
3. **Environment** — copy `.env.example` to `.env.local`
4. **Public site URL** — set `NEXT_PUBLIC_SITE_URL` to the client’s production origin (use `http://localhost:3000` locally)
5. **Site config** — update `src/config/site.config.ts` (business name, email, phone, address, social links)
6. **Theme notes** — review `src/config/theme.config.ts` and token values in `src/styles/globals.css` if the brand palette differs
7. **Navigation** — edit `src/config/navigation.config.ts`
8. **Footer links** — edit `src/config/footer.config.ts`
9. **SEO defaults** — review `src/config/seo.config.ts`
10. **Feature flags** — adjust `src/config/features.config.ts` if toggling roadmap modules in copy
11. **Replace content** — edit files under `src/content/` (see [`customization-map.md`](customization-map.md))
12. **Replace assets** — add logos, favicons, and images under `public/` (see [`assets-and-media.md`](assets-and-media.md))
13. **Review routes** — walk every route in [`qa-checklist.md`](qa-checklist.md); remove or hide pages the client does not need only after confirming nav/footer links
14. **Verify** — `pnpm lint`, `pnpm typecheck`, `pnpm build`
15. **Manual QA** — run [`local-preview-checklist.md`](local-preview-checklist.md) and [`qa-checklist.md`](qa-checklist.md) (routes, contact stub behavior, responsive smoke, sitemap/robots)
16. **Deploy** — follow [`deployment-runbook.md`](deployment-runbook.md) and [`first-deploy-checklist.md`](first-deploy-checklist.md); set production `NEXT_PUBLIC_SITE_URL`

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

Optional polish: `pnpm format`

## Port conflicts

If `pnpm dev` reports port 3000 in use, either reuse the running server or stop the current PID:

```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
pnpm dev
```

Inspect the **current** PID—do not kill a stale PID from an old session report.

## What to customize (and what not to)

### Usually client-specific

| Area | Location |
| ---- | -------- |
| Copy & records | `src/content/` |
| Business identity, nav, SEO | `src/config/` |
| Static assets | `public/` |
| Environment | `.env.local` |

### Usually framework (change only if it helps every future site)

| Area | Location |
| ---- | -------- |
| UI primitives | `src/components/ui/` |
| Layout & sections | `src/components/layout/`, `src/components/sections/` |
| Feature UI & data seams | `src/features/` |
| Shared helpers | `src/lib/` |
| Design tokens | `src/styles/` |

**Rule:** Do not edit reusable framework components for one client’s copy or branding unless the improvement should ship back to AtlasFront Core for all projects.

See [`framework-vs-starter.md`](framework-vs-starter.md) for the full boundary.

## Contact form (current behavior)

The contact form **POSTs to `/api/contact`**. Delivery is a **stub**: valid submissions return **501** with `CONTACT_DELIVERY_NOT_CONFIGURED`. The UI shows an honest “not configured” message—**no email is sent**.

Real provider integration (Resend, SMTP, etc.) is **future work**, not part of manual client setup today.

## Sitemap & robots

- `/sitemap.xml` — generated from `src/app/sitemap.ts` + service slugs
- `/robots.txt` — generated from `src/app/robots.ts`

Both use `siteConfig.url` / `NEXT_PUBLIC_SITE_URL`. Set the env var before production deploy.

## What remains future work

- Project generator / CLI scaffold
- Monorepo or shared `@atlasfront/*` packages
- CMS sync, admin, auth, ecommerce, booking
- Real contact email/CRM delivery
- Maintenance automation and AI-assisted workflows

Documented in [`project-direction.md`](project-direction.md) Phases 2–4.

## After setup

- Keep client repos independent; merge framework improvements from AtlasFront Core deliberately.
- Run [`qa-checklist.md`](qa-checklist.md) before every handoff or release tag.
