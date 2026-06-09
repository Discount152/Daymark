/**
 * Contact delivery outcomes for launch planning — not runtime switching.
 * See docs/contact-delivery-launch-decision-gate.md.
 */

export type ContactDeliveryOutcome =
  | "stub-honest"
  | "alternate-path"
  | "provider-required";

/** AtlasFront main always ships Outcome 1 until a client fork implements a provider. */
export const ATLASFRONT_MAIN_CONTACT_OUTCOME: ContactDeliveryOutcome =
  "stub-honest";

export const CONTACT_DELIVERY_OUTCOME_SUMMARY: Record<
  ContactDeliveryOutcome,
  { label: string; formDelivers: boolean; providerSprintRequired: boolean }
> = {
  "stub-honest": {
    label: "Outcome 1 — stub / honest limitation",
    formDelivers: false,
    providerSprintRequired: false,
  },
  "alternate-path": {
    label: "Outcome 2 — alternate contact path",
    formDelivers: false,
    providerSprintRequired: false,
  },
  "provider-required": {
    label: "Outcome 3 — real provider",
    formDelivers: true,
    providerSprintRequired: true,
  },
};

export function isContactDeliveryConfigured(): boolean {
  return false;
}
