import { ProductBrandHomepage } from "@atlasfront/core/components/recipes/homepage/product-brand-homepage";
import { productBrandHomeContent } from "@/content/pages/product-brand-home.content";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Product Brand Homepage Recipe",
  description:
    "Preview the productBrand homepage recipe for AtlasFront client forks.",
  pathname: "/recipes/product-brand",
});

/** Framework/reference preview — not a client site or production homepage. */
export default function ProductBrandRecipePage() {
  return <ProductBrandHomepage content={productBrandHomeContent} />;
}
