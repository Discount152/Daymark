export const homeContent = {
  hero: {
    eyebrow: "AtlasFront",
    title: "A modular frontend framework for premium client websites.",
    subtitle:
      "Built for reusable design systems, service-business sites, and future enterprise-scale frontend work.",
  },
  principles: {
    title: "Core principles",
    items: [
      {
        title: "Composable by default",
        body: "Features stay isolated so projects can adopt what they need without carrying dead weight.",
      },
      {
        title: "Content-first workflow",
        body: "TypeScript content modules keep copy structured and ready for future CMS adapters.",
      },
      {
        title: "Semantic theming",
        body: "UI references tokens—not one-off hex values—so brands stay consistent and accessible.",
      },
    ],
  },
  plannedModules: {
    title: "Planned modules",
    description:
      "Service-business building blocks ship incrementally. Sprint 001 establishes the skeleton only.",
  },
  nextSteps: {
    title: "Next steps",
    body: "Wire real routes, expand sections, and layer in modules sprint-by-sprint while keeping Core lean.",
  },
} as const;
