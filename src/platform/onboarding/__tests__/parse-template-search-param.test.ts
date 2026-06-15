import { describe, expect, it } from "vitest";

import { parseTemplateSearchParam } from "@/platform/onboarding/parse-template-search-param";

describe("parseTemplateSearchParam", () => {
  it("accepts valid site archetype ids", () => {
    expect(parseTemplateSearchParam("studio-portfolio")).toBe("studio-portfolio");
    expect(parseTemplateSearchParam("service-business")).toBe("service-business");
  });

  it("returns null for invalid or missing values", () => {
    expect(parseTemplateSearchParam(undefined)).toBeNull();
    expect(parseTemplateSearchParam("")).toBeNull();
    expect(parseTemplateSearchParam("not-a-template")).toBeNull();
    expect(parseTemplateSearchParam(["landing-page", "ignored"])).toBe("landing-page");
    expect(parseTemplateSearchParam([""])).toBeNull();
  });
});
