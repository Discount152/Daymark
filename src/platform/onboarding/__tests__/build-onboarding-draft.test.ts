import { describe, expect, it } from "vitest";

import {
  buildOnboardingDraft,
  buildOnboardingHomePage,
  ONBOARDING_FIRST_SECTION_ID,
} from "@/platform/onboarding/build-onboarding-draft";
import { SITE_ARCHETYPE_IDS } from "@/platform/onboarding/onboarding-types";
import type {
  OnboardingAnswers,
  SiteArchetypeId,
} from "@/platform/onboarding/onboarding-types";
import { EMPTY_BRANCH_FIELDS } from "@/platform/onboarding/sanitize-onboarding-branch";
import { getRenderModule } from "@/platform/registry/render-registry";
import {
  parseActionInfoBandSectionProps,
  parseCardGridSectionProps,
  parseEditorialWorkSectionProps,
  parseFaqPreviewSectionProps,
  parseHeroSectionProps,
  parseMarketingCtaSectionProps,
  parseMediaHeroSectionProps,
  parseSpecialtiesPreviewSectionProps,
  parseStepsSectionProps,
  parseStudioIntroSectionProps,
  parseTestimonialsPreviewSectionProps,
  parseVisitGuidanceSectionProps,
} from "@/platform/registry/parse-section-props";

function answersFor(
  archetypeId: SiteArchetypeId,
  overrides: Partial<OnboardingAnswers> = {},
): OnboardingAnswers {
  return {
    businessName: "Harbor & Pine",
    siteType: "services",
    visitorGoal: "contact",
    archetypeId,
    proof: "later",
    ...EMPTY_BRANCH_FIELDS,
    ...overrides,
  };
}

function findHero(
  sections: readonly { id: string; type: string; props: Record<string, unknown> }[],
) {
  return sections.find((section) => section.id === ONBOARDING_FIRST_SECTION_ID);
}

