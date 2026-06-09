import { LandingPageHomepage } from "@atlasfront/core/components/recipes/homepage/landing-page-homepage";
import { landingPageHomeContent } from "@/content/pages/landing-page-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Landing Page Homepage Recipe",
  description:
    "Preview the landingPage homepage recipe for AtlasFront client forks.",
  pathname: "/recipes/landing-page",
});

/** Framework/reference preview — not a client site or production homepage. */
export default function LandingPageRecipePage() {
  return <LandingPageHomepage content={landingPageHomeContent} />;
}
