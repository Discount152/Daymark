/**
 * Lightweight homepage recipe variation metadata — not a runtime registry or switcher.
 * Used by `/recipes` index and adoption docs alignment (Sprint 103).
 */

export const NO_CLONE_RULE =
  "Same framework quality system. Different client visual identity." as const;

/** Minimum changes expected in a client fork before launch — not enforced at runtime. */
export const GLOBAL_RECIPE_VARIATION_REQUIREMENTS = [
  "Apply a visual preset (tokens) — do not ship default starter colors/fonts as the client brand.",
  "Replace all starter/reference copy — recipes are rhythms, not finished sites.",
  "Omit optional sections that do not fit the client story (content-driven slots).",
  "Change hero eyebrow, title, subtitle, and primary CTA to match the client offer.",
  "Wire real assets (gallery, team photos, product shots) where the recipe implies visual proof.",
  "Differentiate supporting pages (/services, /gallery, /team) — not only the homepage.",
] as const;

export const HOMEPAGE_RECIPE_IDS = [
  "serviceBusiness",
  "studioPortfolio",
  "localBusiness",
  "productBrand",
  "landingPage",
  "personalBrand",
] as const;

export type HomepageRecipeId = (typeof HOMEPAGE_RECIPE_IDS)[number];

export type HomepageRecipeVariationProfile = {
  id: HomepageRecipeId;
  label: string;
  previewHref: string;
  componentName: string;
  contentModule: string;
  rhythmSummary: string;
  bestFor: string;
  homepageEmphasis: string;
  adoptionNote: string;
  /** Typical section rhythm — omit keys in content to hide optional blocks. */
  sectionOrder: readonly string[];
  coreSectionsUsed: readonly ("HeroSection" | "PrinciplesSection" | "MarketingCtaSection")[];
  differentiationLevers: readonly string[];
  minimumVariation: readonly string[];
  noCloneAntiPatterns: readonly string[];
};