describe("buildOnboardingDraft", () => {
  it("produces a single home page whose layout matches its sections", () => {
    const { site, pages } = buildOnboardingDraft(answersFor("service-business"));
    expect(pages).toHaveLength(1);
    expect(site.homePageId).toBe(pages[0].id);

    const home = pages[0];
    const sectionIds = home.sections.map((section) => section.id);
    const layoutIds = home.layout?.zones
      .flatMap((zone) => zone.containers)
      .flatMap((container) => container.sectionIds);
    expect(layoutIds).toEqual(sectionIds);
    expect(sectionIds[0]).toBe(ONBOARDING_FIRST_SECTION_ID);
  });

  it("personalizes the hero with the business name for every archetype", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      const { pages } = buildOnboardingDraft(
        answersFor(id, { businessName: "Acme Co" }),
      );
      const hero = pages[0].sections.find(
        (section) => section.id === ONBOARDING_FIRST_SECTION_ID,
      );
      expect(hero).toBeDefined();
      expect(String(hero?.props.title)).toContain("Acme Co");
    }
  });

  it("only includes a testimonials section when real proof is claimed", () => {
    const without = buildOnboardingDraft(answersFor("service-business", { proof: "later" }));
    expect(
      without.pages[0].sections.some((s) => s.type === "testimonials-preview"),
    ).toBe(false);

    const declined = buildOnboardingDraft(answersFor("service-business", { proof: "no" }));
    expect(
      declined.pages[0].sections.some((s) => s.type === "testimonials-preview"),
    ).toBe(false);

    const withProof = buildOnboardingDraft(answersFor("service-business", { proof: "yes" }));
    expect(
      withProof.pages[0].sections.some((s) => s.type === "testimonials-preview"),
    ).toBe(true);
  });

  it("preserves existing page identity when re-applying setup", () => {
    const page = buildOnboardingHomePage(answersFor("local-business"), {
      pageId: "page-basic-business-home",
      slug: "home",
      title: "Welcome",
    });
    expect(page.id).toBe("page-basic-business-home");
    expect(page.slug).toBe("home");
    expect(page.title).toBe("Welcome");
    expect(page.sections.length).toBeGreaterThan(0);
    expect(page.sections[0].id).toBe(ONBOARDING_FIRST_SECTION_ID);
  });

  it("uses offerings in the hero and services preview for offering-led service starters", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("service-business", {
        offerings: ["Kitchen remodels", "Bathroom remodels"],
      }),
    );
    const sections = pages[0].sections;
    const hero = findHero(sections);
    expect(String(hero?.props.description)).toContain(
      "We offer Kitchen remodels and Bathroom remodels.",
    );

    const services = sections.find((s) => s.type === "services-preview");
    const items = services?.props.items as { title: string }[];
    expect(items.map((item) => item.title)).toEqual([
      "Kitchen remodels",
      "Bathroom remodels",
    ]);
  });

  it("uses offerings in the storefront offerings preview", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("local-business", {
        offerings: ["Fresh bread", "Pastries"],
      }),
    );
    const offerings = pages[0].sections.find(
      (s) => s.type === "offerings-preview",
    );
    const items = offerings?.props.items as { title: string }[];
    expect(items.map((item) => item.title)).toEqual(["Fresh bread", "Pastries"]);
  });

  it("ignores offerings for archetypes that do not support them", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("landing-page", { offerings: ["Should not appear"] }),
    );
    const hero = findHero(pages[0].sections);
    expect(String(hero?.props.description)).not.toContain("Should not appear");
  });

  it("personalizes service-business draft from branch answers", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("service-business", {
        serviceArea: "Portland metro",
        trustSignals: ["licensed", "insured"],
        contactMethod: "quote",
      }),
    );
    const hero = findHero(pages[0].sections);
    expect(String(hero?.props.description)).toContain("Serving Portland metro.");
    expect(String(hero?.props.description)).toContain("licensed");

    const cta = pages[0].sections.find((s) => s.type === "marketing-cta");
    expect(cta?.props.ctaLabel).toBe("Request a quote");
  });

  it("personalizes local-business draft from branch answers", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("local-business", {
        visitMode: "in-person",
        location: "123 Main St",
        hours: "Mon–Fri 9–5",
        localVisitorAction: "directions",
      }),
    );
    const hero = findHero(pages[0].sections);
    expect(String(hero?.props.description)).toContain("Walk-ins welcome.");
    expect(String(hero?.props.description)).toContain("123 Main St");

    const cta = pages[0].sections.find((s) => s.type === "marketing-cta");
    expect(cta?.props.ctaLabel).toBe("Get directions");
  });

  it("builds a service trust band from trust signals and service area", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("service-business", {
        trustSignals: ["licensed", "insured"],
        serviceArea: "Portland metro",
        contactMethod: "quote",
      }),
    );
    const band = pages[0].sections.find((s) => s.type === "action-info-band");
    const parsed = parseActionInfoBandSectionProps(band?.props ?? {});
    expect(parsed).not.toBeNull();
    const labels = parsed?.items.map((item) => item.label) ?? [];
    expect(labels).toContain("Licensed");
    expect(labels).toContain("Insured");
    expect(labels).toContain("Service area");
    expect(parsed?.primaryCta?.label).toBe("Request a quote");
  });

  it("builds a storefront visit info band from location, hours, and visit mode", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("local-business", {
        location: "123 Main St",
        hours: "Mon–Fri 9–5",
        visitMode: "in-person",
        localVisitorAction: "directions",
      }),
    );
    const band = pages[0].sections.find((s) => s.type === "action-info-band");
    const parsed = parseActionInfoBandSectionProps(band?.props ?? {});
    expect(parsed).not.toBeNull();
    const values = parsed?.items.map((item) => item.value) ?? [];
    expect(values).toContain("123 Main St");
    expect(values).toContain("Mon–Fri 9–5");
    expect(parsed?.primaryCta?.label).toBe("Get directions");

    const guidance = pages[0].sections.find((s) => s.type === "visit-guidance");
    expect(parseVisitGuidanceSectionProps(guidance?.props ?? {})).not.toBeNull();
  });

  it("gates E2 testimonials on real proof for local starters", () => {
    for (const id of ["service-business", "local-business"] as const) {
      const omitted = buildOnboardingDraft(answersFor(id, { proof: "later" }));
      expect(
        omitted.pages[0].sections.some((s) => s.type === "testimonials-preview"),
      ).toBe(false);

      const included = buildOnboardingDraft(answersFor(id, { proof: "yes" }));
      expect(
        included.pages[0].sections.some((s) => s.type === "testimonials-preview"),
      ).toBe(true);
    }
  });

  it("personalizes studio-portfolio draft from branch answers", () => {
    const { pages } = buildOnboardingDraft(
      answersFor("studio-portfolio", {
        workType: "Photography",
        specialties: ["Brand shoots", "Product photography"],
        inquiryMethod: "email",
        pricingDisplay: "starting-at",
        pricingStartingAt: "$500",
      }),
    );
    const sections = pages[0].sections;
    const hero = findHero(sections);
    expect(String(hero?.type)).toBe("media-hero");
    expect(String(hero?.props.description)).toContain("photography");

    const specialties = sections.find((s) => s.type === "specialties-preview");
    const items = specialties?.props.items as { title: string }[];
    expect(items[0].title).toBe("Brand shoots");

    const studioIntro = sections.find((s) => s.type === "studio-intro");
    expect(String(studioIntro?.props.body)).toContain("$500");

    const cta = sections.find((s) => s.type === "marketing-cta");
    expect(cta?.props.ctaLabel).toBe("Send an email");

    expect(sections.some((s) => s.type === "faq-preview")).toBe(false);
  });

  it("differentiates portfolio, service, and storefront starters from the E0 skeleton", () => {
    const portfolio = buildOnboardingDraft(
      answersFor("studio-portfolio", { proof: "later" }),
    );
    const service = buildOnboardingDraft(
      answersFor("service-business", { proof: "later" }),
    );
    const storefront = buildOnboardingDraft(
      answersFor("local-business", { proof: "later" }),
    );
    const skeleton = buildOnboardingDraft(
      answersFor("product-brand", { proof: "later" }),
    );

    const portfolioTypes = portfolio.pages[0].sections.map((s) => s.type);
    const serviceTypes = service.pages[0].sections.map((s) => s.type);
    const storefrontTypes = storefront.pages[0].sections.map((s) => s.type);

    expect(portfolioTypes).toEqual([
      "media-hero",
      "editorial-work",
      "specialties-preview",
      "studio-intro",
      "marketing-cta",
    ]);
    expect(serviceTypes).toEqual([
      "hero",
      "action-info-band",
      "services-preview",
      "process-preview",
      "marketing-cta",
    ]);
    expect(storefrontTypes).toEqual([
      "hero",
      "action-info-band",
      "offerings-preview",
      "visit-guidance",
      "marketing-cta",
    ]);
    // Undifferentiated archetypes still use the shared E0 skeleton.
    expect(skeleton.pages[0].sections.map((s) => s.type)).toEqual([
      "hero",
      "faq-preview",
      "marketing-cta",
    ]);
    // E2 local-service and local-storefront are structurally distinct from each other.
    expect(serviceTypes).not.toEqual(storefrontTypes);
  });

  it("generates only registered section types with valid props for every archetype", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      const { pages } = buildOnboardingDraft(answersFor(id, { proof: "yes" }));
      for (const section of pages[0].sections) {
        expect(getRenderModule(section.type)).toBeDefined();

        switch (section.type) {
          case "hero":
            expect(parseHeroSectionProps(section.props)).not.toBeNull();
            break;
          case "media-hero":
            expect(parseMediaHeroSectionProps(section.props)).not.toBeNull();
            break;
          case "editorial-work":
            expect(parseEditorialWorkSectionProps(section.props)).not.toBeNull();
            break;
          case "specialties-preview":
            expect(
              parseSpecialtiesPreviewSectionProps(section.props),
            ).not.toBeNull();
            break;
          case "studio-intro":
            expect(parseStudioIntroSectionProps(section.props)).not.toBeNull();
            break;
          case "action-info-band":
            expect(
              parseActionInfoBandSectionProps(section.props),
            ).not.toBeNull();
            break;
          case "services-preview":
          case "offerings-preview":
            expect(parseCardGridSectionProps(section.props)).not.toBeNull();
            break;
          case "process-preview":
            expect(parseStepsSectionProps(section.props)).not.toBeNull();
            break;
          case "visit-guidance":
            expect(
              parseVisitGuidanceSectionProps(section.props),
            ).not.toBeNull();
            break;
          case "faq-preview":
            expect(parseFaqPreviewSectionProps(section.props)).not.toBeNull();
            break;
          case "marketing-cta":
            expect(
              parseMarketingCtaSectionProps(section.props, section.variant),
            ).not.toBeNull();
            break;
          case "testimonials-preview":
            expect(
              parseTestimonialsPreviewSectionProps(section.props),
            ).not.toBeNull();
            break;
          default:
            throw new Error(`Unexpected section type: ${section.type}`);
        }
      }
    }
  });
});
