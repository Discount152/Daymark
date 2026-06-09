/**
 * Shared contact API codes and default stub response.
 * Used by `src/app/api/contact/route.ts` and `ContactForm` — keep in sync.
 */

export const CONTACT_API_CODE = {
  CONTACT_DELIVERY_NOT_CONFIGURED: "CONTACT_DELIVERY_NOT_CONFIGURED",
  INVALID_JSON: "INVALID_JSON",
  INVALID_BODY: "INVALID_BODY",
  VALIDATION_ERROR: "VALIDATION_ERROR",
} as const;

export type ContactApiCode =
  (typeof CONTACT_API_CODE)[keyof typeof CONTACT_API_CODE];

export const CONTACT_DELIVERY_NOT_CONFIGURED_RESPONSE = {
  ok: false as const,
  code: CONTACT_API_CODE.CONTACT_DELIVERY_NOT_CONFIGURED,
  message: "Contact form delivery is not configured yet.",
};
