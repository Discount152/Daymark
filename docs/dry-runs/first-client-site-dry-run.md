# First client-site dry run

**Hypothetical client only.** This document simulates using AtlasFront for a new project. **No codebase content was replaced.**

Related: [`../client-site-setup.md`](../client-site-setup.md), [`../customization-map.md`](../customization-map.md), [`../template-readiness-audit.md`](../template-readiness-audit.md), [`../starter-readiness-checklist.md`](../starter-readiness-checklist.md), [`first-real-client-fork-dry-run.md`](first-real-client-fork-dry-run.md).

---

## Client profile

| Field | Value |
| ----- | ----- |
| **Business name** | Northstar Auto Detail |
| **Industry** | Premium auto detailing & paint correction |
| **Target customers** | Local car owners, enthusiasts, luxury vehicle owners |
| **Primary website goal** | Generate quote/contact requests; showcase services and before/after work |
| **Location model** | Mobile + shop bay (local service business) |

### Required pages

- Home
- About
- Services (+ individual service detail pages)
- Gallery (before/after, process shots)
- FAQ
- Testimonials
- Team (optional but useful for trust)
- Contact
- Privacy
- Terms

### Required modules (Core)

- Services list + detail
- Gallery grid
- FAQ accordion
- Testimonials
- Team
- Contact form (stub acceptable for starter validation)
- Legal placeholders
- Sitemap + robots
- Metadata / SEO helpers

### Not needed (this client)

- Ecommerce / cart / checkout
- CMS / client editing
- Booking engine / scheduling
- Admin / backoffice
- Auth / client portal
- Blog / news
- Real email delivery (acceptable as documented 501 stub for launch planning)

---

## Files that would be changed

All paths relative to repo root. See [`../customization-map.md`](../customization-map.md) for the full map.

### Config

| File | Northstar changes |
| ---- | ----------------- |
| `src/config/site.config.ts` | Legal name, email, phone, address, social links |
| `src/config/navigation.config.ts` | Nav labels/order (e.g. emphasize Services, Gallery) |
| `src/config/footer.config.ts` | Footer explore + legal links |
| `src/config/theme.config.ts` | Notes; may reference brand palette decisions |
| `src/config/seo.config.ts` | Default title/description templates |
| `src/config/features.config.ts` | Keep `blog`, `booking`, `commerce`, `admin` false |

### Content — pages

| File | Northstar changes |
| ---- | ----------------- |
| `src/content/pages/home.content.ts` | Hero, principles, CTAs for detailing business |
| `src/content/pages/about.content.ts` | Shop story, values, process |
| `src/content/pages/services.content.ts` | Services page intro + CTA copy |
| `src/content/pages/contact.content.ts` | Contact intro, form labels, office note |
| `src/content/pages/testimonials.content.ts` | Page intro + CTA |
| `src/content/pages/team.content.ts` | Page intro + CTA (if team page kept) |

### Content — feature records

| File | Northstar changes |
| ---- | ----------------- |
| `src/content/services/services.content.ts` | e.g. Paint correction, Ceramic coating, Interior detail, Maintenance wash |
| `src/content/gallery/gallery.content.ts` | Before/after items with categories |
| `src/content/faqs/faqs.content.ts` | Pricing, timing, prep, service area FAQs |
| `src/content/testimonials/testimonials.content.ts` | Client quotes (real, with permission) |
| `src/content/team/team.content.ts` | Detailers / owners |
| `src/content/legal/privacy.content.ts` | **Replace entirely** after legal review |
| `src/content/legal/terms.content.ts` | **Replace entirely** after legal review |

### Assets & environment

| File | Northstar changes |
| ---- | ----------------- |
| `public/` | Logo, favicon, OG image, optional gallery assets |
| `.env.local` | `NEXT_PUBLIC_SITE_URL=https://northstarautodetail.example` (production origin) |

### Unchanged (framework)

