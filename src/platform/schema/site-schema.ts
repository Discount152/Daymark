import type { PageSchema } from "@/platform/schema/page-schema";

/**
 * Seed/demo navigation entry — `href` is illustrative only, not generated app routing.
 */
export type SiteNavigationItem = {
  id: string;
  label: string;
  pageId: string;
  /** Optional seed path hint for future routing — not a live Next.js route. */
  href?: string;
};

export type SiteMetadata = {
  title: string;
  description?: string;
};

/**
 * Minimal multi-page site collection (Sprint 116).
 * Not persistence, tenants, or publish/deploy.
 */
export type SiteSchema = {
  id: string;
  name: string;
  description?: string;
  /** `PageSchema.id` for the site entry/home page. */
  homePageId: string;
  pages: readonly PageSchema[];
  navigation?: readonly SiteNavigationItem[];
  metadata?: SiteMetadata;
};
