import { describe, expect, it } from "vitest";

import {
  createBaseSiteSlug,
  createDeterministicSiteSlugFromId,
  generateUniqueSiteSlug,
  isReservedSiteSlug,
  isValidSiteSlug,
  slugifySiteName,
} from "@/platform/sites/site-slug";

describe("site-slug helpers", () => {
  it("slugifies names to kebab-case", () => {
    expect(slugifySiteName("Harbor & Pine")).toBe("harbor-pine");
    expect(slugifySiteName("My Business!!!")).toBe("my-business");
  });

  it("collapses and trims hyphens", () => {
    expect(slugifySiteName("  Hello---World  ")).toBe("hello-world");
    expect(slugifySiteName("---")).toBe("");
  });

  it("rejects reserved words via isValidSiteSlug", () => {
    expect(isReservedSiteSlug("app")).toBe(true);
    expect(isReservedSiteSlug("sites")).toBe(true);
    expect(isValidSiteSlug("app")).toBe(false);
    expect(isValidSiteSlug("my-app")).toBe(true);
  });

  it("rejects invalid format", () => {
    expect(isValidSiteSlug("ab")).toBe(false);
    expect(isValidSiteSlug("-bad")).toBe(false);
    expect(isValidSiteSlug("bad-")).toBe(false);
    expect(isValidSiteSlug("bad_slug")).toBe(false);
  });

  it("uses fallback for empty names and reserved base slugs", () => {
    expect(createBaseSiteSlug("!!!")).toBe("untitled");
    expect(createBaseSiteSlug("API")).toBe("api-site");
    expect(createBaseSiteSlug("Harbor & Pine")).toBe("harbor-pine");
  });

  it("createDeterministicSiteSlugFromId appends id fragment", () => {
    const slug = createDeterministicSiteSlugFromId(
      "cmq5g9tjc000qug6cdrvwm7wp",
      "harbor-pine",
    );
    expect(slug).toMatch(/^harbor-pine-cmq5g9tj/);
    expect(isValidSiteSlug(slug)).toBe(true);
  });

  it("generateUniqueSiteSlug appends numeric suffix when slug exists", async () => {
    const taken = new Set(["my-business"]);

    const slug = await generateUniqueSiteSlug("My Business", async (candidate) =>
      taken.has(candidate),
    );

    expect(slug).toBe("my-business-2");
  });

  it("generateUniqueSiteSlug returns base when available", async () => {
    const slug = await generateUniqueSiteSlug("Unique Co", async () => false);
    expect(slug).toBe("unique-co");
  });
});
