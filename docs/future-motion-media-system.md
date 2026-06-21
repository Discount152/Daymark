# Future Motion Media System

**Status:** Future capability — documentation only. **Not authorized for implementation.**

This note preserves the product/design decision that Daymark should eventually support optional embedded video-like / motion elements throughout customer websites — inspired by modern website-builder hero sections (for example Squarespace-style motion-rich hero and background media areas).

**This is not AI video generation.** It is a future website media system that can safely support motion-rich sections when owners supply honest media.

> Motion should be living wallpaper with manners: enough movement to feel premium, never enough to steal the steering wheel.

Related: [`templates-page-implementation-handoff.md`](templates-page-implementation-handoff.md), [`workflows/open-design-integration.md`](workflows/open-design-integration.md), [`../AtlasFront/docs/product-marketing-visual-system.md`](../AtlasFront/docs/product-marketing-visual-system.md) (current decorative CSS motion only).

---

## Relationship to current work

Motion media is **future work**.

Do **not** start motion implementation until after:

1. The static six-template visual reference imagery is correct and approved.
2. The static visual matrix is approved.
3. Static AtlasFront foundation components for customer-site sections are stable in controlled phases.
4. Motion media is explicitly selected as a sprint — not assumed from this note.

**Current priority** remains static visual/template foundation for the six customer-site templates:

1. Portfolio / Studio
2. Local Service Site
3. Local Storefront
4. Product Showcase
5. Personal Brand
6. Single-offer Landing Page

AtlasFront today ships **decorative CSS motion** on the Daymark product-marketing homepage (keyframes, `prefers-reduced-motion` respected). That is separate from a future **customer-site motion media system** for exported/handoff websites.

---

## Provisional naming (not locked)

Possible future names — **do not treat as API or component contracts yet:**

- `MotionMediaSystem`
- `MotionMediaHero`
- `MotionMediaPanel`
- `MotionHeroMedia`

Likely future component candidates (provisional): `MotionMedia`, `MotionMediaHero`, `MotionMediaPanel`, `MotionHeroMedia`.

---

## Design intent

Motion should make a customer website feel more alive, premium, and polished.

- Motion acts like **atmosphere**, not the main content delivery mechanism.
- Motion **supports** the page message; it must not compete with it.
- Critical copy, CTAs, and proof belong in **HTML text layered separately** from media.

---

## Product boundaries (required)

When implemented later, the system must respect:

| Rule | Requirement |
| ---- | ----------- |
| Optional | Motion is never required for a site to feel complete |
| Static-first | Static templates must remain beautiful and credible without motion |
| Sequencing | No motion before static media/template foundation is stable |
| No critical text in video | Headlines, prices, CTAs, and proof stay outside the media frame |
| Honest media only | Owner-supplied or explicitly configured media — no fake proof |
| No fake UI | No fake reviews, logos, awards, credentials, scarcity, checkout, booking, maps, analytics, or unsupported features inside motion |
| Not AI video | Daymark does not generate AI video; motion is configured/supplied media |
| Not Daymark hosting | Motion does not imply Daymark hosts final customer websites |
| Export/handoff model | Aligns with preview → export-ready files → customer-chosen host |

---

## Future motion patterns (optional, when implemented)

The system should eventually support patterns such as:

- Muted looping hero / background video
- Video-like hero media panels
- Cinemagraph-style loops
- Animated media blocks
- Image/motion montage or carousel-like hero treatment
- Product or process motion clips
- Atmospheric storefront or studio motion
- Campaign-style animated visual systems
- Poster / static fallback images
- Mobile-specific fallback behavior
- Reduced-motion behavior

---

## Accessibility and performance principles

When implemented later, require by default:

- Muted video by default
- No autoplay with sound
- Looped motion only when appropriate
- Short, compressed clips
- Poster image fallback
- Mobile fallback image or simplified motion
- `prefers-reduced-motion` fallback
- No critical information inside video frames
- HTML text and CTA layered separately from media
- Clear alt / description guidance for static fallback
- Careful file-size and performance budgets
- Graceful degradation if video cannot load

Suggested runtime behavior (conceptual):

```text
Normal motion-capable user:
  show muted looping motion if configured

Reduced-motion user:
  show poster / static fallback instead

Low-performance / mobile fallback:
  prefer poster or simplified media

No media supplied:
  use intentional no-image / no-motion placeholder state
```

---

## Template relevance (future)

How motion could eventually support each template — **without replacing owner content:**

### Portfolio / Studio

- Studio process loop, detail motion, contact-sheet movement
- Slow editorial montage, motion-backed hero or featured-work section
- Motion supports the work; it does not replace portfolio assets

### Local Service Site

- Hands, tools, materials in use; short process loop; vehicle/detail clip
- Before/after context **only** if owner supplies honest material
- Communicates capability — no fake licensing, guarantees, or testimonials

### Local Storefront

- Storefront atmosphere, interior motion, shelf/counter detail
- Helps visitors understand the place — no invented address, hours, maps, reviews, ordering, or reservations

### Product Showcase

- Product turntable loop, material/detail motion, packaging/process clip
- Makes product tangible — no implied ecommerce, cart, inventory, checkout, shipping, or payment

### Personal Brand

- Short speaking/teaching/writing/process clip; workspace detail
- Supports credibility — no implied credentials, audience size, press, recommendations, or booking systems

### Single-offer Landing Page

- Campaign-style animated visual; workshop/event materials; motion-backed CTA section
- Supports one focused action — no fake urgency, countdowns, funnels, analytics, automation, or guaranteed outcomes

---

## Likely future architecture (conceptual only)

**Do not add to source code.** A future schema might resemble:

```ts
type MotionMedia = {
  kind: "image" | "video" | "animated";
  src: string;
  poster?: string;
  mobileSrc?: string;
  mobilePoster?: string;
  alt: string;
  motionIntent:
    | "ambient"
    | "process"
    | "product"
    | "campaign"
    | "identity";
  autoplay?: boolean;
  loop?: boolean;
  muted: true;
  reducedMotionFallback: "poster" | "static-image" | "hide-motion";
  focalPoint?: {
    x: number;
    y: number;
  };
};
```

### Ownership sketch

| Layer | Owner | Notes |
| ----- | ----- | ----- |
| Reusable motion media primitives | **AtlasFront** | Framework-safe, preset-agnostic fallbacks |
| Wizard/editor configuration, export packaging | **Daymark** | Product surfaces; no fake media generation |
| Owner-supplied assets | **Customer** | Honest media only |

---

## When to revisit

Revisit this note when:

- Static template visual foundation is approved
- Static section/media primitives exist for customer sites
- Product explicitly schedules a motion-media sprint
- Open Design proposes motion patterns for a specific template (design intake only until approved)

Until then, treat this document as the single canonical future-capability reference for website motion media.
