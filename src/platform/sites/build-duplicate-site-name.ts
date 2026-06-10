import { MAX_SITE_NAME_LENGTH } from "@/platform/onboarding/create-first-site";

const DUPLICATE_PREFIX = "Copy of ";

/** Display name for a duplicated site — stays within the site name length cap. */
export function buildDuplicateSiteName(sourceName: string): string {
  const trimmed = sourceName.trim();
  const combined = `${DUPLICATE_PREFIX}${trimmed}`;
  if (combined.length <= MAX_SITE_NAME_LENGTH) {
    return combined;
  }
  return combined.slice(0, MAX_SITE_NAME_LENGTH).trim();
}
