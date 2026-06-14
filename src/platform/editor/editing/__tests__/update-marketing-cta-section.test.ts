import { describe, expect, it } from "vitest";

import { buildOnboardingHomePage } from "@/platform/onboarding/build-onboarding-draft";
import { EMPTY_BRANCH_FIELDS } from "@/platform/onboarding/sanitize-onboarding-branch";
import {
  isValidMarketingCtaHref,
  readMarketingCtaLayout,
  secondaryCtaPairingIssue,
  updateMarketingCtaSectionLayout,
  updateMarketingCtaSectionProp,
} from "@/platform/editor/editing/update-marketing-cta-section";

function ctaPage() {
  const page = buildOnboardingHomePage({
    businessName: "Test Co",
    siteType: "services",
    visitorGoal: "contact",
    archetypeId: "service-business",
    proof: "later",
    ...EMPTY_BRANCH_FIELDS,
  });
  return page;
}

describe("update-marketing-cta-section", () => {
  it("updates a marketing-cta prop immutably", () => {
    const page = ctaPage();
    const next = updateMarketingCtaSectionProp(
      page,
      "cta-primary",
      "props.ctaLabel",
      "Call now",
    );
    expect(next.sections.find((s) => s.id === "cta-primary")?.props.ctaLabel).toBe(
      "Call now",
    );
    expect(page.sections.find((s) => s.id === "cta-primary")?.props.ctaLabel).toBe(
      "Contact us",
    );
  });

  it("updates layout on variant and props.layout", () => {
    const page = ctaPage();
    const next = updateMarketingCtaSectionLayout(page, "cta-primary", "stack");
    const section = next.sections.find((s) => s.id === "cta-primary");
    expect(section?.variant).toBe("stack");
    expect(section?.props.layout).toBe("stack");
  });

  it("reads layout from variant", () => {
    const page = updateMarketingCtaSectionLayout(ctaPage(), "cta-primary", "stack");
    const section = page.sections.find((s) => s.id === "cta-primary")!;
    expect(readMarketingCtaLayout(section)).toBe("stack");
  });

  it("validates internal and external hrefs", () => {
    expect(isValidMarketingCtaHref("/contact")).toBe(true);
    expect(isValidMarketingCtaHref("https://example.com")).toBe(true);
    expect(isValidMarketingCtaHref("ftp://bad.example")).toBe(false);
    expect(isValidMarketingCtaHref("")).toBe(false);
  });

  it("requires paired secondary CTA fields", () => {
    expect(secondaryCtaPairingIssue("Learn more", "")).toMatch(/link/i);
    expect(secondaryCtaPairingIssue("", "/about")).toMatch(/label/i);
    expect(secondaryCtaPairingIssue("Learn more", "/about")).toBeNull();
  });
});
