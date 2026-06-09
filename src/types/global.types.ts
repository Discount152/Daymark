import type { Metadata } from "next";

/** Navigation entry used by header and config. */
export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

/** Shape of feature toggles in `features.config.ts` (reserved + visible flags). */
export type FeatureFlags = {
  services: boolean;
  gallery: boolean;
  faq: boolean;
  testimonials: boolean;
  team: boolean;
  contact: boolean;
  blog: boolean;
  booking: boolean;
  commerce: boolean;
  admin: boolean;
};

/** Partial overrides passed into `buildPageMetadata`. */
export type SeoMetadata = Pick<Metadata, "title" | "description" | "openGraph">;
