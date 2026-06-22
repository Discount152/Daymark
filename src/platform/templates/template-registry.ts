import { buildNewSiteSetupPath } from "@/platform/onboarding/new-site-setup-path";

import { getSiteArchetype } from "@/platform/onboarding/site-archetypes";

import type {
  TemplatePreviewAsset,
  TemplateRegistryEntry,
  TemplateSlug,
} from "./template-registry.types";

import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";



export type {

  TemplateBrowseFacet,

  TemplateImageMode,

  TemplatePreviewAsset,

  TemplateRegistryEntry,

  TemplateRegistryStatus,

  TemplateSlug,

} from "./template-registry.types";

export {

  OPEN_DESIGN_MATRIX_ASSET_BASE,

  RUNTIME_TEMPLATE_IMAGE_BASE,

  RUNTIME_TEMPLATE_PREVIEW_HEIGHT,

  RUNTIME_TEMPLATE_PREVIEW_WIDTH,

  TEMPLATE_SLUGS,

} from "./template-registry.types";



const MATRIX_ASSET_BASE =

  "Open_Design/131b079b-c8fd-4b36-9aec-689ef97014f5/template-visual-matrix-assets";



function runtimePreviewAsset(

  slug: TemplateSlug,

  openDesignFilename: string,

  alt: string,

): TemplatePreviewAsset {

  return {

    openDesignAssetPath: `${MATRIX_ASSET_BASE}/${openDesignFilename}`,

    alt,

    runtimeReady: true,

    runtimeSrc: `/images/templates/${slug}.jpg`,

    width: 1280,

    height: 853,

  };

}



function buildEntry(

  config: Omit<

    TemplateRegistryEntry,

    "showroomPath" | "useTemplatePath" | "sectionNeeds"

  > & { sectionNeeds?: readonly string[] },

): TemplateRegistryEntry {

  const archetype = getSiteArchetype(config.archetypeId);

  return {

    ...config,

    sectionNeeds: config.sectionNeeds ?? [...archetype.pageSummary],

    showroomPath: `/templates/${config.slug}`,

    useTemplatePath: buildNewSiteSetupPath(config.archetypeId),

  };

}



/** Canonical Daymark template registry — single source of truth for customer-facing template metadata. */

