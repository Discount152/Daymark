# Asset Starter Pack

What assets a **client fork** should collect, where to place them, and how to verify readiness — without a media CMS or upload pipeline.

Related: [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`real-client-kickoff-packet.md`](real-client-kickoff-packet.md), [`client-delivery-workflow-index.md`](client-delivery-workflow-index.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md), [`assets-and-media.md`](assets-and-media.md), [`client-fork-procedure.md`](client-fork-procedure.md), [`local-preview-checklist.md`](local-preview-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`customization-map.md`](customization-map.md), [`client-homepage-recipes.md`](client-homepage-recipes.md).

Sprint 037 — **guidance only**; not a media system.

---

## Purpose

This document describes the **asset set** a client fork should collect, place, and verify before local review and public launch.

It makes clear:

- **For client forks** — not for adding client assets to AtlasFront main.
- Assets live in **documented `public/` paths** and **content references** — not hidden in Core components.
- **Not a media CMS**, upload system, CDN workflow, or design service replacement.
- **Not automated image generation** — static files + content wiring only.

Use with [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) for favicon and Open Graph specifics.

**Readiness states:** **Draft/starter** → **Local client preview** → **Public launch candidate** — see [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md). Sprint 065: [`asset-visual-launch-qa-alignment-report.md`](asset-visual-launch-qa-alignment-report.md).

### Quick intake checklist

Copy into client notes; mark **Ready**, **Deferred** (document owner), or **N/A**:

| # | Asset | Status | Notes |
| - | ----- | ------ | ----- |
| 1 | Logo / wordmark (if used) | | |
| 2 | Favicon | | |
| 3 | OG default image (1200×630 target) | | |
| 4 | Gallery / portfolio images (if recipe needs them) | | |
| 5 | Product/hero images (if `productBrand` / `studioPortfolio`) | | |
| 6 | Team/headshots (if used) | | |

**Continue** to local preview when gaps are documented; **stop** public launch if launch-critical assets are missing without written acceptance.

---

## Asset Categories

### Brand assets

| Asset | Typical use |
| ----- | ----------- |
| Logo (mark / wordmark) | Header, footer, OG composition |
| Logo mark | Compact nav, favicon source |
| Favicon | Browser tab icon |
| Brand colors | `globals.css` tokens — see [`manual-visual-preset-adoption.md`](manual-visual-preset-adoption.md) |
| Brand fonts | `src/app/layout.tsx` if replacing Geist |

**Today in Core:** `SiteHeader` displays **text** `siteConfig.name` — no logo image wired by default. Logo files are **client fork** additions when design requires them.

### Social / metadata assets

| Asset | Typical use |
| ----- | ----------- |
| Open Graph default image | Social link previews |
| Social share image | Same file often reused for OG |
| Title / description inputs | `site.config.ts`, `seo.config.ts`, page metadata |

