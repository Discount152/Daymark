import type { TemplateImageMode } from "@/platform/templates/template-registry.types";

export type TemplatePreviewSource = {
  sectionNeeds: readonly string[];
  imageMode: TemplateImageMode;
};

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

export function getShowroomPreviewPanels(
  entry: TemplatePreviewSource,
): readonly string[] {
  const limit =
    entry.imageMode === "minimal"
      ? 3
      : entry.imageMode === "practical"
        ? 4
        : 5;

  return entry.sectionNeeds.slice(0, limit);
}

export function getShowroomPreviewLayout(
  entry: TemplatePreviewSource,
): "minimal" | "practical" | "balanced" | "image-led" {
  return entry.imageMode;
}
