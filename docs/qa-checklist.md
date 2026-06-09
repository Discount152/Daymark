# QA checklist (local)

Short manual pass before tagging a release or handing off a client build.

For first-time client setup, see [`client-fork-procedure.md`](client-fork-procedure.md), [`client-site-setup.md`](client-site-setup.md), and [`customization-map.md`](customization-map.md). For **post-intake fork setup**, see [`client-fork-dry-run-checklist.md`](client-fork-dry-run-checklist.md). After dry-run sign-off, see [`client-implementation-handoff-template.md`](client-implementation-handoff-template.md) before deep client implementation sprints. After each implementation sprint, fill [`client-implementation-sprint-report-template.md`](client-implementation-sprint-report-template.md) in the client fork. After client preview review, log and route feedback per [`client-preview-feedback-workflow.md`](client-preview-feedback-workflow.md). **After this checklist,** log QA findings and launch blockers per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md) (`CLIENT-QA-FINDINGS.md`, `CLIENT-LAUNCH-BLOCKERS.md` in the fork). For **local draft preview** before deploy, see [`local-preview-checklist.md`](local-preview-checklist.md). For **assets and visual launch**, see [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`asset-starter-pack.md`](asset-starter-pack.md), and [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md). After token changes: [`visual-qa-checklist.md`](visual-qa-checklist.md). Before declaring starter-ready, see [`starter-readiness-checklist.md`](starter-readiness-checklist.md) and [`template-readiness-audit.md`](template-readiness-audit.md). For deploy, see [`deployment-runbook.md`](deployment-runbook.md) and [`first-deploy-checklist.md`](first-deploy-checklist.md).

## Commands

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm dev
```

Resolve port conflicts first: `netstat -ano | findstr :3000` (Windows), then stop the PID or reuse the running server.

## Route smoke test

Open each URL and confirm the page renders without obvious console errors:

- `/`
- `/about`
- `/services`
- `/services/brand-positioning` (or any valid slug from `services.content.ts`)
- `/services/not-real` (expect not-found UI)
- `/gallery`
- `/faq`
- `/contact`
- `/testimonials`
- `/team`
- `/privacy`
- `/terms`
- `/sitemap.xml`
- `/robots.txt`

Click primary nav and footer links; confirm destinations match expectations.

## Contact form (stub)

- Submit with empty required fields (browser should block submit when native validation is on).
- Submit with sample valid data: expect a clear **not configured** message, not a success toast.
- Confirm duplicate rapid submits do not stack requests awkwardly (`fieldset` disabled + submit label changes to “Sending…”).
- Confirm **`FormMessage`** appears with error tone for 501 responses.

## Responsive smoke test (Sprint 006)

At roughly **375px**, **768px**, and **1280px** widths, spot-check:

- `/` — homepage bands stack/read cleanly
- `/services` — service grid and CTA buttons
- `/services/brand-positioning` — breadcrumb + action buttons
- `/gallery` — image grid
- `/faq` — details/summary and stacked CTA
- `/contact` — two-column form layout stacks on narrow viewports
- `/team` — member card grid
- `/privacy` — legal readability

Watch for horizontal scroll, cramped nav, or full-width CTA overflow. See typography/responsive notes in `docs/design-system.md`.

## Assets and social preview

- Favicon visible or deferral documented — [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md)
- Logo / gallery assets per [`asset-starter-pack.md`](asset-starter-pack.md); gallery placeholders labeled when `image` omitted
- OG metadata spot-check (title, description; image if wired) or intentional deferral documented before public launch
- No broken asset paths (404) on checklist routes

## SEO plumbing

- `NEXT_PUBLIC_SITE_URL` / `site.config.ts` `url` drives absolute URLs in metadata, sitemap, and robots.
- Open `/sitemap.xml` and confirm origins match your configured public URL (localhost in dev is fine).
- Open `/robots.txt` and confirm `Sitemap:` points at the same origin + `/sitemap.xml`.

## Responsive + console

- Resize to mobile width: header/footer usable, no horizontal scroll on core pages.
- DevTools console: no repeating errors on navigation across the checklist routes.

---

## After QA — Triage And Log

1. For each defect found, create **QA-###** in `docs/CLIENT-QA-FINDINGS.md` per [`client-qa-launch-blocker-triage-workflow.md`](client-qa-launch-blocker-triage-workflow.md).
2. Promote **P0/P1** items to **LB-###** in `docs/CLIENT-LAUNCH-BLOCKERS.md` when they block public launch.
3. Summarize in the sprint report §12c and launch checklist Green/Yellow/Red.

*QA checklist version: Sprint 075.*
