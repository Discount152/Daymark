import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@atlasfront/core/components/layout/site-footer";
import { SiteHeader } from "@atlasfront/core/components/layout/site-header";
import {
  footerExploreLinks,
  footerLegalLinks,
} from "@/config/footer.config";
import { navigationItems } from "@/config/navigation.config";
import { siteConfig } from "@/config/site.config";
import { buildRootMetadata } from "@/lib/metadata";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <SiteHeader
          siteName={siteConfig.name}
          navigationItems={navigationItems}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter
          siteName={siteConfig.name}
          legalName={siteConfig.business.legalName}
          email={siteConfig.business.email}
          footerExploreLinks={footerExploreLinks}
          footerLegalLinks={footerLegalLinks}
        />
      </body>
    </html>
  );
}
