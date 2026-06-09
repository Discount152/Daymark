import { ServiceBusinessHomepage } from "@atlasfront/core/components/recipes/homepage/service-business-homepage";
import { serviceBusinessHomeContent } from "@/content/pages/service-business-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Service Business Homepage Recipe",
  description:
    "Preview the serviceBusiness homepage recipe for AtlasFront client forks.",
  pathname: "/recipes/service-business",
});

/** Framework/reference preview — not a client site or production homepage. */
export default function ServiceBusinessRecipePage() {
  return <ServiceBusinessHomepage content={serviceBusinessHomeContent} />;
}
