import { LocalBusinessHomepage } from "@atlasfront/core/components/recipes/homepage/local-business-homepage";
import { localBusinessHomeContent } from "@/content/pages/local-business-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Local Business Homepage Recipe",
  description:
    "Preview the localBusiness homepage recipe for AtlasFront client forks.",
  pathname: "/recipes/local-business",
});

/** Framework/reference preview — not a client site or production homepage. */
export default function LocalBusinessRecipePage() {
  return <LocalBusinessHomepage content={localBusinessHomeContent} />;
}
