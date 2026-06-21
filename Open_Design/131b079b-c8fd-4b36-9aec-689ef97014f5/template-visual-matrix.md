# Daymark template visual matrix

Phase 1B high-fidelity art-direction note for six Daymark customer-site template directions.

## Scope lock

- This is a design/reference matrix only.
- It does not create implementation code, engineering prompts, full websites, or a new Daymark homepage.
- The six frames represent the owner's customer-facing website, not the Daymark product.
- Existing Daymark and AtlasFront source folders were read as references only.
- Existing `*-v1.svg` assets remain unchanged.
- New `*-v2.png` assets are fictional, generated art-direction references stored only in `template-visual-matrix-assets/`.
- Every template must remain useful when the owner has no images.

## Sources used

- `D:\Downloads\daymark_visual_template_system.docx`
- `F:\Frameworks\Daymark\src\user-stories.md`
- `F:\Frameworks\Daymark\src\platform\onboarding\site-archetypes.ts`
- `F:\Frameworks\Daymark\src\content\pages\templates.content.ts`
- `template-visual-matrix.html`
- `template-visual-matrix.md`

## Shared rules

- No fake testimonials, reviews, awards, clients, credentials, locations, stock, checkout, booking, timers, scarcity, or hosting/export claims.
- Generated images contain no text, logos, real businesses, real places, readable labels, fake proof, or real testimonials.
- CTAs describe visitor intent without implying unavailable Daymark behavior.
- No-image fallbacks are first-class states, not broken image placeholders.
- AtlasFront implementation should use existing primitives or small reusable additions, not Daymark-only CSS.

## Generated v2 asset index

| Template | File | Aspect ratio | Placement | Alt-text direction |
| --- | --- | --- | --- | --- |
| Portfolio / studio | `template-visual-matrix-assets/portfolio-studio-hero-v2.png` | 3:2 | Dominant editorial work area on desktop; first media block on mobile | Describe expressive mural/process work, blank contact sheets, and studio materials without client names, awards, or completed-project claims. |
| Local service site | `template-visual-matrix-assets/local-service-hero-v2.png` | 3:2 | Real-work context image paired with service/trust/action prompts | Describe hands repairing and painting trim with unbranded materials without licensing, insurance, guarantees, or service-area claims. |
| Local storefront | `template-visual-matrix-assets/local-storefront-hero-v2.png` | 3:2 | Full-bleed place-led hero with visit-info overlay | Describe a fictional blank-sign storefront threshold and warm interior atmosphere without address, hours, reviews, or business identity. |
| Product showcase | `template-visual-matrix-assets/product-showcase-hero-v2.png` | 3:2 | Lookbook product stage with material/detail rail | Describe an unbranded sculptural lamp family, blank packaging, and material details without price, stock, cart, checkout, or shipping cues. |
| Personal brand | `template-visual-matrix-assets/personal-brand-portrait-v2.png` | 3:2 | Practice-led portrait/identity panel paired with offer/resource rail | Describe a fictional independent professional working with a small model and material wall without credentials, publication marks, audience size, or endorsements. |
| Single-offer landing page | `template-visual-matrix-assets/single-offer-hero-v2.png` | 3:2 | Secondary campaign support image beside benefit/objection/action stack | Describe blank campaign-kit materials, strong color blocks, and ribbon without timers, urgency, prices, forms, automation, analytics, or guaranteed outcomes. |

## Template notes

### Portfolio / studio

- Visual personality: editorial, image-led, quiet, confident, spacious.
- Typography direction: expressive serif display for the first-view headline; small, useful captions and metadata; restrained sans body.
- Image strategy: one dominant full-height creative-process image with small caption cards. The image leads before biography or service copy.
- Image description: expressive mural work in progress with blank process sheets, contact-sheet rhythm, fabric/material cues, and a distinctive studio wall.
- Image file: `template-visual-matrix-assets/portfolio-studio-hero-v2.png`; 3:2; dominant desktop work panel and first mobile media block; alt text should describe mural/process work without naming clients or awards.
- No-image fallback: large labeled work slot, two supporting work prompts, project-title fields, and caption guidance.
- Six-section rhythm: visual work hero, featured work, specialties, studio context, proof only if supplied, inquiry CTA.
- CTA language direction: calm and direct, such as "Inquire about a project", "Start an inquiry", or "Discuss a project".
- Proof/no-claim rules: no invented clients, publications, awards, followers, case-study results, booking systems, or completed projects.
- Existing AtlasFront support: Container, Section, Card, Button, Badge, GalleryGrid/GalleryCard, MarketingCtaSection, `MediaHeroSection`, `EditorialMediaMosaic`, `SiteHeader` customer-site navigation modes (AtlasFront Phase 2A).
- AtlasFront Phase 2A landed: Portfolio / Studio foundation primitives above plus `StudioPortfolioHomepage` recipe opt-in for `mediaHero` and `editorialWork`.
- Remaining gap for this template: motion media remains future work only (Daymark `docs/future-motion-media-system.md`); static media foundation is in place.
- Image differentiation: the most expressive and editorial image in the set; it uses a large work-in-progress wall rather than service labor, place atmosphere, product objects, portraiture, or campaign materials.
- Why this feels different: it starts with image and caption rhythm, uses a more editorial type voice, pushes biography below the first viewport, and makes the CTA secondary to seeing the work.

