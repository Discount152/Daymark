const publicSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";

/**
 * Public-safe site configuration. Do not add secrets here (safe for client import later).
 * `url` drives metadataBase, canonical URLs, `/sitemap.xml`, and `/robots.txt` via `NEXT_PUBLIC_SITE_URL`.
 */
export const siteConfig = {
  name: "Daymark",
  description:
    "Self-service website builder—sign in, edit your site, save drafts, and publish snapshots with private preview.",
  url: publicSiteUrl,
  /** Footer copyright year — set explicitly; do not derive from `new Date()` in shared layout. */
  copyrightYear: 2026,
  business: {
    legalName: "Your Studio Name",
    email: "hello@example.com",
    phone: "+1 (555) 000-0000",
    addressLine: "123 Example Street",
    city: "Your City",
    region: "ST",
    postalCode: "00000",
    country: "United States",
  },
  social: {
    twitter: "https://twitter.com/example",
    instagram: "https://instagram.com/example",
    linkedin: "https://linkedin.com/company/example",
  },
} as const;
