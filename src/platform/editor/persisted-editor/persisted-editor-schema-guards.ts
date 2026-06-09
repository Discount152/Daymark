import type { PageSchema, PageSectionSchema } from "@/platform/schema/page-schema";
import type { SiteNavigationItem, SiteSchema } from "@/platform/schema/site-schema";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePageSection(value: unknown): PageSectionSchema | null {
  if (!isRecord(value)) {
    return null;
  }
  if (typeof value.id !== "string" || typeof value.type !== "string") {
    return null;
  }
  if (!isRecord(value.props)) {
    return null;
  }
  return {
    id: value.id,
    type: value.type,
    variant: typeof value.variant === "string" ? value.variant : undefined,
    presentation:
      value.presentation !== undefined && isRecord(value.presentation)
        ? (value.presentation as PageSectionSchema["presentation"])
        : undefined,
    props: value.props,
  };
}

function parsePageStub(value: unknown): PageSchema | null {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.id !== "string" ||
    typeof value.title !== "string" ||
    typeof value.slug !== "string"
  ) {
    return null;
  }
  const sections: PageSectionSchema[] = [];
  if (Array.isArray(value.sections)) {
    for (const section of value.sections) {
      const parsed = parsePageSection(section);
      if (!parsed) {
        return null;
      }
      sections.push(parsed);
    }
  }
  return {
    id: value.id,
    title: value.title,
    slug: value.slug,
    sections,
    layout:
      value.layout !== undefined && isRecord(value.layout)
        ? (value.layout as PageSchema["layout"])
        : undefined,
  };
}

function parseNavigationItem(value: unknown): SiteNavigationItem | null {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.id !== "string" ||
    typeof value.label !== "string" ||
    typeof value.pageId !== "string"
  ) {
    return null;
  }
  return {
    id: value.id,
    label: value.label,
    pageId: value.pageId,
    href: typeof value.href === "string" ? value.href : undefined,
  };
}

/** Minimal guard for persisted `Site.siteSchema` JSON. */
export function parseSiteSchemaJson(json: unknown): SiteSchema | null {
  if (!isRecord(json)) {
    return null;
  }
  if (
    typeof json.id !== "string" ||
    typeof json.name !== "string" ||
    typeof json.homePageId !== "string"
  ) {
    return null;
  }
  if (!Array.isArray(json.pages)) {
    return null;
  }

  const pages: PageSchema[] = [];
  for (const page of json.pages) {
    const parsed = parsePageStub(page);
    if (!parsed) {
      return null;
    }
    pages.push(parsed);
  }

  const navigation: SiteNavigationItem[] = [];
  if (json.navigation !== undefined) {
    if (!Array.isArray(json.navigation)) {
      return null;
    }
    for (const item of json.navigation) {
      const parsed = parseNavigationItem(item);
      if (!parsed) {
        return null;
      }
      navigation.push(parsed);
    }
  }

  return {
    id: json.id,
    name: json.name,
    description: typeof json.description === "string" ? json.description : undefined,
    homePageId: json.homePageId,
    pages,
    navigation: navigation.length > 0 ? navigation : undefined,
    metadata:
      json.metadata !== undefined && isRecord(json.metadata)
        ? {
            title:
              typeof json.metadata.title === "string"
                ? json.metadata.title
                : json.name,
            description:
              typeof json.metadata.description === "string"
                ? json.metadata.description
                : undefined,
          }
        : undefined,
  };
}

/** Minimal guard for persisted `PageDraft.pageSchema` JSON — requires full sections. */
export function parsePageSchemaJson(json: unknown): PageSchema | null {
  if (!isRecord(json)) {
    return null;
  }
  if (
    typeof json.id !== "string" ||
    typeof json.title !== "string" ||
    typeof json.slug !== "string"
  ) {
    return null;
  }
  if (!Array.isArray(json.sections)) {
    return null;
  }

  const sections: PageSectionSchema[] = [];
  for (const section of json.sections) {
    const parsed = parsePageSection(section);
    if (!parsed) {
      return null;
    }
    sections.push(parsed);
  }

  return {
    id: json.id,
    title: json.title,
    slug: json.slug,
    sections,
    layout:
      json.layout !== undefined && isRecord(json.layout)
        ? (json.layout as PageSchema["layout"])
        : undefined,
  };
}
