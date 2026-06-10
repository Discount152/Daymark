import { describe, expect, it } from "vitest";

import { validateOnboardingAnswers } from "@/platform/onboarding/validate-onboarding-answers";
import { MAX_OFFERINGS } from "@/platform/onboarding/onboarding-types";
import { EMPTY_BRANCH_FIELDS } from "@/platform/onboarding/sanitize-onboarding-branch";

function basePayload(overrides: Record<string, unknown> = {}) {
  return {
    businessName: "Harbor & Pine",
    siteType: "services",
    visitorGoal: "quote",
    archetypeId: "service-business",
    proof: "later",
    ...EMPTY_BRANCH_FIELDS,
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

  it("keeps branch fields for service-business and strips them for landing-page", () => {
    const service = validateOnboardingAnswers(
      basePayload({
        serviceArea: " Portland metro ",
        trustSignals: ["licensed", "licensed", "nope"],
        contactMethod: "quote",
      }),
    );
    expect(service.ok).toBe(true);
    if (service.ok) {
      expect(service.answers.serviceArea).toBe("Portland metro");
      expect(service.answers.trustSignals).toEqual(["licensed"]);
      expect(service.answers.contactMethod).toBe("quote");
    }

    const landing = validateOnboardingAnswers(
      basePayload({
        archetypeId: "landing-page",
        serviceArea: "Should strip",
        contactMethod: "quote",
      }),
    );
    expect(landing.ok).toBe(true);
    if (landing.ok) {
      expect(landing.answers.serviceArea).toBeNull();
      expect(landing.answers.contactMethod).toBeNull();
    }
  });

  it("sanitizes local-business branch fields", () => {
    const result = validateOnboardingAnswers(
      basePayload({
        archetypeId: "local-business",
        visitMode: "appointment-only",
        location: " 123 Main St ",
        hours: "Mon–Fri 9–5",
        localVisitorAction: "directions",
      }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.answers.visitMode).toBe("appointment-only");
      expect(result.answers.location).toBe("123 Main St");
      expect(result.answers.localVisitorAction).toBe("directions");
    }
  });
});
