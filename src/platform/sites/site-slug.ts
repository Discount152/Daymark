/** v1 public-route site identifier — globally unique kebab-case slug (Sprint 190). */

export const MIN_SITE_SLUG_LENGTH = 3;
export const MAX_SITE_SLUG_LENGTH = 64;
/** Non-reserved fallback when a site name slugifies to empty (reserved `site` avoided). */
export const EMPTY_SLUG_FALLBACK = "untitled";

const SITE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Reserved slugs for future `/sites/[siteSlug]` public routes and product paths. */
export const RESERVED_SITE_SLUGS: ReadonlySet<string> = new Set([
  "admin",
  "api",
  "app",
  "assets",
  "auth",
  "billing",
  "dashboard",
  "edit",
  "help",
  "login",
  "logout",
  "new",
  "platform",
  "preview",
  "published-preview",
  "settings",
  "sign-in",
  "site",
  "sites",
  "static",
  "support",
]);

export function normalizeSiteSlug(input: string): string {
  return input.trim().toLowerCase();
}

/** Convert a site display name into a kebab-case slug fragment (no uniqueness suffix). */
export function slugifySiteName(name: string): string {
  const normalized = normalizeSiteSlug(name);
  const slug = normalized
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return slug.slice(0, MAX_SITE_SLUG_LENGTH);
}

export function isReservedSiteSlug(slug: string): boolean {
  return RESERVED_SITE_SLUGS.has(normalizeSiteSlug(slug));
}

export function isValidSiteSlug(slug: string): boolean {
  const normalized = normalizeSiteSlug(slug);
  if (
    normalized.length < MIN_SITE_SLUG_LENGTH ||
    normalized.length > MAX_SITE_SLUG_LENGTH
  ) {
    return false;
  }
  if (!SITE_SLUG_PATTERN.test(normalized)) {
    return false;
  }
  if (isReservedSiteSlug(normalized)) {
    return false;
  }
  return true;
}

/**
 * Base slug from a site name — applies fallback, reserved-word suffix, and length cap.
 * Does not check database uniqueness (use `generateUniqueSiteSlug` for that).
 */
export function createBaseSiteSlug(name: string): string {
  let slug = slugifySiteName(name);

  if (slug.length < MIN_SITE_SLUG_LENGTH) {
    slug = EMPTY_SLUG_FALLBACK;
  }

  if (isReservedSiteSlug(slug)) {
    slug = `${slug}-site`;
    slug = slug.slice(0, MAX_SITE_SLUG_LENGTH).replace(/-$/, "");
  }

  if (slug.length < MIN_SITE_SLUG_LENGTH) {
    slug = EMPTY_SLUG_FALLBACK;
  }

  return slug;
}

/** Deterministic slug from site id when name-based slug cannot be used safely. */
export function createDeterministicSiteSlugFromId(
  siteId: string,
  baseSlug: string,
): string {
  const idPart = siteId
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 8);
  const suffix = idPart ? `-${idPart}` : "";
  const maxBaseLen = Math.max(
    MIN_SITE_SLUG_LENGTH,
    MAX_SITE_SLUG_LENGTH - suffix.length,
  );
  const trimmedBase =
    (baseSlug.slice(0, maxBaseLen) || EMPTY_SLUG_FALLBACK).replace(/-$/, "") ||
    EMPTY_SLUG_FALLBACK;
  return `${trimmedBase}${suffix}`.slice(0, MAX_SITE_SLUG_LENGTH);
}

/**
 * Pick the first available slug: base, then base-2, base-3, …
 * Pure aside from the `slugExists` callback.
 */
export async function generateUniqueSiteSlug(
  siteName: string,
  slugExists: (slug: string) => Promise<boolean>,
): Promise<string> {
  const base = createBaseSiteSlug(siteName);
  let candidate = base;
  let suffix = 2;

  while (await slugExists(candidate)) {
    const suffixStr = `-${suffix}`;
    const maxBaseLen = MAX_SITE_SLUG_LENGTH - suffixStr.length;
    candidate = `${base.slice(0, Math.max(MIN_SITE_SLUG_LENGTH, maxBaseLen))}${suffixStr}`;
    suffix += 1;
    if (suffix > 1000) {
      throw new Error("Unable to generate a unique site slug.");
    }
  }

  return candidate;
}
