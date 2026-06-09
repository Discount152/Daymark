export type ContactFormLabels = {
  name: string;
  email: string;
  message: string;
};

/** Studio block shown beside the form — injected from config at route level. */
export type ContactStudioInfo = {
  legalName: string;
  email: string;
  phone: string;
  addressLine: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

/** Page-level contact copy consumed by `/contact` and `getContactPageContent()`. */
export type ContactPageModel = {
  eyebrow: string;
  title: string;
  intro: string;
  deliveryBoundaryIntro: string;
  alternatePathNote: string;
  studioTitle: string;
  formTitle: string;
  formLabels: ContactFormLabels;
  officeNote: string;
  formNote: string;
  /** Shown when API returns 501 CONTACT_DELIVERY_NOT_CONFIGURED */
  notConfiguredMessage: string;
};
