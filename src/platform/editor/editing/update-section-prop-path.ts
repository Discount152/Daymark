import type { PageSchema } from "@/platform/schema/page-schema";

/** Text prop paths for hero and page-hero editable scaffolds — not a generic form engine. */
export type EditableTextPropPath =
  | "props.eyebrow"
  | "props.title"
  | "props.description";

const textPropKeyByPath: Record<EditableTextPropPath, string> = {
  "props.eyebrow": "eyebrow",
  "props.title": "title",
  "props.description": "description",
};

/**
 * Immutable update for a single text prop on one section (hero or page-hero).
 * Does not mutate the input page or seed defaults.
 */
export function updateSectionPropPath(
  page: PageSchema,
  sectionId: string,
  propPath: EditableTextPropPath,
  value: string,
): PageSchema {
  const propKey = textPropKeyByPath[propPath];

  return {
    ...page,
    sections: page.sections.map((section) => {
      if (section.id !== sectionId) {
        return section;
      }
      return {
        ...section,
        props: {
          ...section.props,
          [propKey]: value,
        },
      };
    }),
  };
}
