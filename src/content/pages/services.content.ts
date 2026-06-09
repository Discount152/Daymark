/**
 * Page-level copy for `/services` only. Service line items live in
 * `src/content/services/services.content.ts`—do not duplicate records here.
 */
export const servicesPageContent = {
  eyebrow: "Modules",
  title: "Services",
  intro:
    "Framework starter service lines — replace titles, descriptions, and detail bodies per client.",
  listIntro:
    "List cards use the services module component. Detail pages use each service slug—no CMS or cart in Core.",
  listDetailLabel: "View details",
  ctaTitle: "Not sure where to start?",
  ctaBody:
    "Tell us what success looks like in the first 90 days—we will recommend the smallest viable slice.",
  detailSectionTitle: "What you get",
  detailPrimaryCtaLabel: "Book this engagement",
  detailSecondaryCtaLabel: "Back to services",
} as const;
