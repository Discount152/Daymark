import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";

/** Dynamic wizard steps shown after structure selection, before proof. */
export type BranchStepKey =
  | "offerings"
  | "service-area"
  | "trust-signals"
  | "contact-method"
  | "visit-mode"
  | "location"
  | "hours"
  | "visit-notes"
  | "local-action"
  | "work-type"
  | "specialties"
  | "inquiry-method"
  | "pricing";

export type WizardStepKey =
  | "name"
  | "type"
  | "goal"
  | "structure"
  | BranchStepKey
  | "proof"
  | "review";

export const BRANCH_STEP_LABELS: Record<BranchStepKey, string> = {
  offerings: "Offerings",
  "service-area": "Service area",
  "trust-signals": "Trust",
  "contact-method": "Contact",
  "visit-mode": "Visits",
  location: "Location",
  hours: "Hours",
  "visit-notes": "Visit info",
  "local-action": "First action",
  "work-type": "Work type",
  specialties: "Specialties",
  "inquiry-method": "Inquiries",
  pricing: "Pricing",
};

const BRANCH_STEPS_BY_ARCHETYPE: Record<SiteArchetypeId, readonly BranchStepKey[]> =
  {
    "service-business": [
      "offerings",
      "service-area",
      "trust-signals",
      "contact-method",
    ],
    "local-business": [
      "visit-mode",
      "location",
      "hours",
      "offerings",
      "visit-notes",
      "local-action",
    ],
    "product-brand": ["offerings"],
    "studio-portfolio": [
      "work-type",
      "specialties",
      "inquiry-method",
      "pricing",
    ],
    "landing-page": [],
    "personal-brand": ["contact-method"],
  };

export function getBranchStepsForArchetype(
  archetypeId: SiteArchetypeId,
): readonly BranchStepKey[] {
  return BRANCH_STEPS_BY_ARCHETYPE[archetypeId];
}

export function buildWizardStepSequence(
  archetypeId: SiteArchetypeId | null,
): WizardStepKey[] {
  const steps: WizardStepKey[] = ["name", "type", "goal", "structure"];
  if (archetypeId) {
    steps.push(...getBranchStepsForArchetype(archetypeId));
  }
  steps.push("proof", "review");
  return steps;
}
