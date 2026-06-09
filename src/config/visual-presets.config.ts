/** Visual preset names and metadata — concept registry only; no runtime styling. */

export const visualPresetNames = [
  "cleanProfessional",
  "boldDark",
  "warmLocal",
  "editorialPremium",
  "minimalLuxury",
  "studioCreative",
] as const;

export type VisualPresetName = (typeof visualPresetNames)[number];

export type VisualPresetStatus = "concept";

export type VisualPresetMetadata = {
  name: VisualPresetName;
  label: string;
  description: string;
  status: VisualPresetStatus;
};

export const visualPresetMetadata: VisualPresetMetadata[] = [
  {
    name: "cleanProfessional",
    label: "Clean Professional",
    description:
      "A clear, polished direction for professional service businesses.",
    status: "concept",
  },
  {
    name: "boldDark",
    label: "Bold Dark",
    description:
      "Strong contrast and confident tone for premium or creative brands.",
    status: "concept",
  },
  {
    name: "warmLocal",
    label: "Warm Local",
    description:
      "Approachable, community-oriented feel for local service businesses.",
    status: "concept",
  },
  {
    name: "editorialPremium",
    label: "Editorial Premium",
    description:
      "Typographic, restrained luxury for portfolio and design-forward brands.",
    status: "concept",
  },
  {
    name: "minimalLuxury",
    label: "Minimal Luxury",
    description: "Sparse, muted palette for premium service sites.",
    status: "concept",
  },
  {
    name: "studioCreative",
    label: "Studio Creative",
    description:
      "Expressive accents for artists, salons, studios, and makers.",
    status: "concept",
  },
];
