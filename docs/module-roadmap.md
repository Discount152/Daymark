# Module roadmap

## Strategic phases

AtlasFront development follows a four-phase roadmap documented in [`project-direction.md`](project-direction.md):

1. **Phase 1 — Build the foundation** (current, wrapping up): reusable website-building layer—components, routes, content, metadata, SEO helpers, docs.
2. **Phase 2 — Make it repeatable** (light docs started): templates, setup workflows, clearer framework vs client boundaries—**Sprint 007 ships manual guides only**; generator/monorepo still future.
3. **Phase 3 — Add maintenance systems:** dependency/security workflows, testing, versioning, migrations, audits.
4. **Phase 4 — Add AI and automation:** human-reviewed assistance only—after real processes exist.

**Current work belongs to Phase 1.** Prioritize reusable website-building foundations. CMS, admin, auth, ecommerce, dashboards, and similar modules remain **future optional** layers—not active sprint scope. AI automation is a **later roadmap layer** (Phase 4); do not implement it during foundation work.

## Core (always-on starter)

- Design tokens and global styles
- Layout primitives (header + footer navigation)
- Config + metadata helpers
- Accessibility and responsive defaults
- Documentation and verification scripts
- **Sprint 003:** testimonials, team, legal placeholder pages + light section reuse
- **Sprint 004:** contact delivery **contract** (`/api/contact` stub + honest UI), `sitemap.ts` / `robots.ts`, QA checklist doc
- **Sprint 005:** Layer 1 design-system polish — `Container` / `Section`, section reuse, semantic token audit
- **Sprint 006:** form primitives, typography conventions, responsive + accessibility polish (contact still stub API)
- **Sprint 007:** manual client setup guide, customization map, framework vs starter boundary docs (Phase 2 prep, no generator)
- **Sprint 008:** dry run (Northstar Auto Detail), template readiness audit, starter checklist (Phase 2 validation)
- **Sprint 009:** deployment runbook, asset/media conventions, first-deploy checklist, `.env.example` comments (Phase 2 deploy readiness)

- **Sprint 010:** first real client fork dry run (local copy, Northstar Auto Detail)
- **Sprint 011:** Core boundary doc, content-driven route copy cleanup
- **Sprint 012:** Core API, feature module contract, package extraction notes (framework/library clarity)
- **Sprint 013:** section prop decoupling, section stability tiers, import re-audit
- **Sprint 014:** framework roadmap, starter freeze policy, framework backlog (refocus sprint)
- **Sprint 015:** feature module maturity audit + module maturity checklist

For prioritized framework work, see [`framework-roadmap.md`](framework-roadmap.md), [`framework-backlog.md`](framework-backlog.md), and [`feature-module-maturity-audit.md`](feature-module-maturity-audit.md).

## V1 service-business modules (in progress)

**Shipped in Core sprints:**

- Home, about, services (+ detail), gallery, FAQ, contact (form → stub API; no real delivery)
- Testimonials index, team index, privacy/terms placeholders
- Sitemap + robots metadata routes aligned to `NEXT_PUBLIC_SITE_URL`

**Still open for later sprints:**

- Dedicated case-study routes, richer legal workflow, gallery lightbox, analytics, real contact/CRM delivery

## Future optional modules (not Sprint 003)

- CMS integration and sync tooling
- Blog / news
- Booking integrations
- Advanced forms and CRM handoff
- Admin / backoffice
- Authentication and roles
- Dashboard shell
- Client portal
- Commerce, cart, checkout
- Analytics and observability dashboards

Early sprints intentionally avoid the above—AtlasFront stays a lean marketing starter until a sprint explicitly expands scope.