- `src/components/**`, `src/features/**/components`, `src/lib/**`, `src/styles/**`
- `src/app/**/page.tsx` (route wiring stays; content drives copy)
- `src/app/api/contact/route.ts` (501 stub until delivery sprint)
- `src/app/sitemap.ts`, `src/app/robots.ts`

---

## Reuse assessment

| Area | Verdict | Notes |
| ---- | ------- | ----- |
| **Config structure** | Ready now | Clear split; all Northstar identity fits `site.config.ts` + nav/footer |
| **Content structure** | Ready now | TS modules map cleanly to services, gallery, FAQ, testimonials, team |
| **Theme config** | Usable with minor changes | Tokens in `globals.css`; client may want brand primary color tweak |
| **Services module** | Ready now | `getServices()` + `/services/[slug]` covers service line items |
| **Gallery module** | Usable with minor changes | Grid works; images are placeholder regions—need real assets in `public/` or future image pipeline |
| **Testimonials module** | Ready now | Card grid + demo disclaimer pattern |
| **Team module** | Ready now | Member cards + specialties badges |
| **FAQ module** | Ready now | Native `<details>`; no JS bundle cost |
| **Contact form** | Usable with minor changes | UI + `/api/contact` stub; **must disclose** no email until delivery sprint |
| **Legal placeholders** | Usable with minor changes | Structure exists; **must replace** with counsel-approved copy before launch |
| **Sitemap / robots** | Ready now | Auto-includes service slugs; needs production `NEXT_PUBLIC_SITE_URL` |
| **Metadata helpers** | Ready now | `buildPageMetadata` + pathname on routes |
| **UI primitives** | Ready now | Button, Card, Badge, form primitives |
| **Layout primitives** | Ready now | Container, Section, PageHeroSection, MarketingCtaSection |
| **Docs** | Ready now | Setup guide, customization map, QA checklist (Sprint 007) |

---

## Blockers

Honest blockers for a **production** Northstar launch (not for starting the project):

1. **Legal copy** — privacy/terms are demo placeholders; cannot go live without professional review.
2. **Contact delivery** — form returns 501; no email/CRM until a future delivery sprint (client must use phone/email prominently or accept stub during build phase).
3. **Gallery images** — placeholder image regions only; real before/after photos must be supplied and wired (content + `public/` or future asset workflow).
4. **Manual process** — no generator; team must follow [`client-site-setup.md`](../client-site-setup.md) and [`deployment-runbook.md`](../deployment-runbook.md).

**Not blockers for starting the build:** CMS, booking, ecommerce, auth, analytics—all correctly out of scope.

---

## Nice-to-haves

- Gallery: real `<Image>` pattern with content `src` field (conventions in [`assets-and-media.md`](../assets-and-media.md))
- Optional “team page off” nav pattern when client has no team
- Contact delivery (future sprint)—Resend/SMTP with env flag
- Case-study route template for deep before/after stories
- Lightbox for gallery (future module)

---

## Estimated manual effort (order of magnitude)

For a developer familiar with AtlasFront:

| Phase | Effort |
| ----- | ------ |
| Fork/clone + config | ~2–4 hours |
| Content replacement (all pages + records) | ~1–2 days |
| Assets (logo, favicon, gallery) | ~0.5–1 day (depends on client) |
| Legal review coordination | External (counsel) |
| QA + deploy | ~0.5–1 day |

No second app or monorepo required.

---

## Conclusion

**Could AtlasFront be used as a starting point for Northstar Auto Detail today?**

### **Yes, with minor manual edits**

AtlasFront already ships every **required route and module** for this client profile. A team can fork the repo, replace config/content/assets, run QA, and deploy a credible marketing site.

**Caveats to communicate upfront:**

- Contact form does **not** send email yet (501 stub—honest UI).
- Legal pages are **placeholders** until counsel replaces them.
- Gallery needs **real images**; current placeholders are structural only.
- Reuse is **manual** (no generator)—follow documented checklists.

None of these caveats prevent **starting** the client project; they define the launch checklist before go-live.

---

*Dry run completed: Sprint 008. Re-run when major Core modules change.*
