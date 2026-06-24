import type { TemplateImageMode } from "@/platform/templates/template-registry.types";

export function formatTemplateTag(tag: string): string {
  const words = tag.split("-").filter(Boolean);
  if (words.length === 0) {
    return "";
  }

  return words
    .map((part, index) =>
      index === 0
        ? part.charAt(0).toUpperCase() + part.slice(1)
        : part,
    )
    .join(" ");
}

/** @deprecated Wireframe-era helper — retained type only for any external imports */
export type TemplatePreviewSource = {
  sectionNeeds: readonly string[];
  imageMode: TemplateImageMode;
};
