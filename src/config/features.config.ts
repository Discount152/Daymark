import type { FeatureFlags } from "@/types/global.types";

/**
 * Feature toggles for planned modules. Homepage reads this for the “planned modules” list.
 * Reserved flags (`blog`, `booking`, etc.) are documented for future sprints.
 */
export const featuresConfig: FeatureFlags = {
  services: true,
  gallery: true,
  faq: true,
  testimonials: true,
  team: true,
  contact: true,
  blog: false,
  booking: false,
  commerce: false,
  admin: false,
};
