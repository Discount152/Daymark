import type { ProductMarketingNavGroup } from "@atlasfront/core/components/sections/product-marketing/product-marketing.types";
import type { ProductMarketingCta } from "@atlasfront/core/components/sections/product-marketing/product-marketing.types";

/** Center nav mega-menu groups for the product-marketing header. */
export const productMarketingNavGroups: ProductMarketingNavGroup[] = [
  {
    id: "products",
    label: "Products",
    columnHeader: "Build with Daymark",
    layout: "products",
    items: [
      {
        title: "Starting points",
        description: "Six website shapes to begin from—not blank pages.",
        href: "/templates",
      },
      {
        title: "Guided creation",
        description: "Choose a shape, answer plain-language questions, get a draft.",
        href: "/#guided-creation-flow",
      },
      {
        title: "Preview before handoff",
        description: "Review a working preview route before you commit.",
        href: "/#preview-note",
      },
      {
        title: "Export-ready files",
        description: "Prepare a file pack for hosting wherever you choose.",
        href: "/#hosting-handoff",
      },
      {
        title: "Editor",
        description: "Shape copy and sections after setup.",
        comingSoon: true,
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    columnHeader: "Built for",
    layout: "solutions",
    items: [
      {
        title: "Local service",
        description: "Trust, service area, booking path, and proof.",
        href: "/templates",
      },
      {
        title: "Portfolio studio",
        description: "Selected work, services, story, and inquiry.",
        href: "/templates",
      },
      {
        title: "Local storefront",
        description: "Hours, location, highlights, and updates.",
        href: "/templates",
      },
      {
        title: "Simple offer",
        description: "One promise, a short proof path, and a clear action.",
        href: "/templates",
      },
      {
        title: "Personal brand",
        description: "Credibility, links, writing, and contact.",
        href: "/templates",
      },
      {
        title: "Product showcase",
        description: "Product highlights, customer proof, and a clear inquiry path.",
        href: "/templates",
      },
    ],
    footer: {
      label: "View all starting points",
      href: "/templates",
    },
  },
  {
    id: "resources",
    label: "Resources",
    columnHeader: "Learn & trust",
    layout: "resources",
    items: [
      {
        title: "How Daymark works",
        description: "The guided path from starting point to handoff.",
        href: "/#guided-creation-flow",
      },
      {
        title: "Ownership & hosting",
        description:
          "You choose where the site lives; Daymark does not host the final site.",
        href: "/#hosting-handoff",
      },
      {
        title: "Help center",
        description: "Guides and answers as the product grows.",
        comingSoon: true,
      },
      {
        title: "Blog",
        description: "Product updates and website tips.",
        comingSoon: true,
      },
    ],
  },
];

export const productMarketingHeaderCta: ProductMarketingCta = {
  label: "Create your site",
  href: "/create-account",
  icon: "arrow-right",
};
