# Assets and media

**Visual launch hub:** [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) — draft vs preview vs launch, reader path intake → deploy.

Conventions for **static assets** in AtlasFront-based client sites.

Related: [`customization-map.md`](customization-map.md), [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

**Visual launch hub:** [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) — draft vs preview vs launch, reader path intake → deploy.

**Scope:** This doc covers **general media conventions**. For client fork **intake checklists** and **favicon/OG readiness**, see [`asset-starter-pack.md`](asset-starter-pack.md) and [`social-preview-and-favicon-guide.md`](social-preview-and-favicon-guide.md).

---

## Asset locations

### `public/`

Files in `public/` are served from the site root. Example: `public/logo.svg` → `/logo.svg`.

Current starter includes default Next.js placeholder SVGs (`next.svg`, etc.). **Replace these** for client projects—do not ship demo assets to production.

### Recommended folder structure (client projects)

Organize as you add real assets (create folders when needed—Core does not require them yet):

```
public/
  favicon.ico              # or favicon.svg — browser tab icon
  apple-touch-icon.png     # optional — iOS home screen
  logos/
    logo-mark.svg
    logo-wordmark.svg
  images/
    gallery/
      gallery-paint-correction-01.webp
    team/
      team-jordan-rivera.webp
    og/
      og-default.webp      # social preview default
```

Keep filenames **lowercase, hyphenated, descriptive**. Prefer **WebP** or **SVG** for web; use PNG where transparency or legacy support requires it.

---

## Gallery assets

**Workflow:** [`gallery-asset-workflow.md`](gallery-asset-workflow.md) — optional vs launch-blocking images, folder pattern, checklist. **Sprint 064:** [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md).

### Current Core behavior (Sprint 016; verified Sprint 064 @ `560af7c`)

Gallery items live in `src/content/gallery/gallery.content.ts`. The `GalleryItem` type includes:

- `id`, `title`, optional `description`, optional `category`, optional `featured`
- optional `image` — `{ src, alt, width?, height? }` when real assets exist

Feature components (`GalleryCard`, `GalleryGrid`) in `src/features/gallery/components/` render items:

- **With `image`:** Next.js `<Image>` using `image.src` and required `image.alt`
- **Without `image`:** semantic placeholder text (`Image placeholder for {title}`) for starter/demo content

Starter gallery items **omit `image`** until a client adds files under `public/images/gallery/`. Real client sites should provide both `src` and `alt` for every meaningful photo.

### Recommended item shape

| Field | Required | Notes |
| ----- | -------- | ----- |
| `id` | Yes | Stable key |
| `title` | Yes | Visible heading |
| `image.src` | When showing a photo | Path under `public/`, e.g. `/images/gallery/gallery-paint-correction-01.webp` |
| `image.alt` | When `image` exists | Descriptive alt text—required whenever `image` is set |
| `description` | No | Supporting copy (formerly `caption` in early starter) |
| `category` | No | Grouping label (e.g. “Paint correction”, “Interior”) |
| `featured` | No | Optional flag for homepage highlights |
| `image.width` / `image.height` | No | Optional; layout uses aspect ratio container when omitted |

**Not in scope:** lightbox, filters, upload pipeline, CMS sync, image processing libraries.

**Accessibility:** Never use filename alone as alt text. Describe what the image communicates (e.g. “Black sedan after paint correction, side profile in studio lighting”).

### Image naming examples

```
gallery-paint-correction-before-after-01.webp
gallery-ceramic-coating-hood-02.webp
gallery-interior-detail-seats-03.webp
```

---

## Team and brand assets

| Asset | Typical path | Notes |
| ----- | ------------ | ----- |
| Logo mark | `public/logos/logo-mark.svg` | Used in header when implemented |
| Wordmark | `public/logos/logo-wordmark.svg` | Full logo |
| Team headshots | `public/images/team/team-{slug}.webp` | Match `team` member id/slug in content |

Team members in content do not yet reference image `src` in Core—add when extending the `TeamMember` type for a client.

---

## Favicon and app icons checklist

Before first client deploy, verify:

- [ ] **Favicon** replaced (`public/favicon.ico` or App Router icon file if added later)
- [ ] **Apple touch icon** added if targeting iOS bookmarks (optional)
- [ ] **Browser tab title** correct (from metadata / `site.config.ts` + page titles)
- [ ] Default **Next.js/Vercel SVGs** removed or replaced if they would appear in production
- [ ] Logo files present for header/footer when design uses them

---

## Open Graph (social preview) guidance

Social platforms read Open Graph tags from page metadata.

**Today in Core:**

- `buildPageMetadata` sets `openGraph.url` from canonical pathname + `metadataBase`
- Default OG **image** is not customized per client yet—plan to add when ready

**Recommended client setup:**

1. Create a default share image (1200×630px is a common target)—store at e.g. `public/images/og/og-default.webp`
2. Reference it in metadata when implemented (via `buildPageMetadata` `openGraph.images` or per-route overrides)
3. Verify with platform debuggers after deploy (Facebook Sharing Debugger, LinkedIn Post Inspector, etc.)

**Do not** add OG image generation libraries or image processing dependencies in this sprint—static assets only.

---

## What not to put in `public/`

- Secrets or `.env` files
- Unoptimized multi-megabyte originals (compress before deploy)
- Client-provided files without license/usage rights documented

---

## Deployment reminder

Asset URLs in metadata and sitemap depend on **`NEXT_PUBLIC_SITE_URL`**. After replacing assets or changing the production domain, rebuild and redeploy. See [`deployment-runbook.md`](deployment-runbook.md).

---

*Guide version: Sprint 037.*
