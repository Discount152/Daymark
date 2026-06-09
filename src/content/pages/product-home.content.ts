/** Daymark product marketing homepage — customer-facing copy (Sprint 3, repaired Sprint 6). */
export const productHomeContent = {
  hero: {
    eyebrow: "Self-service website builder",
    title: "Build a website you can edit, save, and publish with confidence.",
    description:
      "Daymark helps small businesses create a professional site, update content in a visual editor, publish a snapshot, and view it on a Daymark public route—without developer jargon or fake launch promises.",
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
        body: "Publishing creates a snapshot of your saved content. Review it in private owner preview, then open your Daymark public route when you are ready to share.",
      },
      {
        title: "Room to grow",
        body: "Start with essential editing and Daymark-hosted public routes today. Templates, custom domains, and pricing plans will arrive as the product matures.",
      },
    ],
  },
  howItWorks: {
    title: "How it works",
    description: "The current Daymark workflow—from first sign-in through your public route.",
    steps: [
      { title: "Sign in", body: "Use Google sign-in to open your workspace." },
      { title: "Create a site", body: "Daymark seeds your first site and pages automatically." },
      { title: "Edit content", body: "Update headlines and page content in the visual editor." },
      { title: "Save your draft", body: "Changes stay private until you save." },
      { title: "Publish a snapshot", body: "Publishing freezes a version you can preview—separate from everyday editing." },
      { title: "Private preview", body: "Review the published snapshot in an owner-only preview." },
      {
        title: "Daymark public route",
        body: "After publishing, visitors can view your site at /sites/your-slug on Daymark. Custom domains are not available yet.",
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
      "Daymark public route at /sites/your-slug for published sites",
    ],
  },
  publishNote: {
    title: "Publish snapshot on Daymark",
    body: "When you publish, Daymark stores an immutable snapshot of your saved content and opens a Daymark public route at /sites/your-slug. Use private preview to check your work first. This is not a custom domain or full launch platform yet.",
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
    title: "Daymark public route",
    body: "Published sites are available at /sites/your-site-slug for visitors on Daymark. Custom domains and advanced sharing are not available yet—Daymark will not overclaim what is shipped.",
  },
  finalCta: {
    title: "Ready to try Daymark?",
    body: "Sign in with Google to create your first site. No separate signup flow—just honest access to what works today.",
    primaryCta: { label: "Start building", href: "/sign-in" },
    secondaryCta: { label: "See how it works", href: "#how-it-works" },
  },
} as const;