export const homepageRecipeVariationProfiles: readonly HomepageRecipeVariationProfile[] =
  [
    {
      id: "serviceBusiness",
      label: "Service Business",
      previewHref: "/recipes/service-business",
      componentName: "ServiceBusinessHomepage",
      contentModule: "service-business-home.content.ts",
      rhythmSummary:
        "Trust and value props → services preview → process → testimonials → contact CTA.",
      bestFor:
        "Local/professional service providers — detailers, trades, salons, consultants, agencies.",
      homepageEmphasis: "Services, process, and trust before contact.",
      adoptionNote:
        "Import ServiceBusinessHomepage + service-business-home.content.ts into fork src/app/page.tsx.",
      sectionOrder: [
        "hero",
        "valueProps",
        "servicesPreview",
        "process",
        "testimonialsPreview",
        "cta",
      ],
      coreSectionsUsed: [
        "HeroSection",
        "PrinciplesSection",
        "MarketingCtaSection",
      ],
      differentiationLevers: [
        "Lead with service lines and process steps, not portfolio grids.",
        "Use valueProps for outcomes/trust — rename titles to client language.",
        "Omit testimonialsPreview until real quotes exist.",
      ],
      minimumVariation: [
        "Rewrite servicesPreview items to real offerings.",
        "Change process steps to the client's actual workflow.",
        "Use a distinct visual preset from studioPortfolio and landingPage.",
      ],
      noCloneAntiPatterns: [
        "Keeping generic 'professional service you can trust' hero with only a logo swap.",
        "Leaving all six optional sections filled with starter placeholder services.",
      ],
    },
    {
      id: "studioPortfolio",
      label: "Studio Portfolio",
      previewHref: "/recipes/studio-portfolio",
      componentName: "StudioPortfolioHomepage",
      contentModule: "studio-portfolio-home.content.ts",
      rhythmSummary:
        "Featured work grid → specialties → studio intro → process → testimonials → inquiry CTA.",
      bestFor:
        "Visual/portfolio-led studios — photographers, designers, creative agencies.",
      homepageEmphasis: "Featured work and visual proof before services or contact.",
      adoptionNote:
        "Import StudioPortfolioHomepage + studio-portfolio-home.content.ts; wire /gallery when assets exist.",
      sectionOrder: [
        "hero",
        "featuredWork",
        "specialties",
        "studioIntro",
        "process",
        "testimonialsPreview",
        "cta",
      ],
      coreSectionsUsed: ["HeroSection", "MarketingCtaSection"],
      differentiationLevers: [
        "Put featuredWork first after hero — not services list.",
        "Link view-all to /gallery; add real images per gallery-asset workflow.",
        "Omit specialties if the studio has one focused line of work.",
      ],
      minimumVariation: [
        "Replace portfolio slot labels with real project names or categories.",
        "Use gallery launch-ready assets or accept Yellow limitation in writing.",
        "Choose a visual preset that supports photography-led layouts.",
      ],
      noCloneAntiPatterns: [
        "Using studioPortfolio hero but serviceBusiness body sections via copy-paste only.",
        "Claiming portfolio proof while featuredWork slots remain text-only placeholders.",
      ],
    },
    {
      id: "localBusiness",
      label: "Local Business",
      previewHref: "/recipes/local-business",
      componentName: "LocalBusinessHomepage",
      contentModule: "local-business-home.content.ts",
      rhythmSummary:
        "Visit/quick info → offerings → trust points → visit process → reviews → location CTA.",
      bestFor:
        "Brick-and-mortar and neighborhood businesses — shops, cafés, clinics, repair services.",
      homepageEmphasis: "Location, hours, and visit path before deep service detail.",
      adoptionNote:
        "Import LocalBusinessHomepage + local-business-home.content.ts; fill quickInfo with real address/hours.",
      sectionOrder: [
        "hero",
        "quickInfo",
        "offerings",
        "trustPoints",
        "visitProcess",
        "reviewsPreview",
        "locationCta",
      ],
      coreSectionsUsed: [
        "HeroSection",
        "PrinciplesSection",
        "MarketingCtaSection",
      ],
      differentiationLevers: [
        "Surface address, hours, and phone in quickInfo — unique to this recipe.",
        "Use locationCta with map/directions copy, not generic 'contact us' only.",
        "Omit offerings if the business is visit-first with a narrow menu.",
      ],
      minimumVariation: [
        "Replace placeholder address/hours with verified client facts.",
        "Align secondary CTA with walk-in vs appointment model.",
        "Do not reuse productBrand product grids on the same fork.",
      ],
      noCloneAntiPatterns: [
        "Hiding quickInfo but claiming localBusiness — use serviceBusiness instead.",
        "Same hero as serviceBusiness with only business name changed.",
      ],
    },
    {
      id: "productBrand",
      label: "Product Brand",
      previewHref: "/recipes/product-brand",
      componentName: "ProductBrandHomepage",
      contentModule: "product-brand-home.content.ts",
      rhythmSummary:
        "Featured products → categories → brand story → benefits → proof → buying CTA (not checkout).",
      bestFor:
        "Product-led brands — makers, boutiques, specialty goods (no cart/checkout in Core).",
      homepageEmphasis: "Products and categories before brand story — not ecommerce checkout.",
      adoptionNote:
        "Import ProductBrandHomepage + product-brand-home.content.ts; inquiry via /contact only.",
      sectionOrder: [
        "hero",
        "featuredProducts",
        "categories",
        "brandStory",
        "benefits",
        "proofPreview",
        "buyingCta",
      ],
      coreSectionsUsed: [
        "HeroSection",
        "PrinciplesSection",
        "MarketingCtaSection",
      ],
      differentiationLevers: [
        "Lead with product slots and category taxonomy — not service process steps.",
        "State clearly that purchases happen off-site or via inquiry — no cart UI.",
        "Use brandStory for maker narrative, not team bio blocks.",
      ],
      minimumVariation: [
        "Replace product placeholders with real SKU/collection names.",
        "Wire gallery or product photography when available.",
        "Use CTA copy like 'Ask about availability' — not 'Add to cart'.",
      ],
      noCloneAntiPatterns: [
        "Implying ecommerce while Core has no checkout.",
        "Reusing serviceBusiness process section order for a product catalog brand.",
      ],
    },
    {
      id: "landingPage",
      label: "Landing Page",
      previewHref: "/recipes/landing-page",
      componentName: "LandingPageHomepage",
      contentModule: "landing-page-home.content.ts",
      rhythmSummary:
        "Problem → solution/offer → benefits → proof → FAQ preview → single conversion CTA.",
      bestFor:
        "Campaigns, launches, waitlists, and single-offer lead generation (no funnel tooling).",
      homepageEmphasis: "One offer and one primary conversion path — minimal distraction.",
      adoptionNote:
        "Import LandingPageHomepage + landing-page-home.content.ts; consider reduced nav in fork.",
      sectionOrder: [
        "hero",
        "problem",
        "solution",
        "benefits",
        "proofPreview",
        "faqPreview",
        "cta",
      ],
      coreSectionsUsed: [
        "HeroSection",
        "PrinciplesSection",
        "MarketingCtaSection",
      ],
      differentiationLevers: [
        "Keep a single primary CTA repeated intentionally — not a full site map on homepage.",
        "Use problem/solution copy for one campaign — omit unrelated sections.",
        "Omit faqPreview if objections are handled elsewhere.",
      ],
      minimumVariation: [
        "Rewrite problem/solution for one specific offer — not generic starter paragraphs.",
        "Match hero to campaign UTM/message — not corporate homepage tone.",
        "Strip optional site sections in fork nav if running a true landing experience.",
      ],
      noCloneAntiPatterns: [
        "Using landingPage but filling all multi-page service grids on homepage.",
        "Same benefits grid copy as productBrand with a different logo.",
      ],
    },
    {
      id: "personalBrand",
      label: "Personal Brand",
      previewHref: "/recipes/personal-brand",
      componentName: "PersonalBrandHomepage",
      contentModule: "personal-brand-home.content.ts",
      rhythmSummary:
        "Credibility → offers → story → featured work/resources → proof → conversation CTA.",
      bestFor:
        "Consultants, coaches, creators, freelancers (no blog/newsletter/booking in Core).",
      homepageEmphasis: "The individual, credibility, and offers — not a corporate service grid.",
      adoptionNote:
        "Import PersonalBrandHomepage + personal-brand-home.content.ts; use first-person client copy.",
      sectionOrder: [
        "hero",
        "credibility",
        "offers",
        "story",
        "featured",
        "proofPreview",
        "cta",
      ],
      coreSectionsUsed: ["HeroSection", "MarketingCtaSection"],
      differentiationLevers: [
        "No PrinciplesSection — credibility cards replace generic trust grid.",
        "Center hero on the person; use story section for narrative, not brandStory corporate tone.",
        "Omit offers until real packages exist — do not invent pricing.",
      ],
      minimumVariation: [
        "Replace credibility items with verifiable facts only.",
        "Use first-person or founder voice in hero and story.",
        "Differentiate from serviceBusiness by de-emphasizing multi-service grid on homepage.",
      ],
      noCloneAntiPatterns: [
        "Third-person corporate copy on a personalBrand recipe.",
        "Invented awards, follower counts, or 'as seen in' logos without client approval.",
      ],
    },
  ];

export function getHomepageRecipeVariationProfile(
  id: HomepageRecipeId,
): HomepageRecipeVariationProfile {
  const profile = homepageRecipeVariationProfiles.find((r) => r.id === id);
  if (!profile) {
    throw new Error(`Unknown homepage recipe id: ${id}`);
  }
  return profile;
}