### Local service site

- Visual personality: professional, dependable, human, organized.
- Typography direction: sturdy sans display, short scan labels, practical body copy with no ornamental tone.
- Image strategy: active repair/paint image paired with a service memo and structured trust/action prompts.
- Image description: hands repairing and painting interior trim with blank/unbranded work materials, drop cloth, brush, and putty knife.
- Image file: `template-visual-matrix-assets/local-service-hero-v2.png`; 3:2; service context panel beside offer copy; alt text should describe practical repair work without suggesting credentials or guarantees.
- No-image fallback: service promise, service-area prompt, service list, trust prompt, and clear contact action remain the composition.
- Six-section rhythm: service promise, trust/action band, services, process, proof only if supplied, contact CTA.
- CTA language direction: practical, such as "Request an estimate", "Contact about a project", or "Ask about availability".
- Proof/no-claim rules: no quote automation, booking widgets, licenses, insurance, testimonials, guarantees, response times, or service areas unless supplied.
- Existing AtlasFront support: HeroSection, `MediaHeroSection` (AtlasFront Phase 2A), ServicesList/ServiceCard, Card, Button, Badge, Container, Section, FaqList, MarketingCtaSection, `SiteHeader` customer-site navigation modes (AtlasFront Phase 2A).
- Missing AtlasFront primitive: `ActionInfoBand` (future; Local Service trust/action band variant).
- Why existing components are insufficient: `MediaHeroSection` covers the image-plus-memo hero, but the refined first viewport still needs an honest trust/contact band tied to owner-supplied data.
- Image differentiation: the only image centered on hands doing a practical job; it avoids the portfolio's expressive studio mood, the storefront's visit cue, and the product template's controlled object staging.
- Why this feels different: it is action-led and information-led, with work-context imagery supporting the service promise rather than becoming a decorative hero card.

### Local storefront

- Visual personality: welcoming, local, useful, place-led.
- Typography direction: friendly but compact; visit labels and action text need stronger information hierarchy than long marketing copy.
- Image strategy: full-bleed storefront threshold image with hours/location/action prompts integrated into the first viewport.
- Image description: bright fictional shop entrance with blank signs, open door, warm counter, shelves, plants, and interior depth.
- Image file: `template-visual-matrix-assets/local-storefront-hero-v2.png`; 3:2; full-width desktop place hero and mobile place cue; alt text should describe fictional storefront atmosphere without address, hours, or business identity.
- No-image fallback: visit-information band becomes the main visual anchor, with owner-supplied prompts for hours, address/service area, visitor notes, and action.
- Six-section rhythm: location hero, visit info, offerings, visit guidance, proof only if supplied, visit CTA.
- CTA language direction: visitor planning, such as "Plan a visit", "Call before visiting", "View menu", or "Contact the shop". Directions only when a real owner link exists.
- Proof/no-claim rules: no fake address, hours, maps, reservations, online ordering, delivery, reviews, awards, or local proof.
- Existing AtlasFront support: HeroSection, `MediaHeroSection` (AtlasFront Phase 2A), Card, Button, Badge, Container, Section, GalleryGrid/GalleryCard, FaqList, MarketingCtaSection, `SiteHeader` customer-site navigation modes (AtlasFront Phase 2A).
- Missing AtlasFront primitive: `ActionInfoBand` visit-info variant (future; Local Storefront hours/location/visitor guidance band).
- Why existing components are insufficient: `MediaHeroSection` can support the place-led hero, but hours, location mode, visitor guidance, and CTA still need a structured reusable info band.
- Image differentiation: the only place-led image; it gives visitors a sense of arrival and threshold, unlike the local-service job context or product showcase still life.
- Why this feels different: it is place-first and utility-first, using a visit-planning band as the visual anchor instead of a generic copy/media split.

