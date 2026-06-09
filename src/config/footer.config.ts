import type { NavItem } from "@/types/global.types";

/** Secondary links shown in the site footer (legal + discovery). */
export const footerExploreLinks: NavItem[] = [
  { label: "Testimonials", href: "/testimonials" },
  { label: "Team", href: "/team" },
];

export const footerLegalLinks: NavItem[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
