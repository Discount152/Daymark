import { describe, expect, it } from "vitest";

import {
  buildWizardStepSequence,
  getBranchStepsForArchetype,
} from "@/platform/onboarding/wizard/get-wizard-branch-steps";

describe("get-wizard-branch-steps", () => {
  it("includes service-business branch steps in order", () => {
    expect(getBranchStepsForArchetype("service-business")).toEqual([
      "offerings",
      "service-area",
      "trust-signals",
      "contact-method",
      "images",
    ]);
  });

  it("includes local-business branch steps in order", () => {
    expect(getBranchStepsForArchetype("local-business")).toEqual([
      "visit-mode",
      "location",
      "hours",
      "offerings",
      "visit-notes",
      "local-action",
      "images",
    ]);
  });

  it("includes images for landing-page", () => {
    expect(getBranchStepsForArchetype("landing-page")).toEqual(["images"]);
  });

  it("builds the full wizard sequence with proof and review", () => {
    const steps = buildWizardStepSequence("studio-portfolio");
    expect(steps[0]).toBe("name");
    expect(steps).toContain("work-type");
    expect(steps).toContain("pricing");
    expect(steps).toContain("images");
    expect(steps.at(-1)).toBe("review");
    expect(steps.at(-2)).toBe("proof");
  });
});
