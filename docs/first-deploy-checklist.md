# First deploy checklist

Concise tick-list for the **first deployment** of an AtlasFront-based site.

**Prerequisite:** Real-client intake complete — [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md). For full **client launch** gates (legal, contact, assets, sign-off), use [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md). **Visual assets:** [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md). For **contact delivery** at launch, complete [`contact-delivery-launch-decision-gate.md`](contact-delivery-launch-decision-gate.md) (Outcomes 1 stub / 2 alternate / 3 provider) — [`contact-launch-boundary-polish-report.md`](contact-launch-boundary-polish-report.md). Provider is **not** required for every launch.

Related: [`client-launch-signoff-go-live-decision-workflow.md`](client-launch-signoff-go-live-decision-workflow.md), [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md), [`deployment-runbook.md`](deployment-runbook.md), [`qa-checklist.md`](qa-checklist.md), [`assets-and-media.md`](assets-and-media.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## Before deploy

- [ ] Repo pushed to remote (GitHub or client Git host)
- [ ] `pnpm install` succeeds on a clean machine
- [ ] `pnpm lint` passes
- [ ] `pnpm typecheck` passes
- [ ] `pnpm build` passes locally
- [ ] Client **content** replaced (`src/content/`)
- [ ] Client **config** replaced (`src/config/`)
- [ ] `.env.local` configured locally for dev (`NEXT_PUBLIC_SITE_URL=http://localhost:3000`)
- [ ] **Production env vars** ready on host (`NEXT_PUBLIC_SITE_URL` = production origin)
- [ ] **Legal placeholders** replaced (privacy + terms)—not demo copy
- [ ] **Favicon / logo / gallery assets** checked — [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`assets-and-media.md`](assets-and-media.md)
- [ ] **Contact form limitation** understood: 501 stub, no email ([`deployment-runbook.md`](deployment-runbook.md))

---

## Deploy preview

- [ ] Preview deployment generated (PR or branch deploy)
- [ ] Core **routes** checked on preview URL
- [ ] **Responsive** smoke check (mobile width)
- [ ] Browser **console** clean on navigation
- [ ] `/sitemap.xml` — preview origin in `<loc>` URLs (or expected preview URL)
- [ ] `/robots.txt` — sitemap line present
- [ ] **Metadata / canonical** — spot-check homepage and one inner page
- [ ] **Contact form** — valid submit shows not-configured message, not success

---

## Production deploy

- [ ] **Production domain** connected (DNS + HTTPS)
- [ ] `NEXT_PUBLIC_SITE_URL` set to **production origin** (e.g. `https://clientdomain.com`)
- [ ] Production **build successful**
- [ ] `/sitemap.xml` uses **production** URL in all `<loc>` entries
- [ ] `/robots.txt` points to **production** `/sitemap.xml`
- [ ] Final **route smoke** on production (all marketing routes + 404 slug test)

---

## After deploy

- [ ] **Client notified** — site live, known limitations documented
- [ ] **Known limitations** written down (contact stub, any deferred OG image, etc.)
- [ ] **Maintenance / support** expectations documented (who updates content, how)
- [ ] **Next improvements** captured (contact delivery, gallery images, CMS, etc.)

---

## Quick reference — env var

```bash
# Production (hosting provider dashboard)
NEXT_PUBLIC_SITE_URL=https://yourclient.com
```

No trailing slash. Rebuild after changing.

---

*Checklist version: Sprint 009.*
