import { describe, expect, it } from "vitest";

import { validatePublishReadiness } from "@/platform/publishing/validation/validate-publish-readiness";
import type { PublishValidationResult } from "@/platform/publishing/validation/publish-validation-types";

import {
  ORPHAN_PAGE_ID,
  PAGE_HOME_ID,
  PAGE_SECOND_ID,
  createHappyPathInput,
  createPublishInput,
  createValidHeroSection,
  createValidPageSchema,
  createValidSiteSchema,
} from "@/platform/publishing/validation/__tests__/fixtures";

function hasBlocker(result: PublishValidationResult, code: string): boolean {
  return result.issues.some(
    (issue) => issue.severity === "blocker" && issue.code === code,
  );
}

function hasWarning(result: PublishValidationResult, code: string): boolean {
  return result.issues.some(
    (issue) => issue.severity === "warning" && issue.code === code,
  );
}

describe("validatePublishReadiness", () => {
  it("5.1 happy path — canPublish with payload and home page in pageSchemas", () => {
    const result = validatePublishReadiness(createHappyPathInput());

    expect(result.canPublish).toBe(true);
    expect(result.payload).toBeDefined();
    expect(result.issues.every((issue) => issue.severity === "warning")).toBe(
      true,
    );
    expect(Object.keys(result.payload!.pageSchemas).sort()).toEqual(
      [PAGE_HOME_ID, PAGE_SECOND_ID].sort(),
    );
    expect(result.payload!.pageSchemas[PAGE_HOME_ID]?.id).toBe(PAGE_HOME_ID);
    expect(result.payload!.siteSchema.homePageId).toBe(PAGE_HOME_ID);
  });

  it("5.2 missing page draft — blockers and no payload", () => {
    const homePage = createValidPageSchema(PAGE_HOME_ID);
    const siteSchema = createValidSiteSchema([
      { id: homePage.id, title: homePage.title, slug: homePage.slug },
      { id: PAGE_SECOND_ID, title: "Second", slug: "second" },
    ]);

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage]),
    );

    expect(result.canPublish).toBe(false);
    expect(result.payload).toBeUndefined();
    expect(hasBlocker(result, "missing_page_draft")).toBe(true);
    expect(hasBlocker(result, "snapshot_page_missing")).toBe(true);
  });

  it("5.3 empty hero title — empty_hero_title blocker", () => {
    const homePage = createValidPageSchema(PAGE_HOME_ID, {
      sections: [
        {
          ...createValidHeroSection(),
          props: {
            eyebrow: "Test",
            title: "",
            description: "Valid hero description for publish validation tests.",
          },
        },
      ],
    });
    const siteSchema = createValidSiteSchema([
      { id: homePage.id, title: homePage.title, slug: homePage.slug },
    ]);

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage]),
    );

    expect(result.canPublish).toBe(false);
    expect(result.payload).toBeUndefined();
    expect(hasBlocker(result, "empty_hero_title")).toBe(true);
  });

  it("5.3 empty page-hero description — empty_page_hero_description blocker", () => {
    const homePage = createValidPageSchema(PAGE_HOME_ID, {
      sections: [
        {
          id: "page-hero-main",
          type: "page-hero",
          props: {
            eyebrow: "Offer",
            title: "Valid page hero title",
            description: "",
          },
        },
      ],
    });
    const siteSchema = createValidSiteSchema([
      { id: homePage.id, title: homePage.title, slug: homePage.slug },
    ]);

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage]),
    );

    expect(result.canPublish).toBe(false);
    expect(hasBlocker(result, "empty_page_hero_description")).toBe(true);
  });

  it("5.4 unknown section type — unknown_section_type blocker", () => {
    const homePage = createValidPageSchema(PAGE_HOME_ID, {
      sections: [
        {
          id: "unknown-section",
          type: "totally-unknown-section-type",
          props: { title: "Ghost" },
        },
      ],
    });
    const siteSchema = createValidSiteSchema([
      { id: homePage.id, title: homePage.title, slug: homePage.slug },
    ]);

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage]),
    );

    expect(result.canPublish).toBe(false);
    expect(hasBlocker(result, "unknown_section_type")).toBe(true);
  });

  it("5.5 invalid section props — invalid_section_props on marketing-cta", () => {
    const homePage = createValidPageSchema(PAGE_HOME_ID, {
      sections: [
        {
          id: "cta-invalid",
          type: "marketing-cta",
          variant: "row",
          props: {
            title: "Valid CTA title",
            body: "",
            ctaHref: "/contact",
            ctaLabel: "Contact",
          },
        },
      ],
    });
    const siteSchema = createValidSiteSchema([
      { id: homePage.id, title: homePage.title, slug: homePage.slug },
    ]);

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage]),
    );

    expect(result.canPublish).toBe(false);
    expect(hasBlocker(result, "invalid_section_props")).toBe(true);
  });

  it("5.6 orphan page draft — warning only; orphan excluded from payload", () => {
    const input = createHappyPathInput();
    const orphanPage = createValidPageSchema(ORPHAN_PAGE_ID, {
      title: "Orphan",
      slug: "orphan",
    });

    const result = validatePublishReadiness({
      ...input,
      pageDrafts: [
        ...input.pageDrafts,
        { pageId: orphanPage.id, pageSchema: orphanPage },
      ],
    });

    expect(result.canPublish).toBe(true);
    expect(hasWarning(result, "orphan_page_draft")).toBe(true);
    expect(result.payload?.pageSchemas[ORPHAN_PAGE_ID]).toBeUndefined();
    expect(Object.keys(result.payload!.pageSchemas).sort()).toEqual(
      [PAGE_HOME_ID, PAGE_SECOND_ID].sort(),
    );
  });

  it("5.7 duplicate page slug — duplicate_page_slug blocker", () => {
    const homePage = createValidPageSchema(PAGE_HOME_ID, { slug: "shared-slug" });
    const secondPage = createValidPageSchema(PAGE_SECOND_ID, {
      title: "Second",
      slug: "shared-slug",
    });
    const siteSchema = createValidSiteSchema([
      { id: homePage.id, title: homePage.title, slug: homePage.slug },
      { id: secondPage.id, title: secondPage.title, slug: secondPage.slug },
    ]);

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage, secondPage]),
    );

    expect(result.canPublish).toBe(false);
    expect(hasBlocker(result, "duplicate_page_slug")).toBe(true);
  });

  it("5.7 duplicate validated page id — duplicate_page_id blocker", () => {
    const input = createHappyPathInput();
    const duplicateDraft = input.pageDrafts[0];

    const result = validatePublishReadiness({
      ...input,
      pageDrafts: [...input.pageDrafts, duplicateDraft],
    });

    expect(result.canPublish).toBe(false);
    expect(hasBlocker(result, "duplicate_page_id")).toBe(true);
  });

  it("5.8 navigation unknown page — navigation_unknown_page blocker", () => {
    const homePage = createValidPageSchema(PAGE_HOME_ID);
    const siteSchema = createValidSiteSchema(
      [{ id: homePage.id, title: homePage.title, slug: homePage.slug }],
      {
        navigation: [
          { id: "nav-ghost", label: "Ghost", pageId: "page-does-not-exist" },
        ],
      },
    );

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage]),
    );

    expect(result.canPublish).toBe(false);
    expect(hasBlocker(result, "navigation_unknown_page")).toBe(true);
  });

  it("5.9 layout missing section — layout_missing_section blocker", () => {
    const sections = [createValidHeroSection()];
    const homePage = createValidPageSchema(PAGE_HOME_ID, {
      sections,
      layout: {
        zones: [
          {
            id: "zone-main",
            label: "Main",
            type: "main",
            containers: [
              {
                id: "container-main",
                type: "stack",
                sectionIds: ["hero-main", "ghost-section-id"],
              },
            ],
          },
        ],
      },
    });
    const siteSchema = createValidSiteSchema([
      { id: homePage.id, title: homePage.title, slug: homePage.slug },
    ]);

    const result = validatePublishReadiness(
      createPublishInput(siteSchema, [homePage]),
    );

    expect(result.canPublish).toBe(false);
    expect(hasBlocker(result, "layout_missing_section")).toBe(true);
  });
});
