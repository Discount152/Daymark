export const privacyContent = {
  eyebrow: "Legal (demo)",
  title: "Privacy policy (placeholder)",
  lastUpdated: "2026-05-11",
  disclaimer:
    "Demo placeholder text for the AtlasFront starter. Not legal advice. Replace with counsel-approved policy before collecting real personal data.",
  summary:
    "This page explains—in plain language—what the demo site does and does not do with information today. It will evolve when you connect analytics, forms, or CRM tooling.",
  sections: [
    {
      heading: "What we collect today",
      body: "The demo site uses static pages. The contact form POSTs to /api/contact but delivery is not configured (501)—submissions are not stored or emailed automatically.",
    },
    {
      heading: "Cookies and analytics",
      body: "No marketing pixels or analytics scripts are included in Core. Add them deliberately with consent tooling when a project requires measurement.",
    },
    {
      heading: "Contact form",
      body: "The contact form posts to /api/contact. Delivery is a stub (501 not configured)—data is not sent to AtlasFront authors or third parties until you wire a provider in a future sprint.",
    },
  ],
  bullets: [
    "Do not ship this placeholder to production clients without legal review.",
    "Map every data flow (forms, CRM, booking tools) before claiming compliance.",
  ],
  closing:
    "Replace this document entirely with jurisdiction-appropriate privacy disclosures once you handle real user data.",
} as const;
