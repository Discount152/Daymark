# First real client fork dry run

**Sprint 010 validation.** This documents the first **local copy/fork** of AtlasFront customized for a fake client—not a hypothetical file list.

Related: [`first-client-site-dry-run.md`](first-client-site-dry-run.md) (Sprint 008 hypothetical), [`../client-site-setup.md`](../client-site-setup.md), [`../customization-map.md`](../customization-map.md), [`../deployment-runbook.md`](../deployment-runbook.md).

---

## Purpose

Validate whether AtlasFront can be **copied outside the repo**, customized for a new client using current docs, and pass install → lint → typecheck → build → route QA **without a generator or monorepo**.

This dry run answers: *Can a developer follow the manual setup path today?*

---

## Fake client used

| Field | Value |
| ----- | ----- |
| **Business name** | Northstar Auto Detail |
| **Industry** | Premium auto detailing, paint correction, ceramic coating, interior restoration |
| **Target customers** | Local vehicle owners (daily drivers and enthusiasts) |
| **Primary goal** | Convert visitors into consultation/contact inquiries |
| **Location** | Portland, OR (mobile + shop bay) |

Required pages/modules were all present in Core—no new routes added.

Contact delivery remained **501 stub** (`CONTACT_DELIVERY_NOT_CONFIGURED`)—no email provider wired.

---

## Dry-run method

### Temporary copy location

```
C:\Users\ekfkn\OneDrive\Desktop\atlasfront-client-dry-run
```

Created **outside** the AtlasFront repo. **Not committed** to AtlasFront. **Not pushed** to any remote.

### Copy command (PowerShell)

Excluded `.git`, `node_modules`, and `.next`:

```powershell
robocopy "C:\Users\ekfkn\OneDrive\Desktop\Frameworks\AtlasFront" `
  "C:\Users\ekfkn\OneDrive\Desktop\atlasfront-client-dry-run" /E /XD node_modules .next .git
```

Robocopy exit code `1` = files copied successfully.

### Commands run (temporary copy)

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm build
pnpm dev --port 3001
```

Production-like URL check: updated `.env.local` to `NEXT_PUBLIC_SITE_URL=https://northstar-auto-detail.example`, ran `pnpm build`, inspected generated sitemap body.

### What was customized

Realistic Northstar copy in config and content modules. Navigation and footer configs were **left at defaults**—all required pages were already linked. No `public/` asset changes (still default Next SVGs). No framework component edits.

---

## Files customized (temporary copy only)

### Environment

| File | Changes |
| ---- | ------- |
| `.env.local` | Created from template pattern; `NEXT_PUBLIC_SITE_URL` set |

### Config

| File | Changes |
| ---- | ------- |
| `src/config/site.config.ts` | Northstar name, description, business contact, social |
| `src/config/seo.config.ts` | Twitter handle updated |
| `src/config/theme.config.ts` | Brand name + preview colors |
| `src/config/navigation.config.ts` | *Unchanged* — defaults already matched required pages |
| `src/config/footer.config.ts` | *Unchanged* |
| `src/config/features.config.ts` | *Unchanged* — roadmap flags already false |

### Content — pages

| File | Changes |
| ---- | ------- |
| `src/content/pages/home.content.ts` | Northstar hero, principles, CTAs |
| `src/content/pages/about.content.ts` | Studio story, values, CTA |
| `src/content/pages/services.content.ts` | Services page intro + CTA |
| `src/content/pages/contact.content.ts` | Contact intro, labels, office note |
| `src/content/pages/testimonials.content.ts` | Page intro + CTA |
| `src/content/pages/team.content.ts` | Page intro + CTA |

### Content — records

| File | Changes |
| ---- | ------- |
| `src/content/services/services.content.ts` | Four detailing services with new slugs |
| `src/content/gallery/gallery.content.ts` | Northstar gallery items + intro |
| `src/content/faqs/faqs.content.ts` | Detailing FAQs + page intro |
| `src/content/testimonials/testimonials.content.ts` | Northstar-style quotes |
| `src/content/team/team.content.ts` | Northstar team bios |
| `src/content/legal/privacy.content.ts` | Northstar-branded placeholder |
| `src/content/legal/terms.content.ts` | Northstar-branded placeholder |

### Assets / public

| File | Changes |
| ---- | ------- |
| `public/` | *Unchanged* — default Next placeholder SVGs remain |

---

## Results

