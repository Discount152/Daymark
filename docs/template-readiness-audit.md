# Template readiness audit

Honest assessment of AtlasFront as a **manual client starter template** (Sprint 008).

Related: [`dry-runs/first-client-site-dry-run.md`](dry-runs/first-client-site-dry-run.md), [`starter-readiness-checklist.md`](starter-readiness-checklist.md), [`client-site-setup.md`](client-site-setup.md), [`deployment-runbook.md`](deployment-runbook.md), [`assets-and-media.md`](assets-and-media.md).

---

## Current readiness (summary)

| Dimension | Status | Score (1–5) |
| --------- | ------ | ----------- |
| Install / setup | Documented manual flow | 4 |
| Route coverage | Full service-business marketing set | 5 |
| Content replacement | TS modules, clear map | 5 |
| Config replacement | Centralized config files | 5 |
| Theming | Semantic tokens; manual CSS vars | 4 |
| SEO / metadata | Helpers + per-route metadata | 4 |
| Sitemap / robots | Shipped | 5 |
| Contact flow | UI + 501 stub; no delivery | 3 |
| Responsive behavior | QA documented; mobile CTA patterns | 4 |
| Documentation | Setup, map, boundary, QA, dry run | 5 |
| Deployment readiness | Generic; **runbook added Sprint 009** | 4 |

**Overall:** Suitable as a **starting point** for local service-business marketing sites with documented caveats.

---

## Ready now

- **Install:** `pnpm install`, scripts in README
- **Routes:** `/`, about, services (+ slug), gallery, FAQ, contact, testimonials, team, privacy, terms, sitemap, robots, 404
- **Content architecture:** `src/content/` split (pages vs feature records); customization map
- **Config:** site, nav, footer, SEO, features, theme notes
- **Design system:** Container, Section, UI + form primitives, typography conventions
- **Metadata:** `buildPageMetadata`, `NEXT_PUBLIC_SITE_URL` integration
- **Sitemap / robots:** Dynamic from config + `getServices()`
- **Contact contract:** POST `/api/contact`, validation, honest 501 UI
- **Docs:** Project direction, architecture, QA checklist, client setup trilogy (Sprint 007), audits + dry runs, **Core boundary** (Sprint 011)
- **Deployment:** [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md)
- **Assets:** [`assets-and-media.md`](assets-and-media.md) (gallery, favicon, OG conventions)
- **Environment:** commented `.env.example` for `NEXT_PUBLIC_SITE_URL`

---

## Needs minor improvement

Remaining gaps before scaling to many concurrent clients (not blockers for first fork):

1. **Gallery real-image pattern** — Documented conventions exist; Core still uses placeholder regions until image `src` is wired
2. **Optional nav feature flags** — Document how to hide team/testimonials from nav when client does not need them
3. **Contact stub client communication** — One-pager snippet for SOW (partially covered in deployment runbook)
4. **Default OG image in metadata** — Asset guide exists; per-client OG wiring still manual
5. **Generic hero eyebrows in routes** — Some pages still use section labels in route files (“Modules”, “People”); move to content if clients need to change them

None of these block **starting** a client repo or **first deploy** with current docs.

---

## Needs future module

Correctly **out of Core** today:

| Module | Why deferred |
| ------ | ------------ |
| Real contact delivery | Provider choice, secrets, spam, rate limits |
| CMS | Content editing for non-developers |
| Booking / scheduling | Integration complexity |
| Ecommerce | Out of starter scope |
| Admin / backoffice | Enterprise scope |
| Auth / client portal | Not marketing-starter scope |
| Analytics | Vendor choice + consent |
| Image management / CDN | Upload pipeline, optimization |
| Project generator / CLI | Phase 2 tooling |
| Monorepo / shared packages | Phase 2+ architecture |
| MDX / rich legal workflow | Deferred |
| Gallery lightbox | Nice-to-have module |

---

## Risks if used today

| Risk | Mitigation |
| ---- | ---------- |
| Contact form does not send email | Disclose in SOW; use 501 honest UI; show phone/email prominently |
| Legal copy is placeholder | Replace before launch; never ship demo privacy/terms to production |
| Gallery uses placeholder visuals | Client supplies photos; follow asset checklist when added |
| All customization is manual | Follow [`client-site-setup.md`](client-site-setup.md) + [`starter-readiness-checklist.md`](starter-readiness-checklist.md) |
| No generator | Acceptable for early clients; document effort (~2–4 days content/config) |
| No CMS | Developers or agencies edit TS content; not for non-technical daily edits |
| Theme = CSS variables only | Plan brand color pass in `globals.css`; no theme toggle |
| Single-repo per client | Fork management discipline; merge Core fixes upstream when possible |
| Demo business data in config | Must replace `site.config.ts` placeholders (hello@example.com, etc.) |

---

## Recommended next improvements (prioritized)

Do **not** implement in Sprint 008—roadmap fuel only:

1. **Gallery real-image pattern** (Image component + content `src` field)
2. **Per-service detail content** (extend `Service` type with optional long body / features list)
3. **Optional nav feature flags** (hide team/testimonials without deleting routes)
4. **Contact delivery sprint** (env-gated provider—after first real client fork)
5. **Case study route template** (optional module for portfolio-heavy clients)
6. **Client handoff PDF/checklist export** (optional; existing checklists may suffice)
7. **Light generator sketch** (Phase 2—only after 2–3 manual client forks)

---

## Verdict

AtlasFront is **template-ready for manual reuse** as a local service-business marketing starter, with **documented limitations**.

First hypothetical client dry run: [**Yes, with minor manual edits**](dry-runs/first-client-site-dry-run.md).

First **real local fork** dry run (Sprint 010): [**Yes, with minor manual edits**](dry-runs/first-real-client-fork-dry-run.md)—config/content path validated. Sprint 011 fixed route-copy leaks ([`core-boundary.md`](core-boundary.md)).

Proceed to real client forks using existing docs; address “needs minor improvement” items before scaling to many concurrent clients.

---

*Audit date: Sprint 008 (updated Sprint 009 for deployment/asset docs). Refresh after major Core changes or first real client fork.*
