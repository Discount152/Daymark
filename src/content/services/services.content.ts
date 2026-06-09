import type { Service } from "@atlasfront/core/features/services/types/service.types";

const defaultDetailBody =
  "Starter detail copy for this service line. Replace with client-approved scope and deliverables in a fork—no CMS adapter in Core yet.";

/** Authoritative service line items for `/services` and `/services/[slug]`. */
export const services: Service[] = [
  {
    slug: "brand-positioning",
    title: "Brand positioning",
    description:
      "Example service line for story, voice, and visual cues—replace per client.",
    detailBody: defaultDetailBody,
  },
  {
    slug: "custom-web-design",
    title: "Custom web design",
    description:
      "Example service line for layout and structure work—replace per client.",
    detailBody: defaultDetailBody,
  },
  {
    slug: "conversion-focused-copy",
    title: "Conversion-focused copy",
    description:
      "Example service line for messaging and CTAs—replace per client.",
    detailBody: defaultDetailBody,
  },
  {
    slug: "ongoing-care",
    title: "Ongoing care",
    description:
      "Example service line for retainers and updates—replace per client.",
    detailBody: defaultDetailBody,
  },
];
