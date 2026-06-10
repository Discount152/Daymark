/** Daymark product marketing homepage — customer-facing copy (Sprint 3; wizard refresh 2026-06). */

export const productHomeContent = {
  hero: {
    eyebrow: "Self-service website builder",
    title: "Build a website you can edit, save, and preview with confidence.",
    description:
      "Daymark walks you through a short get-started flow, generates an honest first draft, and gives you a visual editor to refine it—without developer jargon or fake hosting promises.",
    primaryCta: { label: "Start building", href: "/sign-in" },
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
  },
  value: {
    title: "Made for owners, not engineers",
    items: [
      {
        title: "Guided setup",
        body: "Answer plain-language questions about your business. Daymark recommends a starting structure and builds a draft homepage you can edit right away.",
      },
      {
        title: "Honest publishing",
        body: "Publishing creates an export-ready snapshot of your saved content. Review it in private owner preview, then open site preview inside Daymark.",
      },
      {
        title: "Room to grow",
        body: "Export packages and custom domains are still on the way. Today you get editing, snapshots, and in-Daymark preview at /sites/your-slug.",
      },
    ],
  },
  howItWorks: {
    title: "How it works",
    description:
      "The current Daymark workflow—from sign-in through the get-started wizard, editor, and in-Daymark site preview.",
    steps: [
      { title: "Sign in", body: "Use Google sign-in to open your workspace at /app." },
      {
        title: "Get started",
        body: "The wizard asks what you are making, what visitors should do, and a few follow-up questions for your business type. You review everything before Daymark creates your draft.",
      },
      {
        title: "Edit content",
        body: "Update headlines, questions, and calls to action in the visual editor. Use Redo setup anytime to regenerate your homepage draft from new answers.",
      },
      { title: "Save your draft", body: "Changes stay private until you save." },
      {
        title: "Publish a snapshot",
        body: "Publishing freezes an export-ready version of your saved content—separate from everyday editing.",
      },
      {
        title: "Private preview",
        body: "Review the published snapshot in an owner-only preview before sharing.",
      },
      {
        title: "Site preview",
        body: "After publishing, preview your site inside Daymark at /sites/your-slug. This is not your final hosted website—export and host elsewhere when that is available.",
      },
    ],
  },
  capabilities: {
    title: "What works today",
    description: "Real product features you can use after signing in.",
    items: [
      "Google sign-in and a personal site list with draft / published status",
      "Get-started wizard with structure recommendations and branch questions",
      "Create, duplicate, or delete sites from Manage sites on /app",
      "Visual editor with save draft and unsaved-change protection",
      "Redo setup to replace your homepage draft without losing your site slug",
      "Publish snapshot with validation feedback",
      "Private owner preview and in-Daymark site preview at /sites/your-slug",
    ],
  },
  publishNote: {
    title: "Publish snapshot on Daymark",
    body: "When you publish, Daymark stores an immutable export-ready snapshot of your saved content. Use private preview and site preview to check your work. Website export packages and hosting with your chosen provider are coming later.",
  },
  templatesTeaser: {
    title: "Starting structures",
    description:
      "The wizard recommends one of six homepage shapes—service, local, portfolio, product, landing page, or personal brand. Pages under /recipes are AtlasFront layout references for developers, not what the editor seeds today.",
    cards: [
      { title: "Service business", status: "Available in wizard" },
      { title: "Local business", status: "Available in wizard" },
      { title: "Portfolio", status: "Available in wizard" },
      { title: "Product showcase", status: "Available in wizard" },
      { title: "Single-offer page", status: "Available in wizard" },
      { title: "Personal brand", status: "Available in wizard" },
    ],
  },
  publicRoutesNote: {
    title: "Site preview inside Daymark",
    body: "After you publish a snapshot, you can preview your site at /sites/your-site-slug inside Daymark. Daymark does not host your finished website—export and deploy with the provider you choose when that is available.",
  },
  finalCta: {
    title: "Ready to try Daymark?",
    body: "Sign in with Google and walk through the get-started wizard to create your first editable draft. No separate signup flow—just honest access to what works today.",
    primaryCta: { label: "Start building", href: "/sign-in" },
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
  },
} as const;
