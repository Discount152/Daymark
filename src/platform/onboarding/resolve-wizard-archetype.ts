import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";

export type ResolveWizardArchetypeInput = {
  chosenArchetype: SiteArchetypeId | null;
  templateFromUrl: SiteArchetypeId | null;
  recommendedId: SiteArchetypeId | null;
};

/** Picks the wizard structure: manual choice, template from URL, then recommendation. */
export function resolveWizardSelectedArchetype(
  input: ResolveWizardArchetypeInput,
): SiteArchetypeId | null {
  if (input.chosenArchetype) {
    return input.chosenArchetype;
  }

  if (input.templateFromUrl) {
    return input.templateFromUrl;
  }

  return input.recommendedId;
}

export function isTemplateSelectedSetupMode(
  templateFromUrl: SiteArchetypeId | null,
): boolean {
  return templateFromUrl !== null;
}
