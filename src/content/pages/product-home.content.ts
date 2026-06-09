/** Daymark product marketing homepage — customer-facing copy (Sprint 3, preview reframe Sprint 10). */
export const productHomeContent = {
  hero: {
    eyebrow: "Self-service website builder",
    title: "Build a website you can edit, save, and publish with confidence.",
    description:
      "Daymark helps small businesses create a professional site, update content in a visual editor, publish an export-ready snapshot, and preview it inside Daymark—without developer jargon or fake hosting promises.",
    primaryCta: { label: "Start building", href: "/sign-in" },
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
  },
  value: {
    title: "Made for owners, not engineers",
    items: [
      {
        title: "Plain-language workflow",
        body: "Sign in, create a site, edit your pages, save drafts, and publish when you are ready—each step is labeled clearly.",
      },
      {
        title: "Honest publishing",
        body: "Publishing creates an export-ready snapshot of your saved content. Review it in private owner preview, then open your site preview inside Daymark.",
      },
      {
        title: "Room to grow",
        body: "Start with essential editing and in-Daymark site preview today. Website export packages, templates, and custom domains will arrive as the product matures.",
      },
    ],
  },
  howItWorks: {
    title: "How it works",
    description: "The current Daymark workflow—from first sign-in through site preview and export planning.",
    steps: [
      { title: "Sign in", body: "Use Google sign-in to open your workspace." },
      { title: "Create a site", body: "Daymark seeds your first site and pages automatically." },
      { title: "Edit content", body: "Update headlines and page content in the visual editor." },
      { title: "Save your draft", body: "Changes stay private until you save." },
      { title: "Publish a snapshot", body: "Publishing freezes an export-ready version you can preview—separate from everyday editing." },
      { title: "Private preview", body: "Review the published snapshot in an owner-only preview." },
      {
        title: "Site preview",
        body: "After publishing, preview your site inside Daymark at /sites/your-slug. This is not your final hosted website—export and host elsewhere when ready.",
      },
    ],
  },
  capabilities: {
    title: "What works today",
    description: "Real product features you can use after signing in.",
    items: [
      "Google sign-in and a personal site list",
      "Create a new site from the app dashboard",
      "Visual editor with save draft and unsaved-change protection",
      "Publish snapshot with validation feedback",
      "Private owner preview of the latest published snapshot",
      "In-Daymark site preview at /sites/your-slug after you publish a snapshot",
    ],
  },
  publishNote: {
    title: "Publish snapshot on Daymark",
    body: "When you publish, Daymark stores an immutable export-ready snapshot of your saved content. Use private preview and site preview inside Daymark to check your work. Website export packages and hosting with your chosen provider are coming later.",
  },
  templatesTeaser: {
    title: "Templates & styles",
    description: "Browseable business templates are coming later. For now, Daymark focuses on a reliable edit-and-publish workflow.",
    cards: [
      { title: "Local business", status: "Coming later" },
      { title: "Service business", status: "Coming later" },
      { title: "Portfolio", status: "Coming later" },
    ],
  },
  publicRoutesNote: {
    title: "Site preview inside Daymark",
    body: "After you publish a snapshot, you can preview your site at /sites/your-site-slug inside Daymark. Daymark does not host your finished website—export and deploy with the provider you choose when that is available.",
  },
  finalCta: {
    title: "Ready to try Daymark?",
    body: "Sign in with Google to create your first site. No separate signup flow—just honest access to what works today.",
    primaryCta: { label: "Start building", href: "/sign-in" },
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
  },
} as const;
