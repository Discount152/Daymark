import { describe, expect, it } from "vitest";

import { recommendArchetype } from "@/platform/onboarding/recommend-archetype";
import { SITE_ARCHETYPE_IDS } from "@/platform/onboarding/onboarding-types";

describe("recommendArchetype", () => {
  it("maps each site type to its default structure when the goal is neutral", () => {
    expect(recommendArchetype("services", "contact").recommendedId).toBe(
      "service-business",
    );
    expect(recommendArchetype("local-place", "contact").recommendedId).toBe(
      "local-business",
    );
    expect(recommendArchetype("creative-work", "contact").recommendedId).toBe(
      "studio-portfolio",
    );
    expect(recommendArchetype("products", "contact").recommendedId).toBe(
      "product-brand",
    );
    expect(recommendArchetype("single-offer", "contact").recommendedId).toBe(
      "landing-page",
    );
    expect(recommendArchetype("personal", "contact").recommendedId).toBe(
      "personal-brand",
    );
  });

  it("lets a strong visitor goal override the site-type default", () => {
    // Picked "services" but the goal is to visit in person → local business.
    expect(recommendArchetype("services", "visit").recommendedId).toBe(
      "local-business",
    );
    // Picked "services" but the goal is to view work → portfolio.
    expect(recommendArchetype("services", "view-work").recommendedId).toBe(
      "studio-portfolio",
    );
    // Picked "personal" but the goal is to browse products → product brand.
    expect(
      recommendArchetype("personal", "browse-products").recommendedId,
    ).toBe("product-brand");
  });

  it("returns two distinct alternatives that exclude the recommendation", () => {
    const result = recommendArchetype("services", "contact");
    expect(result.alternativeIds).toHaveLength(2);
    expect(result.alternativeIds).not.toContain(result.recommendedId);
    expect(new Set(result.alternativeIds).size).toBe(2);
    for (const id of result.alternativeIds) {
      expect(SITE_ARCHETYPE_IDS).toContain(id);
    }
  });

  it("always provides a non-empty reason", () => {
    const result = recommendArchetype("single-offer", "learn-signup");
    expect(result.reason.length).toBeGreaterThan(0);
  });
});
