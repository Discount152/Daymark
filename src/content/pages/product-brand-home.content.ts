import type { ProductBrandHomeContent } from "@atlasfront/core/components/recipes/homepage/product-brand-homepage.types";

/** Recipe: productBrand — rhythm: products → categories → brand story (recipe-variation.ts).
 *  Not ecommerce — no cart/checkout. Generic starter only. Omit optional keys to hide sections. */
export const productBrandHomeContent = {
  hero: {
    eyebrow: "Product brand homepage",
    title: "Introduce what you make and why it matters.",
    subtitle:
      "A product-forward homepage rhythm for makers, catalog brands, and specialty goods businesses — without cart or checkout in Core.",
    primaryCta: { label: "Ask about availability", href: "/contact" },
    secondaryCta: { label: "Explore product line", href: "/services" },
  },
  featuredProducts: {
    title: "Featured products",
    description:
      "Product slots are placeholders until real product photography and copy are added in the client fork. This site does not process purchases.",
    viewAllHref: "/gallery",
    viewAllLabel: "View product gallery",
    items: [
      {
        title: "Featured product slot",
        label: "Featured product slot",
        description:
          "Highlight a signature product or collection — replace with real product details during customization.",
      },
      {
        title: "Product line highlight",
        label: "Featured product slot",
        description:
          "Showcase a category or hero SKU without implying online checkout.",
      },
      {
        title: "Seasonal or specialty item",
        label: "Featured product slot",
        description:
          "Optional slot for limited runs, bundles, or specialty goods.",
      },
    ],
  },
  categories: {
    title: "Product categories",
    description:
      "Replace these generic category slots with the brand's real product groupings.",
    viewAllHref: "/services",
    viewAllLabel: "View product categories",
    items: [
      {
        title: "Product category slot",
        description:
          "Describe a primary product family or collection.",
        href: "/services",
      },
      {
        title: "Specialty line",
        description:
          "Highlight a secondary category or limited offering.",
        href: "/services",
      },
      {
        title: "Everyday essentials",
        description:
          "Optional slot for core products customers expect first.",
        href: "/services",
      },
    ],
  },
  brandStory: {
    title: "Brand story",
    body: "A product-forward homepage recipe for brands that need to introduce what they make, why it matters, and how customers can learn more. Replace this copy with the real brand story, craft, or sourcing narrative during fork customization.",
    ctaHref: "/about",
    ctaLabel: "About the brand",
  },
  benefits: {
    title: "Why customers choose product brands like this",
    items: [
      {
        title: "Built for everyday use",
        body: "Explain durability, quality, or design intent without industry-specific claims.",
      },
      {
        title: "Designed around customer needs",
        body: "Connect product benefits to real use cases in client-approved copy.",
      },
      {
        title: "Easy inquiry path",
        body: "Make it clear how visitors ask about availability, wholesale, or retail partners — not online checkout.",
      },
    ],
  },
  proofPreview: {
    title: "Social proof",
    description:
      "Proof slots are placeholders until real reviews or partner quotes are added in the client fork.",
    items: [
      {
        quote:
          "Proof slot — replace with an approved customer review during customization.",
        attribution: "Customer review — pending",
      },
      {
        quote:
          "Another proof slot for retail partners or customer feedback. Use real quotes only after approval.",
        attribution: "Retail partner quote — pending",
      },
    ],
  },
  buyingCta: {
    title: "How to learn more or inquire",
    body: "Use this section to guide visitors toward product inquiries, stockist questions, wholesale interest, or a future shop link. Contact form delivery must be configured before public launch. This site does not include cart or checkout.",
    ctaHref: "/contact",
    ctaLabel: "Contact for details",
    secondaryCtaHref: "/services",
    secondaryCtaLabel: "View product categories",
  },
} satisfies ProductBrandHomeContent;
