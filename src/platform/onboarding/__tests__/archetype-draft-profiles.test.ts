import { describe, expect, it } from "vitest";

import {
  DRAFT_HERO_SECTION_ID,
  E0_SKELETON_ARCHETYPE_IDS,
  getAlwaysIncludedBlueprints,
  getArchetypeDraftProfile,
  getArchetypePageSummary,
  isE0SkeletonArchetype,
  listArchetypeDraftProfiles,
  resolveProfileSectionTypes,
  resolveProfileSummaryLabelsForDraft,
} from "@/platform/onboarding/archetype-draft-profiles";
import { buildOnboardingDraft } from "@/platform/onboarding/build-onboarding-draft";
import { SITE_ARCHETYPE_IDS } from "@/platform/onboarding/onboarding-types";
import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";
import { EMPTY_BRANCH_FIELDS } from "@/platform/onboarding/sanitize-onboarding-branch";
import { getSiteArchetype } from "@/platform/onboarding/site-archetypes";

describe("archetype-draft-profiles", () => {
  it("defines exactly one profile per site archetype", () => {
    const profiles = listArchetypeDraftProfiles();
    expect(profiles).toHaveLength(SITE_ARCHETYPE_IDS.length);
    const ids = profiles.map((profile) => profile.archetypeId);
    expect(new Set(ids).size).toBe(SITE_ARCHETYPE_IDS.length);
    for (const id of SITE_ARCHETYPE_IDS) {
      expect(getArchetypeDraftProfile(id).archetypeId).toBe(id);
    }
  });

  it("uses hero-main as the first section in every profile", () => {
    for (const profile of listArchetypeDraftProfiles()) {
      expect(profile.sections[0]?.id).toBe(DRAFT_HERO_SECTION_ID);
      expect(profile.sections[0]?.role).toBe("hero");
    }
  });

  it("uses generic hero type for E0 skeleton archetypes and media-hero for studio-portfolio", () => {
    for (const id of E0_SKELETON_ARCHETYPE_IDS) {
      expect(getArchetypeDraftProfile(id).sections[0]?.type).toBe("hero");
    }
    expect(getArchetypeDraftProfile("studio-portfolio").sections[0]?.type).toBe(
      "media-hero",
    );
  });

  it("orders E0 skeleton review summary hero → faq → cta → proof (optional)", () => {
    for (const id of E0_SKELETON_ARCHETYPE_IDS) {
      const profile = getArchetypeDraftProfile(id);
      const roles = profile.sections.map((section) => section.role);
      expect(roles).toEqual(["hero", "faq", "cta", "testimonials"]);
      expect(profile.sections.at(-1)?.requiresProof).toBe(true);
      expect(profile.sections.at(-1)?.summaryLabel).toMatch(/\(optional\)/i);
    }
  });

  it("uses portfolio-studio rhythm for studio-portfolio profile", () => {
    const profile = getArchetypeDraftProfile("studio-portfolio");
    expect(profile.sections.map((section) => section.type)).toEqual([
      "media-hero",
      "editorial-work",
      "specialties-preview",
      "studio-intro",
      "marketing-cta",
      "testimonials-preview",
    ]);
    expect(profile.sections.at(-1)?.requiresProof).toBe(true);
    expect(isE0SkeletonArchetype("studio-portfolio")).toBe(false);
  });

  it("uses E2 local-service rhythm for service-business profile", () => {
    const profile = getArchetypeDraftProfile("service-business");
    expect(profile.sections.map((section) => section.type)).toEqual([
      "hero",
      "action-info-band",
      "services-preview",
      "process-preview",
      "marketing-cta",
      "testimonials-preview",
    ]);
    expect(profile.sections.at(-1)?.requiresProof).toBe(true);
    expect(isE0SkeletonArchetype("service-business")).toBe(false);
  });

  it("uses E2 local-storefront rhythm for local-business profile", () => {
    const profile = getArchetypeDraftProfile("local-business");
    expect(profile.sections.map((section) => section.type)).toEqual([
      "hero",
      "action-info-band",
      "offerings-preview",
      "visit-guidance",
      "marketing-cta",
      "testimonials-preview",
    ]);
    expect(profile.sections.at(-1)?.requiresProof).toBe(true);
    expect(isE0SkeletonArchetype("local-business")).toBe(false);
  });

  it("keeps only product-brand, landing-page, personal-brand on the E0 skeleton", () => {
    expect([...E0_SKELETON_ARCHETYPE_IDS].sort()).toEqual(
      ["landing-page", "personal-brand", "product-brand"].sort(),
    );
  });

  it("derives pageSummary from blueprint summaryLabel order", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      const profile = getArchetypeDraftProfile(id);
      expect(getArchetypePageSummary(id)).toEqual(
        profile.sections.map((section) => section.summaryLabel),
      );
      expect(getSiteArchetype(id).pageSummary).toEqual(getArchetypePageSummary(id));
    }
  });

  it("aligns wizard review summary order with generated draft order", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      const profile = getArchetypeDraftProfile(id);
      const reviewSummary = getArchetypePageSummary(id);

      for (const proof of ["yes", "no", "later"] as const) {
        const draftLabels = resolveProfileSummaryLabelsForDraft(profile, proof);
        const draftTypes = resolveProfileSectionTypes(profile, proof);
        const { pages } = buildOnboardingDraft({
          businessName: "Test Co",
          siteType: "services",
          visitorGoal: "contact",
          archetypeId: id,
          proof,
          ...EMPTY_BRANCH_FIELDS,
        });

        expect(pages[0].sections.map((section) => section.type)).toEqual([
          ...draftTypes,
        ]);
        expect(draftLabels).toEqual(
          profile.sections
            .filter((section) => !section.requiresProof || proof === "yes")
            .map((section) => section.summaryLabel),
        );

        if (proof === "yes") {
          expect(reviewSummary).toEqual(draftLabels);
        } else {
          expect(reviewSummary.slice(0, draftLabels.length)).toEqual(
            draftLabels,
          );
          expect(reviewSummary.at(-1)).toMatch(/\(optional\)/i);
        }
      }
    }
  });

  it("gates testimonials blueprint on proof", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      const profile = getArchetypeDraftProfile(id);
      const proofSection = profile.sections.find((s) => s.role === "testimonials");
      expect(proofSection?.requiresProof).toBe(true);

      expect(resolveProfileSectionTypes(profile, "yes")).toContain(
        "testimonials-preview",
      );
      expect(resolveProfileSectionTypes(profile, "no")).not.toContain(
        "testimonials-preview",
      );
      expect(resolveProfileSectionTypes(profile, "later")).not.toContain(
        "testimonials-preview",
      );
    }
  });

  it("uses stack CTA variant only for landing-page", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      const cta = getArchetypeDraftProfile(id).sections.find((s) => s.role === "cta");
      if (id === "landing-page") {
        expect(cta?.variant).toBe("stack");
      } else {
        expect(cta?.variant).toBe("row");
      }
    }
  });

  it("matches buildOnboardingDraft section order and types per archetype", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      assertDraftMatchesProfile(id, "later");
      assertDraftMatchesProfile(id, "yes");
    }
  });

  it("emits section types from blueprint.type (not hardcoded parallel map)", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      const profile = getArchetypeDraftProfile(id);
      const { pages } = buildOnboardingDraft({
        businessName: "Test Co",
        siteType: "services",
        visitorGoal: "contact",
        archetypeId: id,
        proof: "yes",
        ...EMPTY_BRANCH_FIELDS,
      });
      const typesFromDraft = pages[0].sections.map((section) => section.type);
      const typesFromProfile = profile.sections.map((section) => section.type);
      expect(typesFromDraft).toEqual(typesFromProfile);
    }
  });
});

function assertDraftMatchesProfile(
  archetypeId: SiteArchetypeId,
  proof: "yes" | "no" | "later",
) {
  const profile = getArchetypeDraftProfile(archetypeId);
  const expectedTypes = resolveProfileSectionTypes(profile, proof);
  const { pages } = buildOnboardingDraft({
    businessName: "Test Co",
    siteType: "services",
    visitorGoal: "contact",
    archetypeId,
    proof,
    ...EMPTY_BRANCH_FIELDS,
  });
  const actualTypes = pages[0].sections.map((section) => section.type);
  expect(actualTypes).toEqual([...expectedTypes]);

  const expectedIds = profile.sections
    .filter((section) => !section.requiresProof || proof === "yes")
    .map((section) => section.id);
  expect(pages[0].sections.map((section) => section.id)).toEqual(expectedIds);

  expect(pages[0].sections.length).toBe(
    getAlwaysIncludedBlueprints(profile).length + (proof === "yes" ? 1 : 0),
  );
}