| Area | Status | Notes |
| ---- | ------ | ----- |
| Clone/copy process | **Passed** | Robocopy with exclusions worked; no `.git` history in copy |
| `pnpm install` | **Passed** | Clean install from lockfile (~8s) |
| Env setup | **Passed** | `.env.local` from `.env.example` pattern; build picked up env |
| Config replacement | **Passed** | `site.config.ts` drives header/footer site name |
| Content replacement | **Passed with caveat** | Content modules fully customizable; see page-level leaks below |
| Service slugs | **Passed** | Build generated `/services/paint-correction`, etc.; old demo slugs gone |
| Gallery content | **Passed** | Placeholder regions render with new alt/captions |
| Testimonials / team | **Passed** | Records + page copy updated |
| Contact form behavior | **Passed** | `POST /api/contact` → **501** `CONTACT_DELIVERY_NOT_CONFIGURED` |
| Metadata / canonical | **Passed** | Titles/descriptions reflect Northstar from content + `siteConfig` |
| Sitemap | **Passed** | `<loc>` URLs use `NEXT_PUBLIC_SITE_URL` (localhost and fake production origin verified) |
| Robots | **Passed** | Sitemap line uses same public origin |
| `pnpm lint` | **Passed** | No errors after customization |
| `pnpm typecheck` | **Passed** | |
| `pnpm build` | **Passed** | 20 static routes + 4 service slugs |
| Route smoke checks | **Passed** | All marketing routes 200; invalid slug 404 |
| Docs usefulness | **Passed with caveat** | Setup + customization map sufficient; page-level hardcoded strings not documented |
| Demo copy fully removed | **Passed with caveat** (Sprint 011) | Sprint 010 route leaks fixed in Core—content-only customization sufficient for eyebrow, service detail, testimonials disclaimer |

---

## Route smoke checks (temporary copy, port 3001)

| Route | Status |
| ----- | ------ |
| `/` | 200 — Northstar hero visible |
| `/about` | 200 — content updated; **eyebrow still "AtlasFront"** (page file) |
| `/services` | 200 — four Northstar services |
| `/services/paint-correction` | 200 — **body still Sprint 002 placeholder** (page file) |
| `/services/not-real` | 404 |
| `/gallery` | 200 |
| `/faq` | 200 |
| `/contact` | 200 |
| `/testimonials` | 200 — **Demo badge footer note** (page file) |
| `/team` | 200 |
| `/privacy` | 200 |
| `/terms` | 200 |
| `/sitemap.xml` | 200 — URLs match env |
| `/robots.txt` | 200 — sitemap URL matches env |

---

## Issues found

### Blockers

None for **starting** a client fork or running a local build.

### Confusing docs / missing checklist items

1. **No copy/fork command documented** — Sprint 010 used robocopy manually; setup guide did not describe excluding `.git` / `node_modules` / `.next`.
2. **Page-level hardcoded strings not in customization map** — Content modules alone do not remove all visible demo copy.

### Framework page leaks — **fixed Sprint 011**

Sprint 010 found hardcoded strings in three route files. Sprint 011 moved them into `src/content/`:

| Former leak | Now content-driven |
| ----------- | ------------------ |
| About eyebrow | `about.content.ts` → `eyebrow` |
| Service detail body + section/CTA labels | `services.content.ts` → `detailBody`; `services.content.ts` (pages) → detail labels |
| Testimonials demo disclaimer | `testimonials.content.ts` → `disclaimerBadge`, `disclaimerText` |

See [`core-boundary.md`](../core-boundary.md).

### Content gaps (known, documented elsewhere)

- Service detail pages have no per-service long body in content types yet
- Gallery has no real `src` / `<Image>` wiring
- Legal copy remains placeholder (not counsel-approved)
- No client favicon/OG assets in `public/`
- Contact delivery still 501 stub

### Technical problems

None. Install, build, routes, sitemap, robots, and contact API behaved as documented.

---

## Docs updated because of this dry run

(Sprint 010 commit in AtlasFront repo)

- `docs/client-site-setup.md` — local copy/fork steps
- `docs/customization-map.md` — page-level strings table
- `docs/framework-vs-starter.md` — hardcoded route copy note
- `docs/dry-runs/first-client-site-dry-run.md` — cross-link
- `README.md` — Sprint 010 status + link
- `docs/template-readiness-audit.md` — fork validation note
- `docs/starter-readiness-checklist.md` — fork dry-run link

---

## Conclusion

**Can AtlasFront be used as a starting point for a second client-style website today?**

### **Yes, with minor manual edits** (updated Sprint 011)

A developer can copy AtlasFront outside the repo, replace config and content modules, install, build, and smoke-test a credible client site in a few hours. Sprint 011 fixed the Sprint 010 route-copy leaks—about eyebrow, service detail body, and testimonials disclaimer are now content-driven.

**Minor edits** still required before production:

- Replace legal copy, gallery images, favicon/OG
- Wire contact delivery before treating the form as production-ready
- Optionally customize generic hero eyebrows still in some route files (“Modules”, “People”, etc.)

The manual path is **validated**. A generator would still be premature—the process exists and mostly works.

---

*Dry run completed: Sprint 010. Temporary copy path: `C:\Users\ekfkn\OneDrive\Desktop\atlasfront-client-dry-run` (local only, not in repo).*
