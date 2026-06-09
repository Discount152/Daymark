# Deployment runbook

Practical guide for deploying an **AtlasFront-based client site** safely. Host-agnostic by default; platform notes where helpful.

Related: [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md) (step 10), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`client-site-setup.md`](client-site-setup.md), [`assets-and-media.md`](assets-and-media.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`qa-checklist.md`](qa-checklist.md).

---

## Purpose

This runbook helps you go from a configured client fork to a verified production deployment without skipping environment, URL, or QA steps.

AtlasFront is a **manual starter**—there is no managed deploy pipeline in Core. You own the hosting account, env vars, and verification.

**Launch gate:** Run deployment only after **launch sign-off** and **go-live decision** are **Green** or **Yellow-accepted** per [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md) (`CLIENT-LAUNCH-SIGNOFF.md`, `CLIENT-GO-LIVE-DECISION.md` in the client fork). Scope approval ([`client-approval-signoff-workflow.md`](client-approval-signoff-workflow.md)) is **not** sufficient. After deploy, complete [`post-launch-client-handoff-maintenance-intake.md`](post-launch-client-handoff-maintenance-intake.md).

---

## Pre-deploy checklist

Before connecting production hosting:

- [ ] Client **content** replaced in `src/content/`
- [ ] Client **config** replaced in `src/config/` (especially `site.config.ts`, nav, footer, SEO)
- [ ] **Legal placeholders** replaced with counsel-approved privacy/terms (not demo copy)
- [ ] **`NEXT_PUBLIC_SITE_URL`** ready for production origin
- [ ] **Public assets** replaced (logo, favicon, gallery images — see [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`assets-and-media.md`](assets-and-media.md))
- [ ] **Favicon** checked in browser tab ([`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md))
- [ ] **Open Graph** image checked or intentionally deferred (document if deferred — same guide)
- [ ] **Visual assets** reviewed per [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) (favicon, OG, gallery, logo)
- [ ] **Contact form limitation** understood: **501 stub**, no email delivery yet
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm build` pass locally
- [ ] [`qa-checklist.md`](qa-checklist.md) and [`starter-readiness-checklist.md`](starter-readiness-checklist.md) complete

---

## Environment setup

### Files

| File | Purpose |
| ---- | ------- |
| `.env.example` | Committed template—**public vars only** |
| `.env.local` | Local overrides—**never commit** |

Copy template:

```bash
cp .env.example .env.local
```

### `NEXT_PUBLIC_SITE_URL`

**Required for correct absolute URLs in production.**

Controls:

- `metadataBase` and canonical URLs (`src/lib/metadata.ts`)
- Open Graph page URLs
- `/sitemap.xml` `<loc>` values (`src/app/sitemap.ts`)
- `/robots.txt` `Sitemap:` line (`src/app/robots.ts`)

All read from `siteConfig.url`, which resolves to:

```ts
process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
```

| Environment | Example value |
| ------------- | ------------- |
| Local dev | `http://localhost:3000` |
| Preview | `https://your-project.vercel.app` |
| Production | `https://clientdomain.com` |

**Rules:**

- Use the **canonical public origin** (scheme + host, no trailing path).
- Set the same variable on your hosting provider for preview and production as appropriate.
- **Do not commit** `.env.local`.
- **Do not commit secrets.** Sprint 009 has **no provider secrets** (no email, analytics, or CMS keys in Core).

After changing `NEXT_PUBLIC_SITE_URL`, rebuild and redeploy—metadata routes are generated at build time.

---

## Build commands

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm dev          # local verification only
```

Production hosting typically runs `pnpm install` + `pnpm build` (or equivalent) on the server/CI.

---

## Generic deployment flow

1. **Push** final changes to GitHub (or your Git remote).
2. **Connect** the repository to your hosting provider.
3. **Set build command:** `pnpm build` (ensure Node/pnpm versions match local).
4. **Set install command:** `pnpm install` (or enable Corepack for pnpm).
5. **Set framework preset** if the host asks (Next.js App Router).
6. **Add environment variables** — at minimum `NEXT_PUBLIC_SITE_URL` for preview/production.
7. **Deploy preview** (branch or PR deployment).
8. **Verify preview** — routes, sitemap, robots, contact stub, mobile smoke (see Post-deploy QA).
9. **Promote to production** (merge + production deploy or alias custom domain).
10. **Verify production** — URLs, forms, sitemap, robots, metadata (see below).

Use [`first-deploy-checklist.md`](first-deploy-checklist.md) as a tick-list during this flow.

---

## Hosting notes

### Vercel (common default for Next.js)

- Next.js-native; usually auto-detects framework settings.
- Set **`NEXT_PUBLIC_SITE_URL`** in Project → Settings → Environment Variables for **Preview** and **Production**.
  - Preview: use the preview URL until a custom domain is attached.
  - Production: use `https://yourclient.com` (no trailing slash).
- After deploy, verify `/sitemap.xml` and `/robots.txt` use the production origin.
- Custom domain: connect DNS in Vercel; update `NEXT_PUBLIC_SITE_URL` to match the canonical domain.

### Cloudflare Pages / Workers

- May require platform-specific Next.js adapter or runtime choices.
- **Do not assume compatibility** without checking current Next.js + Cloudflare deployment docs for your Next version.
- Document the chosen deployment path in the **client repo** when selected.
- This runbook does not prescribe a Cloudflare setup—validate before committing a client to that host.

### Other hosts

Any host must support the **Next.js App Router runtime** your project uses (SSR/API routes for `/api/contact`, metadata routes for sitemap/robots).

Requirements checklist for any host:

- Node.js version compatible with Next 16
- pnpm (or adapt install to npm with lockfile care)
- Environment variable support for build and runtime
- HTTPS on production domain

---

## Post-deploy QA

On **preview** and **production**:

| Check | How |
| ----- | --- |
| Homepage | `/` loads, nav/footer work |
| All marketing routes | See [`qa-checklist.md`](qa-checklist.md) |
| Valid service slug | e.g. `/services/brand-positioning` → 200 |
| Invalid service slug | e.g. `/services/not-real` → not-found |
| Contact form | Valid submit → **not configured** message (501), not fake success |
| `/sitemap.xml` | `<loc>` URLs use production origin |
| `/robots.txt` | `Sitemap:` points to production `/sitemap.xml` |
| Metadata | View page source or share debugger; canonical/OG URLs match production — [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |
| Mobile | Resize or device mode; no horizontal scroll on core pages |
| Console | No repeating errors on navigation |

---

## Known current limitation — contact delivery

The contact form **does not send email**.

- UI POSTs to **`/api/contact`**
- Route intentionally returns **501** with `CONTACT_DELIVERY_NOT_CONFIGURED`
- UI shows an honest “not configured” message
- **No provider environment variables are required** — real delivery is not implemented

Provider boundary: [`contact-provider-contract.md`](contact-provider-contract.md). **When to implement:** [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) (Outcomes 1/2/3). **How to choose a provider (Outcome 3 only):** [`contact-provider-selection-criteria.md`](contact-provider-selection-criteria.md). Evidence: [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md).

**Provider env vars** are required **only after** contact delivery is implemented in a client fork — document them in that project’s runbook and `.env.example` during the implementation sprint, not in AtlasFront main today.

**Do not present contact delivery as production-ready** until a provider sprint implements real sending. For launch, ensure phone/email are visible and clients understand the form is a stub or wire delivery in a future sprint.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
| ------- | ------------ | --- |
| Sitemap shows `localhost` in production | `NEXT_PUBLIC_SITE_URL` not set on host | Set env var; redeploy |
| OG URLs wrong on social previews | `NEXT_PUBLIC_SITE_URL` not production | Set production URL; redeploy; clear cache — [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) |
| Build fails on host | Node/pnpm mismatch | Align versions with local; check build logs |
| `/api/contact` 501 on submit | Expected (stub) | Not a deploy bug—document for client |
| 404 on all routes | Wrong output directory / preset | Use Next.js preset on host |

---

## After first production deploy

- Capture known limitations for the client (contact stub, legal review status).
- Log follow-ups in client repo issues or project notes.
- Merge framework fixes from AtlasFront Core upstream when applicable.

---

*Runbook version: Sprint 009.*
