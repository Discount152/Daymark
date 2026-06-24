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
  parseEditorialWorkSectionProps,
  parseFaqPreviewSectionProps,
  parseHeroSectionProps,
  parseMarketingCtaSectionProps,
  parseMediaHeroSectionProps,
  parseSpecialtiesPreviewSectionProps,
  parseStudioIntroSectionProps,
  parseTestimonialsPreviewSectionProps,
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

  it("uses offerings in the hero and first FAQ for offering-led archetypes", () => {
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

    const faq = sections.find((s) => s.type === "faq-preview");
    const firstItem = (faq?.props.items as { question: string; answer: string }[])[0];
    expect(firstItem.question).toBe("What do you offer?");
    expect(firstItem.answer).toContain("Kitchen remodels");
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

  it("differentiates studio-portfolio structure from E0 skeleton archetypes", () => {
    const portfolio = buildOnboardingDraft(
      answersFor("studio-portfolio", { proof: "later" }),
    );
    const service = buildOnboardingDraft(
      answersFor("service-business", { proof: "later" }),
    );

    expect(portfolio.pages[0].sections.map((s) => s.type)).toEqual([
      "media-hero",
      "editorial-work",
      "specialties-preview",
      "studio-intro",
      "marketing-cta",
    ]);
    expect(service.pages[0].sections.map((s) => s.type)).toEqual([
      "hero",
      "faq-preview",
      "marketing-cta",
    ]);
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
