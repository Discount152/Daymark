import { siteConfig } from "@/config/site.config";

export const defaultSeoConfig = {
  defaultTitle: siteConfig.name,
  defaultDescription: siteConfig.description,
  titleTemplate: `%s | ${siteConfig.name}`,
  locale: "en_US",
  twitterHandle: "@example",
} as const;
