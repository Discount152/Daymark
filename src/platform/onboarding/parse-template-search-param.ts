import {
  isSiteArchetypeId,
  type SiteArchetypeId,
} from "@/platform/onboarding/onboarding-types";

/** Validates a `template` search param against known site archetype ids. */
export function parseTemplateSearchParam(
  value: string | string[] | undefined,
): SiteArchetypeId | null {
  if (value === undefined) {
    return null;
  }

  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return null;
  }

  return isSiteArchetypeId(raw) ? raw : null;
}
