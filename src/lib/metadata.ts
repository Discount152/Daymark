import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { defaultSeoConfig } from "@/config/seo.config";
import type { SeoMetadata } from "@/types/global.types";

/** Canonical + Open Graph URLs use the same public origin as `src/app/sitemap.ts` and `src/app/robots.ts`. */
function getMetadataBase(): URL {
  try {
    return new URL(siteConfig.url);
  } catch {
    return new URL("http://localhost:3000");
  }
}

/** Absolute public URL for a path (e.g. `/about`). */
export function getCanonicalUrl(pathname: string): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${path}`;
}

export type BuildPageMetadataInput = SeoMetadata & {
  /** Route path starting with `/` for canonical + Open Graph page URL. */
  pathname?: string;
};

/**
 * Composes Next.js metadata with a stable `metadataBase` for canonical and Open Graph URLs.
 */
export function buildPageMetadata(
  overrides: BuildPageMetadataInput = {},
): Metadata {
  const { pathname, ...seo } = overrides;
  const metadataBase = getMetadataBase();
  const title = seo.title ?? defaultSeoConfig.defaultTitle;
  const description = seo.description ?? defaultSeoConfig.defaultDescription;

  const resolvedTitle =
    typeof title === "string" ? title : defaultSeoConfig.defaultTitle;
  const resolvedDescription =
    typeof description === "string"
      ? description
      : defaultSeoConfig.defaultDescription;

  const pageUrl = pathname ? getCanonicalUrl(pathname) : siteConfig.url;

  return {
    metadataBase,
    title: {
      default: resolvedTitle,
      template: defaultSeoConfig.titleTemplate,
    },
    description: resolvedDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: defaultSeoConfig.locale,
      type: "website",
      ...seo.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}

/** Default metadata for the root layout. */
export function buildRootMetadata(): Metadata {
  return buildPageMetadata({
    title: defaultSeoConfig.defaultTitle,
    description: defaultSeoConfig.defaultDescription,
    pathname: "/",
  });
}
