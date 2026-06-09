import { StudioPortfolioHomepage } from "@atlasfront/core/components/recipes/homepage/studio-portfolio-homepage";
import { studioPortfolioHomeContent } from "@/content/pages/studio-portfolio-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Studio Portfolio Homepage Recipe",
  description:
    "Preview the studioPortfolio homepage recipe for AtlasFront client forks.",
  pathname: "/recipes/studio-portfolio",
});

/** Framework/reference preview — not a client site or production homepage. */
export default function StudioPortfolioRecipePage() {
  return <StudioPortfolioHomepage content={studioPortfolioHomeContent} />;
}
