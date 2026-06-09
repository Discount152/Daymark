import { describe, expect, it } from "vitest";

import { validateOnboardingAnswers } from "@/platform/onboarding/validate-onboarding-answers";
import { MAX_OFFERINGS } from "@/platform/onboarding/onboarding-types";

function basePayload(overrides: Record<string, unknown> = {}) {
  return {
    businessName: "Harbor & Pine",
    siteType: "services",
    visitorGoal: "quote",
    archetypeId: "service-business",
    proof: "later",
    offerings: [],
    ...overrides,
  };
}

describe("validateOnboardingAnswers", () => {
  it("accepts business names containing & and spaces", () => {
    const result = validateOnboardingAnswers(basePayload());
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.answers.businessName).toBe("Harbor & Pine");
    }
  });

  it("rejects an empty business name", () => {
    const result = validateOnboardingAnswers(basePayload({ businessName: "   " }));
    expect(result.ok).toBe(false);
  });

  it("rejects unknown enum values", () => {
    expect(validateOnboardingAnswers(basePayload({ siteType: "nope" })).ok).toBe(
      false,
    );
    expect(
      validateOnboardingAnswers(basePayload({ visitorGoal: "nope" })).ok,
    ).toBe(false);
    expect(
      validateOnboardingAnswers(basePayload({ archetypeId: "nope" })).ok,
    ).toBe(false);
    expect(validateOnboardingAnswers(basePayload({ proof: "nope" })).ok).toBe(
      false,
    );
  });

  it("dedupes offerings case-insensitively and trims them", () => {
    const result = validateOnboardingAnswers(
      basePayload({ offerings: ["  Plumbing  ", "plumbing", "Heating"] }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.answers.offerings).toEqual(["Plumbing", "Heating"]);
    }
  });

  it("caps offerings at the maximum", () => {
    const many = Array.from({ length: MAX_OFFERINGS + 5 }, (_, i) => `Service ${i}`);
    const result = validateOnboardingAnswers(basePayload({ offerings: many }));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.answers.offerings).toHaveLength(MAX_OFFERINGS);
    }
  });

  it("strips offerings for archetypes that do not support them", () => {
    const result = validateOnboardingAnswers(
      basePayload({ archetypeId: "landing-page", offerings: ["X", "Y"] }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.answers.offerings).toEqual([]);
    }
  });

  it("ignores non-array / non-string offering inputs", () => {
    const result = validateOnboardingAnswers(
      basePayload({ offerings: "not-an-array" }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.answers.offerings).toEqual([]);
    }
  });
});
