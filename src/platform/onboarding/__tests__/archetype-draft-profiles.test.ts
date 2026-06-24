import { describe, expect, it } from "vitest";

import {
  DRAFT_HERO_SECTION_ID,
  getAlwaysIncludedBlueprints,
  getArchetypeDraftProfile,
  listArchetypeDraftProfiles,
  resolveProfileSectionTypes,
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
      expect(profile.sections[0]?.type).toBe("hero");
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

  it("matches site-archetypes pageSummary for review screen honesty", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      expect(getArchetypeDraftProfile(id).pageSummary).toEqual(
        getSiteArchetype(id).pageSummary,
      );
    }
  });

  it("matches buildOnboardingDraft section order and types per archetype", () => {
    for (const id of SITE_ARCHETYPE_IDS) {
      assertDraftMatchesProfile(id, "later");
      assertDraftMatchesProfile(id, "yes");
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
