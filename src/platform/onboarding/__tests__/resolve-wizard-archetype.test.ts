import { describe, expect, it } from "vitest";

import {
  isTemplateSelectedSetupMode,
  resolveWizardSelectedArchetype,
} from "@/platform/onboarding/resolve-wizard-archetype";

describe("resolveWizardSelectedArchetype", () => {
  it("uses the manual choice when the user picks a structure", () => {
    expect(
      resolveWizardSelectedArchetype({
        chosenArchetype: "personal-brand",
        templateFromUrl: "studio-portfolio",
        recommendedId: "service-business",
      }),
    ).toBe("personal-brand");
  });

  it("keeps the template from the URL in template-selected mode", () => {
    expect(
      resolveWizardSelectedArchetype({
        chosenArchetype: null,
        templateFromUrl: "studio-portfolio",
        recommendedId: "service-business",
      }),
    ).toBe("studio-portfolio");
  });

  it("falls back to recommendation in normal setup mode", () => {
    expect(
      resolveWizardSelectedArchetype({
        chosenArchetype: null,
        templateFromUrl: null,
        recommendedId: "local-business",
      }),
    ).toBe("local-business");
  });
});

describe("isTemplateSelectedSetupMode", () => {
  it("is true when a valid template was passed on the URL", () => {
    expect(isTemplateSelectedSetupMode("product-brand")).toBe(true);
    expect(isTemplateSelectedSetupMode(null)).toBe(false);
  });
});
