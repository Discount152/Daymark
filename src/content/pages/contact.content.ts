import type { ContactPageModel } from "@atlasfront/core/features/contact/types/contact.types";

/**
 * Framework starter contact page — Outcome 1 (honest 501 stub).
 * Client forks choose Outcome 1/2/3 per contact-delivery-launch-decision-gate.md.
 */
export const contactPageContent = {
  eyebrow: "Contact",
  title: "Contact",
  intro:
    "Framework starter contact page. Use mailto/phone for a working path today; the built-in form validates but does not deliver email.",
  deliveryBoundaryIntro:
    "Delivery is not configured in AtlasFront main (Outcome 1). Submissions return HTTP 501 with code CONTACT_DELIVERY_NOT_CONFIGURED. The form never shows fake success.",
  alternatePathNote:
    "For launch without a provider sprint, use Outcome 2: make mailto, tel, or an external form the primary channel—or keep Outcome 1 with honest copy and written client acceptance.",
  studioTitle: "Direct contact",
  formTitle: "Project form (stub)",
  formLabels: {
    name: "Full name",
    email: "Email",
    message: "How can we help?",
  },
  officeNote:
    "Example studio details from site config—replace in a client fork before launch.",
  formNote:
    "This form POSTs to /api/contact for validation only. No email provider, CRM, or spam service is wired in Core.",
  notConfiguredMessage:
    "Message not sent: contact delivery is not configured in this starter. Use email or phone above, or implement a provider in the client fork (Outcome 3).",
} satisfies ContactPageModel;
