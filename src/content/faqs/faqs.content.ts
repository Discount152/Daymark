import type { Faq } from "@atlasfront/core/features/faq/types/faq.types";

export const faqPageContent = {
  eyebrow: "Answers",
  title: "FAQ",
  intro:
    "Straight answers about how AtlasFront ships and what stays out of scope in early sprints.",
  readinessIntro:
    "Answers below are starter framework copy—replace questions and answers in a client fork. The accordion uses native details/summary (no extra client bundle).",
  ctaTitle: "Still have questions?",
  ctaBody:
    "Reach out and we will point you to the right module or integration path.",
} as const;

export const faqs: Faq[] = [
  {
    question: "How long does a typical launch take?",
    answer:
      "Most premium service sites move from signed scope to launch in 4–8 weeks depending on content readiness and module depth.",
  },
  {
    question: "Can we start small and expand later?",
    answer:
      "Yes. AtlasFront is intentionally modular so you can ship a focused experience now and add galleries, FAQs, or portals when the business is ready.",
  },
  {
    question: "Do you integrate with booking or payments?",
    answer:
      "Not in Core. Booking, commerce, and accounts are planned as optional modules once a client truly needs them.",
  },
];