### Product showcase

- Visual personality: tactile, premium, lookbook-like, calm.
- Typography direction: refined display headline, concise material labels, no ecommerce microcopy.
- Image strategy: product-family lookbook stage with nearby detail chips for material, use case, and inquiry path.
- Image description: unbranded sculptural desk lamps with blank packaging blocks, material samples, warm metal, stone texture, and one clear hero object.
- Image file: `template-visual-matrix-assets/product-showcase-hero-v2.png`; 3:2; central lookbook stage with detail rail; alt text should describe unbranded product forms and materials without price, stock, or purchase claims.
- No-image fallback: product silhouette slots, material/use-case prompts, and collection placeholders.
- Six-section rhythm: product hero, collection, materials, use cases, proof only if supplied, inquiry CTA.
- CTA language direction: inquiry-led, such as "Ask about the collection", "Request product details", or "Contact the maker". External stockist/shop link only when supplied.
- Proof/no-claim rules: no cart, checkout, payments, inventory, shipping, subscriptions, prices, stock counts, or fake customer proof.
- Existing AtlasFront support: HeroSection, `MediaHeroSection` (AtlasFront Phase 2A), GalleryGrid/GalleryCard, Card, Button, Badge, Container, Section, FaqList, MarketingCtaSection, `SiteHeader` customer-site navigation modes (AtlasFront Phase 2A).
- Missing AtlasFront primitive: `MediaDetailStage` (deferred until Product Showcase phase).
- Why existing components are insufficient: `MediaHeroSection` and GalleryGrid are not enough for a tactile product hero that combines staged media, detail chips, and inquiry framing while explicitly avoiding ecommerce behavior.
- Image differentiation: the only image where a product family is unmistakably the subject; it uses controlled object hierarchy rather than work process, portrait, storefront, or campaign energy.
- Why this feels different: it behaves like a lookbook, with product detail and material hierarchy doing the persuasive work instead of service trust prompts or visit information.

### Personal brand

- Visual personality: warm, credible, direct, human without generic coach-template styling.
- Typography direction: confident sans display, conversational body, compact offer/resource labels.
- Image strategy: practice-led portrait/identity panel paired with offer/resource/contact rail; no long biography in the first viewport.
- Image description: fictional independent professional working with a small model and material samples in a calm studio, with blank boards and no credential signals.
- Image file: `template-visual-matrix-assets/personal-brand-portrait-v2.png`; 3:2; portrait/identity panel; alt text should describe a fictional professional and practice artifact without credentials, publications, audience size, or endorsements.
- No-image fallback: initials or identity panel plus offer/resource cards.
- Six-section rhythm: intro hero, who they help, offers/resources, story, proof only if supplied, contact CTA.
- CTA language direction: personal and low-pressure, such as "Start a conversation", "Get in touch", "Work with me", or "Send an inquiry".
- Proof/no-claim rules: no fake credentials, audience size, publications, recommendations, social reach, speaking history, or booking system.
- Existing AtlasFront support: HeroSection, `MediaHeroSection` (AtlasFront Phase 2A), Card, Button, Badge, Container, Section, GalleryGrid/GalleryCard, FaqList, MarketingCtaSection, `SiteHeader` customer-site navigation modes (AtlasFront Phase 2A).
- Missing AtlasFront primitive: `ProfileIntroSection`.
- Why existing components are insufficient: generic cards can show offers, but the first viewport needs a reusable portrait/identity panel with offer links and direct contact path.
- Image differentiation: the only human-led image; it shows point of view through a practice artifact rather than a stock headshot, job-site action, product object, or campaign kit.
- Why this feels different: it leads with a person and modular resource rail, not a service promise, product object stage, or campaign CTA stack.

### Single-offer landing page

