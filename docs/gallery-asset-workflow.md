# Gallery Asset Workflow

How **client forks** prepare, add, and verify gallery images for the AtlasFront **gallery** feature module (Level 2).

Related: [`visual-launch-readiness-workflow.md`](visual-launch-readiness-workflow.md), [`gallery-optional-image-asset-polish-report.md`](gallery-optional-image-asset-polish-report.md), [`assets-and-media.md`](assets-and-media.md), [`asset-starter-pack.md`](asset-starter-pack.md), [`feature-module-contract.md`](feature-module-contract.md), [`visual-qa-checklist.md`](visual-qa-checklist.md), [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md).

Sprint 064 — **workflow only**; no lightbox, upload, CMS, or source changes in AtlasFront main.

---

## Purpose

The gallery module supports **optional** `image` on each `GalleryItem`. Starter content intentionally omits images; client forks add files under `public/` and wire `image` in `gallery.content.ts`.

This doc answers:

- When missing images are acceptable
- When they are launch-blocking
- Where files live
- What to verify before launch

---

## Current Gallery Item Image Shape

From `src/features/gallery/types/gallery.types.ts` (HEAD):

```ts
type GalleryImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type GalleryItem = {
  id: string;
  title: string;
  description?: string;
  category?: string;
  featured?: boolean;
  image?: GalleryImage; // optional
};
```

**Rendering:** `GalleryCard` uses Next.js `<Image>` when `image` has non-empty `src` and `alt`; otherwise shows a generic **“No image added yet”** placeholder (not portfolio proof).

**Readiness states (Sprint 102):** `src/features/gallery/lib/gallery-readiness.ts` — `empty`, `no-images`, `partial`, `launch-ready`. `GalleryGrid` can show an honest note via `showReadinessNote` (used on `/gallery`).

| State | Meaning |
| ----- | ------- |
| `empty` | No gallery items in content |
| `no-images` | Items exist; none have wired `image` (AtlasFront starter) |
| `partial` | Some items have `image`, others do not |
| `launch-ready` | Every item has `image` with `src` + `alt` |

**Still not implemented:** lightbox, upload, CMS, filters, media manager.

---

## When Images Are Optional

| Situation | OK? |
| --------- | --- |
| AtlasFront reference / starter site | **Yes** — all starter items omit `image` |
| Client fork — early draft / content planning | **Yes** — document asset gap |
| Local preview before assets arrive | **Yes** — pass [`local-preview-checklist.md`](local-preview-checklist.md) if placeholders labeled |
| `/gallery` not in launch scope | **Yes** — omit route or defer gallery work |

**Required honesty:** Page intro and cards must not imply real portfolio photography exists when `image` is omitted.

---

## When Images Are Launch-Blocking

| Situation | Expectation |
| --------- | ----------- |
| Gallery is **primary proof** (studio, creative, product showcase) | Real images + alt + rights before public launch |
| Homepage recipe highlights **featured work** from gallery | Matching assets for featured items |
| Client marketing promises a **portfolio** on `/gallery` | No long-term placeholder grid at launch without **Yellow** written acceptance |

**Not launch-blocking by default:** Service-led sites with `/gallery` de-emphasized or accepted as Yellow limitation.

---

## Recommended Client Folder Pattern

Default pattern (adjust per client):

```
public/images/gallery/
```

Optional subfolders when volume grows:

```
public/images/gallery/projects/
public/images/gallery/products/
public/images/gallery/team/
```

**URL rule:** `public/images/gallery/foo.webp` → `src: "/images/gallery/foo.webp"` in content.

Do not hotlink external URLs unless the client explicitly owns CDN/hosting and delivery is stable.

---

## Asset Readiness States

| State | Description | Launch |
| ----- | ----------- | ------ |
| **No images yet** | All items omit `image`; placeholders visible | OK for draft / Yellow launch with sign-off |
| **Partial images** | Some items have `image`, some omit | OK if documented; list pending item IDs in fork notes |
| **Launch-ready images** | Every launch-scope item that should show a photo has `image` + alt + rights | Required when gallery is launch-critical |

Record state in kickoff summary and launch checklist.

---

## Asset Checklist (per item with `image`)

- [ ] File exists under `public/` at the path in `image.src`
- [ ] Client owns image or has **usage rights** documented
- [ ] `image.alt` is descriptive (not filename-only)
- [ ] `title` / `description` match the photo (no fake project claims)
- [ ] Mobile layout checked on `/gallery` ([`visual-qa-checklist.md`](visual-qa-checklist.md))
- [ ] Large files reviewed (reasonable dimensions; prefer WebP/AVIF when practical)
- [ ] Broken `src` tested in local preview (Next build should not 404 silently in QA)

---

## Content Wiring

1. Add files under `public/images/gallery/`
2. Edit `src/content/gallery/gallery.content.ts` — add `image: { src, alt }` per item
3. Keep `id` stable when replacing photos
4. Run `pnpm build` in client fork before launch

**Data flow:** `gallery.content.ts` → `getGalleryItems()` → `/gallery` → `GalleryGrid` → `GalleryCard`.

---

## Launch Decision

| Decision | When |
| -------- | ---- |
| **OK for draft** | Placeholders only; asset gap documented |
| **OK for launch with limitation** | Yellow sign-off — partial or placeholder gallery acceptable short-term |
| **Launch-blocking** | Gallery is primary CTA/proof and placeholders would mislead visitors |

See [`client-launch-readiness-checklist.md`](client-launch-readiness-checklist.md) — Branding / Assets and accepted limitations.

---

## Future-Only (not in AtlasFront main today)

- Lightbox / modal zoom
- Category filters / tagging UI
- Upload pipeline or CMS/media library
- Automated image optimization beyond Next.js `<Image>` defaults
- Runtime validation of `gallery.content.ts`

---

*Gallery asset workflow version: Sprint 064.*
