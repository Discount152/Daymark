import { describe, expect, it } from "vitest";

import { MAX_SITE_NAME_LENGTH } from "@/platform/onboarding/create-first-site";
import { buildDuplicateSiteName } from "@/platform/sites/build-duplicate-site-name";

describe("buildDuplicateSiteName", () => {
  it("prefixes the source name", () => {
    expect(buildDuplicateSiteName("Harbor & Pine")).toBe(
      "Copy of Harbor & Pine",
    );
  });

  it("trims whitespace from the source name", () => {
    expect(buildDuplicateSiteName("  Acme Co  ")).toBe("Copy of Acme Co");
  });

  it("caps at MAX_SITE_NAME_LENGTH", () => {
    const long = "A".repeat(MAX_SITE_NAME_LENGTH);
    const result = buildDuplicateSiteName(long);
    expect(result.length).toBeLessThanOrEqual(MAX_SITE_NAME_LENGTH);
    expect(result.startsWith("Copy of")).toBe(true);
  });
});