- Visual personality: focused, energetic, campaign-like, trustworthy.
- Typography direction: stronger, tighter display type; short benefit and objection labels; minimal navigation.
- Image strategy: less image-dependent than the other templates. The v2 image supports the offer system with bold campaign materials, but the benefit/action stack is the main hierarchy.
- Image description: blank folded guide, blank cards, ribbon, kit pieces, and strong blue/yellow/orange color blocks arranged around one focused action mood.
- Image file: `template-visual-matrix-assets/single-offer-hero-v2.png`; 3:2; secondary campaign support image; alt text should describe blank campaign materials without urgency, forms, prices, analytics, or guaranteed outcomes.
- No-image fallback: offer summary, benefit blocks, action block, and objection prompts carry the first viewport.
- Six-section rhythm: offer hero, problem, what visitors get, benefits/FAQ, proof only if supplied, repeated CTA.
- CTA language direction: one clear action, such as "Request details", "Register interest", or "Contact about the offer". Use a real externally supported action only when the owner supplies it.
- Proof/no-claim rules: no countdowns, scarcity, fake urgency, guaranteed outcomes, funnels, analytics, automation, payments, or waitlist delivery claims.
- Existing AtlasFront support: HeroSection, `MediaHeroSection` (AtlasFront Phase 2A), Card, Button, Badge, Container, Section, FaqList, MarketingCtaSection, `SiteHeader` customer-site navigation modes (AtlasFront Phase 2A).
- Missing AtlasFront primitive: `OfferDecisionStack`.
- Why existing components are insufficient: current pieces can render the parts, but the first viewport needs benefit, objection, and CTA modules locked into one decision path so it does not become a generic hero plus card row.
- Image differentiation: the only campaign-like image; it is graphic, bright, and action-oriented, while staying secondary to the offer decision stack rather than becoming product or storefront imagery.
- Why this feels different: it uses the most decisive CTA rhythm, makes imagery secondary, and introduces objection handling before the page scrolls.

## Phase 2 AtlasFront Foundation

Phase 2 should not build every named gap in this matrix at once. **Phase 2A (Portfolio / Studio foundation) has landed in AtlasFront** (`3b2a4ba`). Later phases should introduce template-specific primitives only when their template direction requires them.

Motion media remains a future capability lane only. It is documented in Daymark `docs/future-motion-media-system.md` and is **not implemented**. Phase 2A kept `MediaHeroSection` static; video, animated media, and advanced motion states are not part of current AtlasFront capability.

### Completed in AtlasFront Phase 2A

- `MediaHeroSection` — shared static media hero with intentional no-image behavior; reusable across image-led customer-site templates.
- `EditorialMediaMosaic` — Portfolio / Studio asymmetric work mosaic with dominant and supporting slots.
- Extend existing `SiteHeader` — customer-site navigation modes (`default`, `minimal`, `none`, `action-led`) and optional primary action; no separate `CustomerSiteHeaderPreset`.
- `StudioPortfolioHomepage` recipe opt-in for `mediaHero` and `editorialWork`.

### Still future / deferred

- `ActionInfoBand` — Local Service and Local Storefront trust, visit, hours, location/service-area, and action prompts (Local Service `TrustActionBand` and Local Storefront `VisitInfoBand` are later variants, not separate immediate primitives).
- `MediaDetailStage` — defer until Product Showcase phase.
- `ProfileIntroSection` — defer until Personal Brand phase.
- `OfferDecisionStack` — defer until Single-offer Landing Page phase.
- Motion media system — future documentation only; not authorized for implementation.

Do not create a separate `NoImageMediaSlot` primitive unless implementation proves it is necessary. No-image behavior belongs in relevant media primitives first.

### Implementation order (remaining)

- Local Service and Local Storefront shared service/visit patterns, primarily through `ActionInfoBand` variants.
- Product Showcase detail/lookbook patterns.
- Single-offer decision/CTA patterns.
- Personal Brand profile/identity patterns.

### Existing AtlasFront components that already suffice

- Container
- Section
- Card
- Button
- Badge
- HeroSection
- PageHeroSection
- MarketingCtaSection
- GalleryGrid / GalleryCard
- ServicesList / ServiceCard
- FaqList
- TestimonialsGrid, only for real owner-supplied proof and never as generated fake proof
- Existing content-driven recipe slots, where they do not force Daymark product-marketing sections into customer-site templates

## Final Phase 1B aligned gap list (updated after Phase 2A)

**Landed in AtlasFront Phase 2A:**

- `MediaHeroSection`
- `EditorialMediaMosaic`
- Extend existing `SiteHeader`

**Still open:**

- `ActionInfoBand`
- Deferred: `MediaDetailStage`
- Deferred: `ProfileIntroSection`
- Deferred: `OfferDecisionStack`
- Deferred: Motion media system (future capability note only)

Phase 1B stops at the refined matrix and gap report. Phase 2A implementation lives in AtlasFront; this matrix remains the visual direction reference.
