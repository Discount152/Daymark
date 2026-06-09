import { clonePageSchema } from "@/platform/schema/defaults/clone-page-schema";
import { PAGE_SCHEMA_DEFAULTS } from "@/platform/schema/defaults/page-schema-defaults";
import type { SiteSchemaDefault } from "@/platform/schema/defaults/site-schema-default";

const homePageDefault = PAGE_SCHEMA_DEFAULTS.find(
  (entry) => entry.id === "basic-business-home",
);
const landingPageDefault = PAGE_SCHEMA_DEFAULTS.find(
  (entry) => entry.id === "lead-generation-home",
);

if (!homePageDefault || !landingPageDefault) {
  throw new Error(
    "Site schema defaults require page defaults: basic-business-home and lead-generation-home",
  );
}

const homePage = clonePageSchema(homePageDefault.page);
const landingPage = clonePageSchema(landingPageDefault.page);

const basicBusinessSite: SiteSchemaDefault = {
  id: "basic-business-site",
  label: "Basic business site",
  description:
    "Two-page seed site: business homepage plus a focused landing page. Navigation hrefs are demo hints only.",
  category: "Starter site",
  site: {
    id: "site-basic-business",
    name: "Your business site",
    description:
      "Generic starter site grouping a homepage and a landing page. Replace copy before launch.",
    homePageId: homePage.id,
    metadata: {
      title: "Your business site",
      description:
        "Starter site metadata for future onboarding. Not connected to live SEO or publishing.",
    },
    pages: [homePage, landingPage],
    navigation: [
      {
        id: "nav-home",
        label: "Home",
        pageId: homePage.id,
        href: "#seed-page-home",
      },
      {
        id: "nav-landing",
        label: "Landing offer",
        pageId: landingPage.id,
        href: "#seed-page-landing",
      },
    ],
  },
};

export const SITE_SCHEMA_DEFAULTS: readonly SiteSchemaDefault[] = [
  basicBusinessSite,
];
