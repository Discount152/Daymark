import type { PageSchema } from "@/platform/schema/page-schema";

export type MarketingCtaPropPath =
  | "props.title"
  | "props.body"
  | "props.ctaLabel"
  | "props.ctaHref"
  | "props.secondaryCtaLabel"
  | "props.secondaryCtaHref";

export type MarketingCtaLayout = "row" | "stack";

const propKeyByPath: Record<MarketingCtaPropPath, string> = {
  "props.title": "title",
  "props.body": "body",
  "props.ctaLabel": "ctaLabel",
  "props.ctaHref": "ctaHref",
  "props.secondaryCtaLabel": "secondaryCtaLabel",
  "props.secondaryCtaHref": "secondaryCtaHref",
};

/** Relative internal paths or absolute http(s) URLs. */
export function isValidMarketingCtaHref(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return false;
  }
  if (trimmed.startsWith("/")) {
    return trimmed.length > 1;
  }
  try {
    const url = new URL(trimmed);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function secondaryCtaPairingIssue(
  label: string,
  href: string,
): string | null {
  const hasLabel = label.trim().length > 0;
  const hasHref = href.trim().length > 0;
  if (hasLabel && !hasHref) {
    return "Add a link for the secondary button, or clear the label.";
  }
  if (hasHref && !hasLabel) {
    return "Add a label for the secondary button, or clear the link.";
  }
  if (hasHref && !isValidMarketingCtaHref(href)) {
    return "Use a path like /contact or a full https:// link.";
  }
  return null;
}

export function updateMarketingCtaSectionProp(
  page: PageSchema,
  sectionId: string,
  propPath: MarketingCtaPropPath,
  value: string,
): PageSchema {
  const propKey = propKeyByPath[propPath];

  return {
    ...page,
    sections: page.sections.map((section) => {
      if (section.id !== sectionId || section.type !== "marketing-cta") {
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

export function updateMarketingCtaSectionLayout(
  page: PageSchema,
  sectionId: string,
  layout: MarketingCtaLayout,
): PageSchema {
  return {
    ...page,
    sections: page.sections.map((section) => {
      if (section.id !== sectionId || section.type !== "marketing-cta") {
        return section;
      }
      return {
        ...section,
        variant: layout,
        props: {
          ...section.props,
          layout,
        },
      };
    }),
  };
}

export function readMarketingCtaLayout(
  section: PageSchema["sections"][number],
): MarketingCtaLayout {
  if (section.variant === "stack" || section.props.layout === "stack") {
    return "stack";
  }
  return "row";
}
