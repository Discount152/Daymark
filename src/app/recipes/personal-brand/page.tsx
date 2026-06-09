import { PersonalBrandHomepage } from "@atlasfront/core/components/recipes/homepage/personal-brand-homepage";
import { personalBrandHomeContent } from "@/content/pages/personal-brand-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Personal Brand Homepage Recipe",
  description:
    "Preview the personalBrand homepage recipe for AtlasFront client forks.",
  pathname: "/recipes/personal-brand",
});

/** Framework/reference preview — not a client site or production homepage. */
export default function PersonalBrandRecipePage() {
  return <PersonalBrandHomepage content={personalBrandHomeContent} />;
}
