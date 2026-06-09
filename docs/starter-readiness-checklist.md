# Starter readiness checklist

Use before declaring AtlasFront ready for a **new client fork** or before tagging a **starter release**.

Run the full [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md) before a real client fork—this checklist covers **framework/starter** technical readiness. Complete [`client-intake-packet.md`](client-intake-packet.md) before fork work; use [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) before public launch.

Related: [`repeatability-readiness-gate.md`](repeatability-readiness-gate.md), [`client-intake-packet.md`](client-intake-packet.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`client-site-setup.md`](client-site-setup.md), [`template-readiness-audit.md`](template-readiness-audit.md), [`qa-checklist.md`](qa-checklist.md), [`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md).

---

## Technical readiness

- [ ] `pnpm lint` passes
- [ ] `pnpm typecheck` passes
- [ ] `pnpm build` passes
- [ ] `pnpm dev` starts (resolve port 3000 conflicts if needed)
- [ ] All core routes render (see [`qa-checklist.md`](qa-checklist.md))
- [ ] Invalid service slug returns not-found (`/services/not-real`)
- [ ] `/sitemap.xml` returns 200 with expected URLs
- [ ] `/robots.txt` returns 200 with sitemap reference
- [ ] Contact form shows **not configured** message on valid submit (501 stub)—not fake success

---

## Content readiness

- [ ] Demo content is clearly replaceable (lives in `src/content/`, not hardcoded in components)
- [ ] No client-specific business copy embedded in framework components (`src/components/`, shared sections)
- [ ] Services: page copy in `pages/services.content.ts`; records in `services/services.content.ts`
- [ ] Gallery: items in `gallery/gallery.content.ts`
- [ ] FAQ: items in `faqs/faqs.content.ts`
- [ ] Testimonials: records + page intro in correct folders
- [ ] Team: members + page intro in correct folders
- [ ] Legal pages include **placeholder / not counsel-approved** warnings
- [ ] Privacy/terms contact sections reflect **501 stub** reality (not “UI-only, no endpoint”)

---

## Design readiness

- [ ] Reusable UI uses semantic tokens (no raw palette classes in `src/components/`)
- [ ] Marketing routes use `Container` + shared section patterns consistently
- [ ] Typography conventions documented in [`design-system.md`](design-system.md)
- [ ] Responsive smoke test performed (mobile / tablet / desktop—see QA checklist)
- [ ] Form labels, focus states, and `FormMessage` status pattern verified on contact page

---

## Reuse readiness

- [ ] [`client-site-setup.md`](client-site-setup.md) exists and matches current workflow
- [ ] [`customization-map.md`](customization-map.md) exists and lists current files
- [ ] [`framework-vs-starter.md`](framework-vs-starter.md) exists and explains boundaries
- [ ] At least one dry run completed ([`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md))
- [ ] Known gaps documented in [`template-readiness-audit.md`](template-readiness-audit.md)
- [ ] No generator required for first client (manual fork is acceptable)

---

## Deployment readiness

- [ ] `.env.example` exists with comments for `NEXT_PUBLIC_SITE_URL`
- [ ] `NEXT_PUBLIC_SITE_URL` documented (README + [`deployment-runbook.md`](deployment-runbook.md))
- [ ] [`deployment-runbook.md`](deployment-runbook.md) reviewed for target host
- [ ] [`first-deploy-checklist.md`](first-deploy-checklist.md) ready for production deploy
- [ ] [`assets-and-media.md`](assets-and-media.md) reviewed for favicon/OG/gallery assets
- [ ] Sitemap and robots use configured public URL (`siteConfig.url`)
- [ ] No secrets committed to the repo
- [ ] Contact delivery status documented: **stub only**, no email provider
- [ ] Client informed that legal copy must be replaced before production launch
- [ ] Manual fork path reviewed ([`dry-runs/first-real-client-fork-dry-run.md`](dry-runs/first-real-client-fork-dry-run.md))
- [ ] [`core-boundary.md`](core-boundary.md) reviewed for fork vs Core edits

---

## Sign-off (optional)

| Role | Name | Date | Notes |
| ---- | ---- | ---- | ----- |
| Developer | | | |
| Reviewer | | | |

---

## After client fork

When adapting for a specific client, also complete:

- [ ] All items in [`client-site-setup.md`](client-site-setup.md) setup flow
- [ ] Full [`qa-checklist.md`](qa-checklist.md) on the **client** repo before deploy
- [ ] Production `NEXT_PUBLIC_SITE_URL` set on host
- [ ] Legal review scheduled or completed

---

*Checklist version: Sprint 026.*