See [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

### Page assets

| Asset | Typical use |
| ----- | ----------- |
| Homepage hero image | Optional — recipes use text heroes by default |
| About / team images | Team module when extended in client fork |
| Service images / icons | Optional service cards |
| Gallery / portfolio images | `gallery.content.ts`, `studioPortfolio` featured work, `productBrand` featured products, `personalBrand` featured work |
| Testimonial photos | Optional — starter uses text slots only |

### Utility assets

| Asset | Typical use |
| ----- | ----------- |
| Placeholder image | Local review only — must be documented |
| Fallback image | Optional shared missing-image asset |
| PDFs / downloads | `public/` if client offers files |

---

## Recommended Folder Structure

Based on inspected repo (Sprint 037): **`public/`** currently holds default Next.js placeholder SVGs only (`next.svg`, `vercel.svg`, etc.) — **no** `favicon.ico`, `logos/`, or `images/` yet.

Recommended **client fork** layout (create folders as needed):

```txt
public/
  favicon.ico                 # or favicon.svg — add in client fork
  apple-touch-icon.png        # optional
  logos/
    logo-mark.svg
    logo-wordmark.svg
  images/
    brand/
    gallery/
    services/
    team/
    og/
      og-default.webp           # 1200×630 common target
```

Paths are served from site root: `public/images/gallery/foo.webp` → `/images/gallery/foo.webp`.

**Naming:** lowercase, hyphenated, descriptive. Prefer **WebP** or **SVG**; PNG when needed.

Full conventions: [`assets-and-media.md`](assets-and-media.md).

---

## Local Review Asset Requirements

Acceptable for **local / client draft review** when documented:

| Asset | Local review |
| ----- | ------------ |
| Logo | Placeholder, text-only brand (`siteConfig.name`), or real logo |
| Favicon | Default / missing — document deferral |
| OG image | Deferred — metadata title/description should still be client-correct |
| Gallery images | Semantic placeholders OK (`GalleryCard` without `image`) |
| Portfolio / featured work | Placeholder slots OK (`studioPortfolio` recipe) |
| Featured products | Placeholder slots OK (`productBrand` recipe) — optional `image` per item |
| Featured work (personalBrand) | Placeholder slots OK — optional `image` per item |
| Headshot / portrait (personalBrand) | Optional in hero or about — client supplies when design requires |
| Team photos | Omitted — text-only team cards OK |
| Testimonial photos | Not used in starter — text slots only |

**Rule:** Every omission must be **documented** in fork notes or intake — not accidental.

Run [`local-preview-checklist.md`](local-preview-checklist.md) and [`visual-qa-checklist.md`](visual-qa-checklist.md) after asset passes.

---

## Public Launch Asset Requirements

Before **public launch** ([`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md)):

| Requirement | Detail |
| ----------- | ------ |
| Logo | Approved logo installed **or** deliberate text-brand decision documented |
| Favicon | Installed and verified in browser tab |
| OG / social image | Installed and wired in metadata **or** intentional omission documented |
| Gallery / portfolio | Real images approved **or** placeholders explicitly accepted (Yellow launch) |
| Alt text | Reviewed for all meaningful images |
| Licensing | Client confirms rights to every image |
| Placeholders | Removed or explicitly accepted in writing |
| Starter SVGs | Default Next/Vercel demo files removed if they could appear in production |

---

## Image Ownership / Licensing

- Do **not** use copyrighted images without permission.
- Do **not** hotlink external images in production content.
- Client must confirm **rights** to supplied photography and logos.
- AI-generated images require **client approval** and license fit for commercial/marketing use.
- Document asset source in client project notes when non-obvious.

---

## Alt Text Guidelines

| Principle | Guidance |
| --------- | -------- |
| Purpose | Describe what the image communicates, not the filename |
| Portfolio | Describe work type, subject, or category — not fake specifics |
| Team | Name/role only if client approved for public use |
| Decorative | Empty `alt` acceptable when image adds no information |
| Avoid | Keyword stuffing, “image of…”, filename-as-alt |

Gallery requires `image.alt` whenever `image` is set — see [`assets-and-media.md`](assets-and-media.md).

---

## Gallery / Portfolio Asset Notes

- **Gallery module:** Items may **omit** `image` — `GalleryCard` shows honest placeholder text (`Image placeholder for {title}`).
- **Client forks:** Add `public/images/gallery/*` and set `image: { src, alt }` in `gallery.content.ts`. Full workflow: [`gallery-asset-workflow.md`](gallery-asset-workflow.md). Sprint 064 evidence: [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md).
- **Readiness states:** **No images yet** (draft OK) → **Partial images** (document pending IDs) → **Launch-ready images** (required when gallery is primary proof).
- **Portfolio-heavy sites:** Replace placeholders before launch; `studioPortfolio` featured work benefits from real imagery.
- **Not in scope:** lightbox, filters, upload pipeline, CMS sync.

---

## Recipe-Specific Asset Notes

### serviceBusiness

Usually needs:

- Logo / favicon for brand recognition
- Service images — optional
- Team / testimonial photos — optional (text slots in starter)

### studioPortfolio

Usually needs:

- Strong portfolio / gallery images for featured work
- Logo / favicon / OG for social sharing
- Artist / studio imagery when extending content
- Higher visual bar than service-led recipes — run [`visual-qa-checklist.md`](visual-qa-checklist.md)

### localBusiness

Usually needs:

- Logo / favicon
- Storefront / location photo — optional
- Team / service images — optional
- Map or location graphics — only if client provides and licenses

### productBrand

Usually benefits from:

- Product and category photography for featured product slots
- Logo / favicon / OG image for social sharing
- Product group or lifestyle imagery when extending content
- Proof / partner imagery if used in `proofPreview`
- Stronger product visuals than service-led recipes — run [`visual-qa-checklist.md`](visual-qa-checklist.md)
- **Not ecommerce** — no product detail pages or cart assets in Core

### landingPage

Usually benefits from:

- One strong hero or offer visual — campaign, launch, or lead-generation focus
- Clear logo or text-brand decision for single-offer pages
- OG image aligned with the offer message
- Proof / brand assets only if used in `proofPreview` — placeholders OK in starter
- **Not marketing automation** — no analytics, A/B testing, or funnel assets in Core

### personalBrand

Usually benefits from:

- Headshot or portrait — optional hero/about visual when design requires personality-forward branding
- Logo / favicon / OG image for social sharing and link previews
- Featured work visuals for `featured` slots — optional `image` per item; placeholder slots OK in starter
- Proof / appearance assets only if used in `proofPreview` — placeholders OK in starter (e.g. "Client review — pending")
- Stronger personal-brand visuals than service-led recipes when headshots or featured work are used — run [`visual-qa-checklist.md`](visual-qa-checklist.md)
- **Not blog/newsletter/course/membership/booking** — no content publishing, list signup, LMS, membership portal, or scheduling assets in Core
- **Do not use fake credentials, testimonials, follower counts, or guaranteed outcomes** — replace placeholders with client-approved proof only

---

## Asset Intake Checklist

Copy into client fork notes:

| Asset | Local review | Launch | Owner | Status | Notes |
| ----- | ------------ | ------ | ----- | ------ | ----- |
| Logo / wordmark | Optional | Required or text-brand decision | Client | | |
| Favicon | Deferrable | Required | Developer | | |
| OG default image | Deferrable | Required or documented omit | Developer | | |
| Gallery images | Placeholders OK | Approved or accepted | Client | | |
| Featured work (studioPortfolio) | Placeholders OK | Strongly recommended | Client | | |
| Featured products (productBrand) | Placeholders OK | Strongly recommended | Client | | Not ecommerce — inquiry/contact only |
| Hero / offer visual (landingPage) | Placeholders OK | Strongly recommended | Client | | Not marketing automation — single-offer focus |
| Headshot / portrait (personalBrand) | Optional | If shown publicly | Client | | Personality-led branding |
| Featured work (personalBrand) | Placeholders OK | Strongly recommended | Client | | Not blog/newsletter/booking |
| Team headshots | Optional | If shown publicly | Client | | |
| Service images | Optional | If used in design | Client | | |
| Brand colors / fonts | Recommended | Required for brand fit | Client / Dev | | |
| PDFs / downloads | If applicable | If linked | Client | | |

**Status values:** Ready · Missing · Client decision needed · Developer decision needed · Deferred · Not needed

---

## Asset Replacement Workflow

1. **Collect** assets from client ([`client-intake-packet.md`](client-intake-packet.md)).
2. **Confirm ownership** and usage rights.
3. **Place files** under `public/` using recommended folders.
4. **Update references** in `src/content/`, `src/config/`, and metadata (see [`customization-map.md`](customization-map.md)).
5. **Add alt text** for every meaningful image.
6. **Run** `pnpm lint`, `pnpm typecheck`, `pnpm build`.
7. **Run** [`local-preview-checklist.md`](local-preview-checklist.md) and [`visual-qa-checklist.md`](visual-qa-checklist.md).
8. **Run** [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md) checks.
9. **Record** remaining launch-only assets for [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## What Not To Do

- Do **not** commit client-specific assets to **AtlasFront main**.
- Do **not** use random web images or unlicensed stock.
- Do **not** add multi-megabyte unoptimized originals to `public/`.
- Do **not** build upload functionality during a normal client fork.
- Do **not** hide asset paths inside shared Core components — use content/config.
- Do **not** imply real photography exists when placeholders remain (document honestly).

---

*Asset starter pack version: Sprint 040.*
