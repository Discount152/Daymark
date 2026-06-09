# Social Preview And Favicon Guide

How AtlasFront **client forks** should handle favicon, icons, and Open Graph / social preview metadata.

Related: [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`assets-and-media.md`](assets-and-media.md), [`deployment-runbook.md`](deployment-runbook.md), [`first-deploy-checklist.md`](first-deploy-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md), [`local-preview-checklist.md`](local-preview-checklist.md).

Sprint 037 — **guidance only**; not automated OG generation.

---

## Purpose

Explains how client forks should plan, place, and verify **favicon** and **social preview** assets.

It makes clear:

- **Local preview** can proceed with placeholders if documented ([`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md) — Local Client Preview State).
- **Public launch** should not ship accidental starter icons/OG — require final assets or **Yellow** written acceptance ([`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md)).
- This doc does **not** implement image generation, OG automation, or new dependencies.

---

## Current State (AtlasFront main — inspected Sprint 037)

| Area | Current behavior |
| ---- | ---------------- |
| **`public/`** | Default Next.js placeholder SVGs only (`next.svg`, `vercel.svg`, `globe.svg`, `file.svg`, `window.svg`). **No** `favicon.ico`, **no** `logos/`, **no** `images/og/`. |
| **Favicon / app icons** | **Not configured** — no `public/favicon.ico`, no `src/app/icon.tsx` or `apple-icon.tsx`. Browser may show generic icon. |
| **Site header brand** | Text-only — `SiteHeader` renders `siteConfig.name` from [`site.config.ts`](../src/config/site.config.ts); no logo `<Image>`. |
| **Site identity** | [`site.config.ts`](../src/config/site.config.ts) — `name`, `description`, `url` (`NEXT_PUBLIC_SITE_URL`), business block, social URLs. |
| **SEO defaults** | [`seo.config.ts`](../src/config/seo.config.ts) — `defaultTitle`, `defaultDescription`, `titleTemplate`, `locale`, `twitterHandle`. |
| **Metadata helper** | [`src/lib/metadata.ts`](../src/lib/metadata.ts) — `buildPageMetadata()`, `buildRootMetadata()`, `getCanonicalUrl()`. |
| **Root layout** | [`src/app/layout.tsx`](../src/app/layout.tsx) — exports `metadata = buildRootMetadata()`. |
| **Open Graph today** | Title, description, URL, `siteName`, `locale`, `type: website` — **no default `openGraph.images`**. |
| **Twitter card** | `summary_large_image` set in metadata helper — **no default image URL**. |
| **Per-route metadata** | Recipe preview routes and marketing pages use `buildPageMetadata({ title, description, pathname })`. |
| **Deferred** | Default OG image wiring, favicon files, logo in header, automated social preview generation. |

Client forks add files under `public/` and extend metadata when ready — see workflow below.

---

## Favicon / Icon Checklist

| Check | OK |
| ----- | -- |
| Favicon file present in client fork (`public/favicon.ico` or App Router icon file) | |
| Icon visible in browser tab on local preview | |
| Icon matches client brand (or deferral documented) | |
| File path confirmed and not broken after deploy | |
| Old starter / framework icon not left unintentionally | |
| Apple touch icon considered if iOS bookmarks matter (optional) | |

**AtlasFront main:** favicon intentionally absent — do not add client favicons upstream.

---

## Open Graph / Social Checklist

| Check | OK |
| ----- | -- |
| Site title reviewed (`site.config`, page overrides) | |
| Default description reviewed | |
| Production `NEXT_PUBLIC_SITE_URL` set for canonical/OG URLs | |
| OG image path decided (e.g. `/images/og/og-default.webp`) | |
| OG image file exists in `public/` when used | |
| Dimensions appropriate (1200×630 common target) if known | |
| Metadata wired — e.g. `buildPageMetadata({ openGraph: { images: [...] } })` when implemented in fork | |
| No starter/demo OG image left on production domain | |
| Manual preview tested post-deploy when possible | |

**Today:** wiring `openGraph.images` is a **client fork** metadata extension — Core helper accepts `openGraph` spread overrides via `SeoMetadata`.

---

## Recommended OG Image Content

Safe generic composition (client or designer supplied — **do not generate in this sprint**):

- Client logo or business name
- Short tagline or service category
- Brand-aligned background with **clear contrast**
- Large readable text — avoid tiny type
- No misleading claims or fake reviews

Store at e.g. `public/images/og/og-default.webp`.

---

## Local Preview vs Launch

| Gate | Favicon | OG / social | Metadata |
| ---- | ------- | ----------- | -------- |
| **Local preview** | Placeholder OK if documented | Deferrable | Should not show wrong client name or demo copy |
| **Public launch** | Final or approved | Final or intentional omit documented | Title, description, canonical URL match production |

Local preview ≠ launch — see [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## Testing Steps

### Local

1. Start dev server — [`local-preview-checklist.md`](local-preview-checklist.md).
2. Open homepage — check **browser tab** icon and **document title**.
3. View page source or devtools — confirm `<title>`, meta description, OG tags.
4. Confirm expected asset URLs load (no 404 for `/favicon.ico` or OG path if configured).
5. Run [`visual-qa-checklist.md`](visual-qa-checklist.md) asset section.

### After deploy

1. Set production `NEXT_PUBLIC_SITE_URL` — [`deployment-runbook.md`](deployment-runbook.md).
2. Rebuild and redeploy so `metadataBase` and sitemap match production origin.
3. Spot-check `/`, `/contact`, and primary marketing routes.
4. Test social preview with platform tools when available (Facebook Sharing Debugger, LinkedIn Post Inspector, etc.).
5. Complete [`first-deploy-checklist.md`](first-deploy-checklist.md) and launch asset rows in [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

---

## Wiring OG Image (client fork pattern)

Conceptual — add when client asset exists:

```typescript
// Example per-route or root metadata extension in client fork
buildPageMetadata({
  pathname: "/",
  openGraph: {
    images: [{ url: "/images/og/og-default.webp", width: 1200, height: 630, alt: "…" }],
  },
});
```

Use paths relative to `public/`. Rebuild after asset or URL changes.

---

## Report Template

Save in **client copy**:

```markdown
# Social Preview / Favicon Report

## Site / Client

## Favicon Status

(file path, verified in tab, deferrals)

## OG Image Status

(file path, dimensions, wired in metadata, deferrals)

## Metadata Status

(title, description, NEXT_PUBLIC_SITE_URL, canonical)

## Files Changed

## Local Preview Notes

## Launch Follow-Ups
```

---

*Social preview and favicon guide version: Sprint 037.*
