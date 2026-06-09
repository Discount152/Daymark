export type PublishValidationPageDraftInput = {
  pageId: string;
  pageSchema: unknown;
  updatedAt?: Date | string | null;
};

/** Caller-supplied saved state — no Prisma or auth inside validators. */
export type PublishValidationInput = {
  siteId: string;
  siteStatus?: string;
  /** Optional denormalized home page id from Site record. */
  homePageId?: string;
  siteSchema: unknown;
  pageDrafts: readonly PublishValidationPageDraftInput[];
};
