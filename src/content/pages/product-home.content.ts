/**
 * Daymark product marketing homepage — approved Open Design direction
 * (homepage-product-marketing-visual-system-2026-06-18).
 *
 * Composed with AtlasFront product-marketing sections; copy stays in Daymark.
 * Template carousel metadata comes from the template registry (Phase D).
 */

export const productHomeContent = {
  hero: {
    eyebrow: "Website builder for ownership",
    title: "Build the website you can take with you.",
    description:
      "Daymark guides beginners from a starting point to preview-ready pages, then prepares the final website files for hosting wherever they choose.",
    primaryCta: {
      label: "Create your site",
      href: "/create-account",
      icon: "arrow-right",
    },
    secondaryCta: {
      label: "Explore templates",
      href: "/templates",
      icon: "arrow-right",
    },
    proofPills: [
      "Preview before handoff",
      "Export-ready files",
      "Host elsewhere",
    ],
  },
  templates: {
    kicker: "Starting points",
    title: "Choose the closest real website shape.",
    description:
      "Preview starter directions for local services, studios, shops, product showcases, single offers, and personal brands—then open a showroom before setup.",
  },
  guidedFlow: {
    kicker: "Guided creation",
    title: "A simple path, not technical setup.",
    description:
      "The flow keeps beginners oriented: choose a starting point, shape the content, preview the site, then prepare the hosting handoff.",
    steps: [
      {
        id: "choose",
        stepLabel: "Step 01",
        title: "Choose a starting point",
        description:
          "Site creation is a simple guided path, not a technical setup process. That helps beginners trust the product faster.",
        previewKicker: "Template selected",
        previewTitle: "Local service site",
        previewText:
          "A starter structure is locked in, but the user still adds their own business details before setup continues.",
        previewNote: "Selected template stays selected when setup opens.",
        statusLabel: "Ready to shape",
      },
      {
        id: "shape",
        stepLabel: "Step 02",
        title: "Shape the details",
        description:
          "Daymark asks for audience, offer, tone, and the details a real visitor needs before they take action.",
        previewKicker: "Details captured",
        previewTitle: "Offer, audience, proof",
        previewText:
          "The setup flow turns plain answers into the sections a real visitor needs: services, credibility, location, and next step.",
        previewNote: "The user can edit the direction before preview.",
        statusLabel: "Content mapped",
      },
      {
        id: "preview",
        stepLabel: "Step 03",
        title: "Preview before handoff",
        description:
          "The user sees a working preview path before committing to the final package.",
        previewKicker: "Preview route",
        previewTitle: "Review before handoff",
        previewText:
          "The preview gives the owner a concrete site to inspect before files are prepared for publishing elsewhere.",
        previewNote: "Preview language avoids final-hosting claims.",
        statusLabel: "Preview ready",
      },
      {
        id: "handoff",
        stepLabel: "Step 04",
        title: "Prepare the handoff",
        description:
          "Daymark prepares export-ready files, and you control where the site goes next.",
        previewKicker: "Hosting handoff",
        previewTitle: "Files prepared",
        previewText:
          "Daymark packages the page structure, styles, assets, and handoff notes so the user can choose their hosting path.",
        previewNote: "You control where the site goes next.",
        statusLabel: "Handoff prepared",
      },
    ],
  },
  hostingHandoff: {
    kicker: "Ownership",
    title: "Your website files stay yours.",
    titleLines: ["Your website", "files stay yours."] as const,
    description:
      "You choose where the finished site goes next. Daymark does not host your final website.",
    packageFiles: [
      { name: "index.html", description: "page structure" },
      { name: "styles.css", description: "visual system" },
      { name: "assets/", description: "images and media" },
      { name: "handoff notes", description: "where to publish next" },
    ],
  },
  audienceExamples: {
    kicker: "Built for",
    title: "Common first websites, handled with care.",
    description:
      "Daymark feels approachable without becoming a toy. Each audience gets a practical structure instead of a blank canvas.",
    items: [
      {
        id: "local-service",
        title: "Local service",
        description: "Trust, service area, booking path, and proof.",
      },
      {
        id: "portfolio-studio",
        title: "Portfolio studio",
        description: "Selected work, services, story, and inquiry.",
      },
      {
        id: "local-storefront",
        title: "Local storefront",
        description: "Hours, location, highlights, and updates.",
      },
      {
        id: "single-offer",
        title: "Single offer",
        description: "One promise, a short proof path, and a clear action.",
      },
      {
        id: "personal-brand",
        title: "Personal brand",
        description: "Credibility, links, writing, and contact.",
      },
    ],
  },
  previewNote: {
    title: "Preview note",
    body: "Daymark can show a preview route such as",
    slugPath: "/sites/your-site-slug",
    bodyAfterSlug:
      "while the user reviews the site. That preview is not a promise that Daymark provides final hosting.",
  },
  finalCta: {
    title: "Start from a page shape, then make it yours.",
    body: "Use a guided template, preview the result, and prepare a handoff package for the hosting path you choose.",
    primaryCta: { label: "Create your site", href: "/create-account", icon: "arrow-right" },
    secondaryCta: {
      label: "Explore templates",
      href: "/templates",
      icon: "menu-lines",
    },
  },
} as const;
