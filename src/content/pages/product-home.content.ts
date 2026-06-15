/**
 * Daymark product marketing homepage — approved Open Design direction
 * (homepage-product-marketing-visual-system-2026-06-15).
 *
 * Composed with AtlasFront product-marketing sections; copy stays in Daymark.
 */

export const productHomeContent = {
  hero: {
    eyebrow: "Website builder for owner-led businesses",
    title: "Build your website. Keep the code.",
    description:
      "Daymark helps freelancers, small businesses, and beginners create a polished site, preview it safely, then prepare an export-ready handoff for the host they choose.",
    primaryCta: {
      label: "Create your site",
      href: "/sign-in",
      icon: "arrow-right",
    },
    secondaryCta: {
      label: "Explore templates",
      href: "/templates",
      icon: "menu-lines",
    },
    proofPills: [
      "Guided setup",
      "Site preview first",
      "No hosting lock-in",
    ],
  },
  templates: {
    kicker: "Start from an outcome",
    title: "Refined starting points—not lock-in.",
    description:
      "Each shape below is a strong first draft from the get-started wizard. Pick the closest fit on the templates page, then customize sections and copy after setup.",
    items: [
      {
        id: "portfolio-studio",
        title: "Portfolio / studio",
        description: "Show work, packages, and booking steps.",
      },
      {
        id: "local-service",
        title: "Local service site",
        description: "Lead with trust, services, and contact.",
      },
      {
        id: "local-storefront",
        title: "Local storefront",
        description: "Show products, hours, pickup details, and contact.",
      },
      {
        id: "product-offer",
        title: "Product / simple offer",
        description: "Explain one offer, proof, pricing, and next steps.",
      },
      {
        id: "personal-brand",
        title: "Personal brand",
        description: "Lead with voice, credibility, offers, and contact.",
      },
    ],
  },
  guidedFlow: {
    kicker: "Simple path",
    title: "A guided route from idea to handoff.",
    description:
      "Daymark guides the site creation process, then prepares files for you to host elsewhere. Preview before handoff—not final hosting on Daymark.",
    steps: [
      {
        id: "start",
        stepLabel: "Step 01",
        title: "Choose a starting point",
        description:
          "Pick the kind of site you need, with enough structure to avoid a blank page.",
        previewTitle: "Start with the right shape.",
        previewText:
          "Site creation is a simple guided path, not a technical setup process. That helps beginners trust the product faster.",
        previewNote:
          "Suggested homepage feeling: polished, confident, and easy to begin.",
        statusLabel: "Ready to shape",
      },
      {
        id: "shape",
        stepLabel: "Step 02",
        title: "Shape the page visually",
        description:
          "Adjust sections, copy, colors, and layout with clear guidance instead of code-first tools.",
        previewTitle: "Make it feel like their business.",
        previewText:
          "Change copy, sections, style, and layout without becoming a web developer first.",
        previewNote:
          "Keep this broad on the homepage; detailed controls live in the editor.",
        statusLabel: "Customizing",
      },
      {
        id: "preview",
        stepLabel: "Step 03",
        title: "Preview before handoff",
        description:
          "Review the export-ready version inside Daymark before taking it to a hosting provider.",
        previewTitle: "Preview the export-ready version.",
        previewText:
          "A clear preview step gives a safety net: review what you are taking to your host before any handoff.",
        previewNote: "Use preview language, not hosted-on-Daymark language.",
        statusLabel: "Preview ready",
      },
      {
        id: "handoff",
        stepLabel: "Step 04",
        title: "Prepare hosting handoff",
        description:
          "Prepare website files and hosting notes for review. Full export package generation is planned—not live product behavior yet.",
        previewTitle: "Prepare the hosting handoff.",
        previewText:
          "Ownership is the benefit: Daymark prepares the handoff, and you control where the site goes next.",
        previewNote:
          "Export-ready language is honest today; automated export packages are future-facing.",
        statusLabel: "Handoff prepared",
      },
    ],
  },
  hostingHandoff: {
    kicker: "Built here, hosted elsewhere",
    title: "Your website files are yours.",
    description:
      "Daymark helps you build, edit, preview, and prepare an export-ready snapshot. You choose where the finished site goes next. Daymark does not host your final website.",
    packageFiles: [
      { name: "index.html", description: "Page structure" },
      { name: "styles.css", description: "Visual styling" },
      { name: "script.js", description: "Light interactions" },
      { name: "README.txt", description: "Hosting handoff notes" },
    ],
  },
  previewNote: {
    title: "Site preview inside Daymark",
    body: "After you publish a snapshot, preview your site at",
    slugPath: "/sites/your-site-slug",
    bodyAfterSlug:
      "inside Daymark. That route is for preview and export verification, not your final hosted website.",
  },
  finalCta: {
    kicker: "Ready when you are",
    title: "Ready to create your site?",
    body: "Sign in with Google and walk through the get-started wizard to create your first editable draft.",
    primaryCta: { label: "Create your site", href: "/sign-in", icon: "arrow-right" },
    secondaryCta: {
      label: "Explore templates",
      href: "/templates",
      icon: "menu-lines",
    },
  },
} as const;
