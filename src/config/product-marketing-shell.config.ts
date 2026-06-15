import type { NavItem } from "@/types/global.types";
import type { ProductMarketingCta } from "@atlasfront/core/components/sections/product-marketing/product-marketing.types";

/** Center nav links for the product-marketing header (homepage anchors). */
export const productMarketingNavigationItems: NavItem[] = [
  { label: "Templates", href: "/#template-showcase" },
  { label: "How it works", href: "/#guided-creation-flow" },
  { label: "Handoff", href: "/#hosting-handoff" },
];

export const productMarketingHeaderCta: ProductMarketingCta = {
  label: "Create your site",
  href: "/sign-in",
  icon: "arrow-right",
};
