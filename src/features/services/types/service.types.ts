/**
 * Service line item for list and detail routes.
 * Records live in `src/content/services/services.content.ts`.
 */
export type Service = {
  slug: string;
  title: string;
  description: string;
  /** Long-form body for `/services/[slug]` — optional until client copy is ready. */
  detailBody?: string;
};
