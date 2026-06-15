import type { SiteArchetypeId } from "@/platform/onboarding/onboarding-types";

/** Setup flow path, optionally preserving a template-selected archetype. */
export function buildNewSiteSetupPath(archetypeId?: SiteArchetypeId): string {
  if (!archetypeId) {
    return "/app/sites/new";
  }

  return `/app/sites/new?template=${archetypeId}`;
}
