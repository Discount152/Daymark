import { prisma } from "@/lib/prisma";
import { generateUniqueSiteSlug } from "@/platform/sites/site-slug";
import { clonePageSchema } from "@/platform/schema/defaults/clone-page-schema";
import {
  getSiteSchemaDefault,
  SCHEMA_DEMO_SITE_DEFAULT_ID,
} from "@/platform/schema/defaults/get-site-schema-default";
import type { PageSchema } from "@/platform/schema/page-schema";
import type { SiteSchema } from "@/platform/schema/site-schema";
import type { Prisma, Site } from "@prisma/client";

export const FIRST_SITE_TEMPLATE_ID = SCHEMA_DEMO_SITE_DEFAULT_ID;
export const MAX_SITE_NAME_LENGTH = 80;

export type ValidateSiteNameResult =
  | { ok: true; name: string }
  | { ok: false; error: string };

export function validateSiteName(raw: string): ValidateSiteNameResult {
  const name = raw.trim();
  if (!name) {
    return { ok: false, error: "Site name is required." };
  }
  if (name.length > MAX_SITE_NAME_LENGTH) {
    return {
      ok: false,
      error: `Site name must be ${MAX_SITE_NAME_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, name };
}

function toPageStub(page: PageSchema): PageSchema {
  return {
    id: page.id,
    title: page.title,
    slug: page.slug,
    sections: [],
  };
}

/** Site shell JSON for persistence — page stubs only; full content lives in PageDraft rows. */
export function buildPersistedSiteShell(
  templateSite: SiteSchema,
  siteName: string,
): SiteSchema {
  return {
    id: templateSite.id,
    name: siteName,
    description: templateSite.description,
    homePageId: templateSite.homePageId,
    pages: templateSite.pages.map(toPageStub),
    navigation: templateSite.navigation
      ? structuredClone(templateSite.navigation)
      : undefined,
    metadata: {
      title: siteName,
      description: templateSite.metadata?.description,
    },
  };
}

export type PersistGeneratedSiteInput = {
  ownerUserId: string;
  siteName: string;
  /** Full site schema (pages carry sections) used to derive the persisted shell. */
  templateSite: SiteSchema;
  /** Full pages persisted as editable PageDraft rows. */
  pages: readonly PageSchema[];
};

/**
 * Persists an owned Site plus PageDraft rows atomically.
 * Shared by the basic template path and the get-started wizard. Seeds are read-only copies.
 */
export async function persistGeneratedSite(
  input: PersistGeneratedSiteInput,
): Promise<Site> {
  const persistedShell = buildPersistedSiteShell(
    input.templateSite,
    input.siteName,
  );
  const createdAt = new Date();

  return prisma.$transaction(async (tx) => {
    const slug = await generateUniqueSiteSlug(input.siteName, async (candidate) => {
      const existing = await tx.site.findUnique({
        where: { slug: candidate },
        select: { id: true },
      });
      return existing !== null;
    });

    const site = await tx.site.create({
      data: {
        ownerUserId: input.ownerUserId,
        name: input.siteName,
        slug,
        description: input.templateSite.description ?? null,
        homePageId: input.templateSite.homePageId,
        status: "DRAFT",
        siteSchema: persistedShell as unknown as Prisma.InputJsonValue,
      },
    });

    await tx.pageDraft.createMany({
      data: input.pages.map((page) => ({
        siteId: site.id,
        pageId: page.id,
        pageSchema: page as unknown as Prisma.InputJsonValue,
        updatedByUserId: input.ownerUserId,
        lastSavedAt: createdAt,
      })),
    });

    return site;
  });
}

export type CreateFirstSiteInput = {
  ownerUserId: string;
  siteName: string;
};

/**
 * Creates an owned Site and PageDraft rows from the basic-business-site template.
 * Atomic via prisma.$transaction — seeds are read-only copies.
 */
export async function createFirstSite(
  input: CreateFirstSiteInput,
): Promise<Site> {
  const siteDefault = getSiteSchemaDefault(FIRST_SITE_TEMPLATE_ID);
  if (!siteDefault) {
    throw new Error(`Missing site template: ${FIRST_SITE_TEMPLATE_ID}`);
  }

  const templateSite = siteDefault.site;
  const fullPages = templateSite.pages.map((page) => clonePageSchema(page));

  return persistGeneratedSite({
    ownerUserId: input.ownerUserId,
    siteName: input.siteName,
    templateSite,
    pages: fullPages,
  });
}