export const TEMPLATE_REGISTRY: readonly TemplateRegistryEntry[] = [

  buildEntry({

    slug: "portfolio-studio",

    archetypeId: "studio-portfolio",

    name: "Portfolio / studio",

    shortName: "Portfolio",

    summary:

      "Lead with visual work, process, and studio identity before biography or service copy.",

    bestFor: [

      "Photographers, designers, salons, artists, and studios led by visual work",

    ],

    goals: ["view-work", "contact", "quote"],

    styleTags: ["editorial", "image-led", "quiet", "spacious"],

    useCaseTags: ["creative-work", "portfolio", "in-person-services"],

    imageMode: "image-led",

    browseFacet: "creative",

    galleryOverlayLine: "Lead with your work.",

    previewAsset: runtimePreviewAsset(

      "portfolio-studio",

      "portfolio-studio-hero-v2.png",

      "Expressive mural work in progress with blank process sheets and studio materials.",

    ),

    status: "foundation-ready",

  }),

  buildEntry({

    slug: "local-service",

    archetypeId: "service-business",

    name: "Local service site",

    shortName: "Local service",

    summary:

      "Explain what you do, build trust, and make contact straightforward for service-led businesses.",

    bestFor: [

      "Service providers, trades, agencies, and consultants who win work through inquiries",

    ],

    goals: ["contact", "quote", "learn-signup"],

    styleTags: ["professional", "dependable", "organized"],

    useCaseTags: ["services", "local-business", "info-heavy"],

    imageMode: "practical",

    browseFacet: "local",

    galleryOverlayLine: "Explain the service and how to get in touch.",

    previewAsset: runtimePreviewAsset(

      "local-service",

      "local-service-hero-v2.png",

      "Hands repairing and painting interior trim with unbranded work materials.",

    ),

    status: "starter-ready",

  }),

  buildEntry({

    slug: "local-storefront",

    archetypeId: "local-business",

    name: "Local storefront",

    shortName: "Storefront",

    summary:

      "Help visitors find hours, location, and how to visit or reach you in person.",

    bestFor: ["Shops, cafés, salons, and places customers visit in person"],

    goals: ["visit", "contact"],

    styleTags: ["welcoming", "place-led", "utility-first"],

    useCaseTags: ["local-place", "in-person", "visit-planning"],

    imageMode: "balanced",

    browseFacet: "local",

    galleryOverlayLine: "Share the place, hours, and what you offer.",

    previewAsset: runtimePreviewAsset(

      "local-storefront",

      "local-storefront-hero-v2.png",

      "Fictional blank-sign storefront threshold and warm interior atmosphere.",

    ),

    status: "starter-ready",

  }),

  buildEntry({

    slug: "product-showcase",

    archetypeId: "product-brand",

    name: "Product showcase",

    shortName: "Product",

    summary:

      "Show products and drive inquiries without implying checkout, cart, or inventory.",

    bestFor: ["Makers and brands showcasing products without online checkout yet"],

    goals: ["browse-products", "contact", "quote"],

    styleTags: ["tactile", "lookbook", "premium", "calm"],

    useCaseTags: ["products", "catalog", "inquiry-led"],

    imageMode: "image-led",

    browseFacet: "products",

    galleryOverlayLine: "Present a product line like a lookbook.",

    previewAsset: runtimePreviewAsset(

      "product-showcase",

      "product-showcase-hero-v2.png",

      "Unbranded sculptural desk lamps with blank packaging and material samples.",

    ),

    status: "starter-ready",

  }),

  buildEntry({

    slug: "personal-brand",

    archetypeId: "personal-brand",

    name: "Personal brand",

    shortName: "Personal brand",

    summary:

      "Introduce who you are, what you offer, and why people should trust you—without fake credentials.",

    bestFor: [

      "Coaches, creators, freelancers, and independent professionals",

    ],

    goals: ["contact", "learn-signup", "quote"],

    styleTags: ["warm", "credible", "direct", "human"],

    useCaseTags: ["personal", "identity-led", "offers-and-resources"],

    imageMode: "balanced",

    browseFacet: "creative",

    galleryOverlayLine: "Introduce yourself and what you offer.",

    previewAsset: runtimePreviewAsset(

      "personal-brand",

      "personal-brand-portrait-v2.png",

      "Fictional independent professional working with a small model in a material studio.",

    ),

    status: "starter-ready",

  }),

  buildEntry({

    slug: "single-offer",

    archetypeId: "landing-page",

    name: "Single-offer landing page",

    shortName: "Single offer",

    summary:

      "Focus every visitor on one clear action—campaign, waitlist, or launch—without fake urgency.",

    bestFor: ["Campaigns, waitlists, and single-offer pages with one strong CTA"],

    goals: ["learn-signup", "contact", "quote"],

    styleTags: ["focused", "campaign-like", "decisive"],

    useCaseTags: ["single-offer", "one-page", "conversion-led"],

    imageMode: "minimal",

    browseFacet: "products",

    galleryOverlayLine: "Focus the page on one clear offer.",

    previewAsset: runtimePreviewAsset(

      "single-offer",

      "single-offer-hero-v2.png",

      "Blank campaign-kit materials with strong color blocks and ribbon.",

    ),

    status: "starter-ready",

  }),

] as const;



const bySlug = new Map<TemplateSlug, TemplateRegistryEntry>(

  TEMPLATE_REGISTRY.map((entry) => [entry.slug, entry]),

);



const byArchetypeId = new Map<SiteArchetypeId, TemplateRegistryEntry>(

  TEMPLATE_REGISTRY.map((entry) => [entry.archetypeId, entry]),

);



export function isTemplateSlug(value: string): value is TemplateSlug {

  return bySlug.has(value as TemplateSlug);

}



export function getAllTemplates(): readonly TemplateRegistryEntry[] {

  return TEMPLATE_REGISTRY;

}



export function getTemplateBySlug(

  slug: string,

): TemplateRegistryEntry | undefined {

  if (!isTemplateSlug(slug)) {

    return undefined;

  }

  return bySlug.get(slug);

}



export function getTemplateByArchetypeId(

  archetypeId: SiteArchetypeId,

): TemplateRegistryEntry | undefined {

  return byArchetypeId.get(archetypeId);

}



export function getTemplateShowroomPath(slug: TemplateSlug): string {

  return `/templates/${slug}`;

}



export function getUseTemplatePath(entry: TemplateRegistryEntry): string {

  return entry.useTemplatePath;

}



/** Slug ↔ archetype is 1:1 for all six public templates. */

export function assertTemplateRegistryIntegrity(): void {

  const slugs = new Set<TemplateSlug>();

  const archetypes = new Set<SiteArchetypeId>();



  for (const entry of TEMPLATE_REGISTRY) {

    if (slugs.has(entry.slug)) {

      throw new Error(`Duplicate template slug: ${entry.slug}`);

    }

    if (archetypes.has(entry.archetypeId)) {

      throw new Error(`Duplicate template archetypeId: ${entry.archetypeId}`);

    }

    slugs.add(entry.slug);

    archetypes.add(entry.archetypeId);

  }



  if (TEMPLATE_REGISTRY.length !== 6) {

    throw new Error(`Expected 6 templates, found ${TEMPLATE_REGISTRY.length}`);

  }

}



assertTemplateRegistryIntegrity();


