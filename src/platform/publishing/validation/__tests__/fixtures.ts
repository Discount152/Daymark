import type { PublishValidationInput } from "@/platform/publishing/validation/publish-validation-input";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";

export const PAGE_HOME_ID = "page-home";
export const PAGE_SECOND_ID = "page-second";
export const ORPHAN_PAGE_ID = "orphan-page";

export function createValidHeroSection(id = "hero-main") {
  return {
    id,
    type: "hero",
    props: {
      eyebrow: "Test eyebrow",
      title: "Valid hero title",
      description: "Valid hero description for publish validation tests.",
    },
  };
}

export function createValidPageSchema(
  pageId: string,
  overrides: Partial<PageSchema> = {},
): PageSchema {
  const sections = overrides.sections ?? [createValidHeroSection()];
  return {
    id: pageId,
    title:
      overrides.title ??
      (pageId === PAGE_HOME_ID ? "Home" : `Page ${pageId}`),
    slug: overrides.slug ?? (pageId === PAGE_HOME_ID ? "home" : pageId),
    sections,
    layout: overrides.layout,
  };
}

export function createValidSiteSchema(
  pageStubs: readonly Pick<PageSchema, "id" | "title" | "slug">[],
  overrides: Partial<SiteSchema> = {},
): SiteSchema {
  return {
    id: "site-test",
    name: "Test Site",
    description: "Test site description",
    homePageId: PAGE_HOME_ID,
    pages: pageStubs.map((stub) => ({ ...stub, sections: [] })),
    navigation: overrides.navigation ?? [
      { id: "nav-home", label: "Home", pageId: PAGE_HOME_ID },
    ],
    metadata: overrides.metadata ?? {
      title: "Test Site",
      description: "Test site metadata description",
    },
    ...overrides,
  };
}

export function createPublishInput(
  siteSchema: SiteSchema,
  pages: readonly PageSchema[],
  overrides: Partial<PublishValidationInput> = {},
): PublishValidationInput {
  return {
    siteId: "site-test",
    siteStatus: "DRAFT",
    homePageId: PAGE_HOME_ID,
    siteSchema,
    pageDrafts: pages.map((page) => ({
      pageId: page.id,
      pageSchema: page,
    })),
    ...overrides,
  };
}

/** Two-page site with matching drafts — baseline happy-path fixture. */
export function createHappyPathInput(): PublishValidationInput {
  const homePage = createValidPageSchema(PAGE_HOME_ID);
  const secondPage = createValidPageSchema(PAGE_SECOND_ID, {
    title: "Second",
    slug: "second",
  });
  const siteSchema = createValidSiteSchema([
    { id: homePage.id, title: homePage.title, slug: homePage.slug },
    { id: secondPage.id, title: secondPage.title, slug: secondPage.slug },
  ]);
  return createPublishInput(siteSchema, [homePage, secondPage]);
}
