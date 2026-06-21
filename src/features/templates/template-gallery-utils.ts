import type {
  TemplateImageMode,
  TemplateRegistryEntry,
} from "@/platform/templates/template-registry.types";
import { formatTemplateTag } from "./template-showroom-utils";

export type TemplateGalleryItem = {
  slug: TemplateRegistryEntry["slug"];
  name: string;
  shortName: string;
  summary: string;
  showroomPath: TemplateRegistryEntry["showroomPath"];
  bestFor: readonly string[];
  goals: readonly string[];
  styleTags: readonly string[];
  useCaseTags: readonly string[];
  sectionNeeds: readonly string[];
  imageMode: TemplateImageMode;
};

export type TemplateFilterGroupId =
  | "use-case"
  | "goal"
  | "style"
  | "site-structure"
  | "image-needs";

export type TemplateFilterGroup = {
  id: TemplateFilterGroupId;
  label: string;
  options: readonly { value: string; label: string }[];
};

export function toTemplateGalleryItem(
  entry: TemplateRegistryEntry,
): TemplateGalleryItem {
  return {
    slug: entry.slug,
    name: entry.name,
    shortName: entry.shortName,
    summary: entry.summary,
    showroomPath: entry.showroomPath,
    bestFor: entry.bestFor,
    goals: entry.goals,
    styleTags: entry.styleTags,
    useCaseTags: entry.useCaseTags,
    sectionNeeds: entry.sectionNeeds,
    imageMode: entry.imageMode,
  };
}

function uniqueSortedOptions(
  values: readonly string[],
): readonly { value: string; label: string }[] {
  return [...new Set(values)]
    .sort((a, b) => a.localeCompare(b))
    .map((value) => ({ value, label: formatTemplateTag(value) }));
}

const IMAGE_MODE_LABELS: Record<TemplateImageMode, string> = {
  "image-led": "Image-led",
  balanced: "Balanced visuals",
  practical: "Practical / info-heavy",
  minimal: "Minimal layout",
};

const SITE_STRUCTURE_TAGS = [
  "one-page",
  "portfolio",
  "services",
  "catalog",
  "local-place",
  "personal",
  "single-offer",
  "conversion-led",
] as const;

export function getTemplateFilterTags(
  item: TemplateGalleryItem,
  groupId: TemplateFilterGroupId,
): readonly string[] {
  switch (groupId) {
    case "use-case":
      return item.useCaseTags;
    case "goal":
      return item.goals;
    case "style":
      return item.styleTags;
    case "site-structure":
      return item.useCaseTags.filter((tag) =>
        SITE_STRUCTURE_TAGS.includes(
          tag as (typeof SITE_STRUCTURE_TAGS)[number],
        ),
      );
    case "image-needs":
      return [item.imageMode];
    default:
      return [];
  }
}

export function buildTemplateFilterGroups(
  items: readonly TemplateGalleryItem[],
): TemplateFilterGroup[] {
  const useCaseTags = items.flatMap((item) => item.useCaseTags);
  const goals = items.flatMap((item) => item.goals);
  const styleTags = items.flatMap((item) => item.styleTags);
  const structureTags = items.flatMap((item) =>
    getTemplateFilterTags(item, "site-structure"),
  );
  const imageModes = items.map((item) => item.imageMode);

  return [
    {
      id: "use-case",
      label: "Use case",
      options: uniqueSortedOptions(useCaseTags),
    },
    {
      id: "goal",
      label: "Goal",
      options: uniqueSortedOptions(goals),
    },
    {
      id: "style",
      label: "Style",
      options: uniqueSortedOptions(styleTags),
    },
    {
      id: "site-structure",
      label: "Site structure",
      options: uniqueSortedOptions(structureTags),
    },
    {
      id: "image-needs",
      label: "Image needs",
      options: uniqueSortedOptions(imageModes).map((option) => ({
        value: option.value,
        label:
          IMAGE_MODE_LABELS[option.value as TemplateImageMode] ?? option.label,
      })),
    },
  ];
}

export function matchesTemplateGalleryFilters(
  item: TemplateGalleryItem,
  activeFilters: Readonly<Record<TemplateFilterGroupId, string | null>>,
): boolean {
  for (const group of buildTemplateFilterGroups([item])) {
    const selected = activeFilters[group.id];
    if (!selected) {
      continue;
    }

    const tags = getTemplateFilterTags(item, group.id);
    if (!tags.includes(selected)) {
      return false;
    }
  }

  return true;
}

export function filterTemplateGalleryItems(
  items: readonly TemplateGalleryItem[],
  activeFilters: Readonly<Record<TemplateFilterGroupId, string | null>>,
): TemplateGalleryItem[] {
  return items.filter((item) =>
    matchesTemplateGalleryFilters(item, activeFilters),
  );
}

export function buildTemplateGalleryItems(
  entries: readonly TemplateRegistryEntry[],
): TemplateGalleryItem[] {
  return entries.map(toTemplateGalleryItem);
}
