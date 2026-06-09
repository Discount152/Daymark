import {
  GLOBAL_RECIPE_VARIATION_REQUIREMENTS,
  NO_CLONE_RULE,
  homepageRecipeVariationProfiles,
} from "@atlasfront/core/components/recipes/homepage/recipe-variation";

export type RecipeIndexEntry = {
  id: string;
  label: string;
  description: string;
  bestFor: string;
  homepageEmphasis: string;
  previewHref: string;
  adoptionNote: string;
  rhythmSummary: string;
  sectionOrderSummary: string;
  differentiationNote: string;
  noCloneWarning: string;
};

export const recipesIndexContent = {
  eyebrow: "Framework reference",
  title: "Homepage Recipe Previews",
  intro:
    "Compare six manual homepage rhythms for client forks. Each preview uses generic starter copy — a starting point only, not a finished client site.",
  manualNote:
    "Recipes are manual today. Client forks import one recipe component and content file into src/app/page.tsx. There is no config-selected switching, runtime registry, or visual builder.",
  configNote:
    "Config-selected recipe switching is not implemented. This index is for discovery and comparison only.",
  frameworkNote:
    "The upstream / homepage remains the AtlasFront framework/reference homepage (module roadmap). Recipe previews do not replace it.",
  noCloneRule: NO_CLONE_RULE,
  noCloneTitle: "No-clone rule",
  noCloneBody:
    "A recipe plus default starter copy and tokens is not a client site. Combine recipe rhythm with visual preset, rewritten copy, section omission, real assets, and distinct supporting pages.",
  variationTitle: "Minimum variation before launch",
  variationRequirements: GLOBAL_RECIPE_VARIATION_REQUIREMENTS,
  comparisonTitle: "How recipes differ",
  comparisonSummary:
    "Recipes change section order and emphasis — not just hero text. serviceBusiness leads with services/process; studioPortfolio leads with featured work; localBusiness leads with visit info; productBrand leads with products/categories; landingPage leads with one offer path; personalBrand leads with credibility and the individual (no PrinciplesSection trust grid).",
  differentiationTitle: "Differentiation levers (all recipes)",
  differentiationSummary:
    "Shared Core building blocks (HeroSection, sometimes PrinciplesSection or MarketingCtaSection) are intentional. Client identity comes from preset + copy + which optional slots you keep + asset choices + CTA wording — see each recipe card below.",
  guidanceTitle: "Adoption and validation docs",
  guidanceDocs: [
    {
      path: "docs/homepage-recipe-adoption-guide.md",
      label: "Homepage recipe adoption guide — choose, vary, and adopt manually",
    },
    {
      path: "docs/recipe-content-contract-audit.md",
      label: "Recipe content contract audit — required keys and optional slots",
    },
    {
      path: "docs/recipe-validation-strategy.md",
      label: "Recipe validation strategy — manual TypeScript, preview, and local QA",
    },
    {
      path: "docs/client-homepage-recipes.md",
      label: "Client homepage recipes — per-recipe detail and limitations",
    },
  ],
  recipes: homepageRecipeVariationProfiles.map((profile) => ({
    id: profile.id,
    label: profile.label,
    description: profile.rhythmSummary,
    bestFor: profile.bestFor,
    homepageEmphasis: profile.homepageEmphasis,
    previewHref: profile.previewHref,
    adoptionNote: profile.adoptionNote,
    rhythmSummary: profile.rhythmSummary,
    sectionOrderSummary: profile.sectionOrder.join(" → "),
    differentiationNote: profile.differentiationLevers.join(" "),
    noCloneWarning: profile.noCloneAntiPatterns[0] ?? "",
  })) satisfies RecipeIndexEntry[],
} as const;
