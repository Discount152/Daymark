"use client";

import { SiteFooter } from "@atlasfront/core/components/layout/site-footer";
import { SiteHeader } from "@atlasfront/core/components/layout/site-header";
import { ProductMarketingHeader } from "@atlasfront/core/components/layout/product-marketing-header";
import { usePathname } from "next/navigation";
import {
  footerExploreLinks,
  footerLegalLinks,
} from "@/config/footer.config";
import { navigationItems } from "@/config/navigation.config";
import {
  productMarketingHeaderCta,
  productMarketingNavGroups,
} from "@/config/product-marketing-shell.config";
import { siteConfig } from "@/config/site.config";

type DaymarkProductShellProps = {
  children: React.ReactNode;
};

/** Daymark product marketing + signed-in app chrome — not used on tenant site preview routes. */
export function DaymarkProductShell({ children }: DaymarkProductShellProps) {
  const pathname = usePathname();
  const isProductMarketingSurface =
    pathname === "/" || pathname === "/templates";

  return (
    <>
      {isProductMarketingSurface ? (
        <ProductMarketingHeader
          siteName={siteConfig.name}
          navGroups={productMarketingNavGroups}
          primaryCta={productMarketingHeaderCta}
          signInHref="/sign-in"
          appearance="detached-transparent"
        />
      ) : (
        <SiteHeader
          siteName={siteConfig.name}
          navigationItems={navigationItems}
        />
      )}
      <main className="flex-1">{children}</main>
      <SiteFooter
        siteName={siteConfig.name}
        legalName={siteConfig.business.legalName}
        email={siteConfig.business.email}
        copyrightYear={siteConfig.copyrightYear}
        footerExploreLinks={footerExploreLinks}
        footerLegalLinks={footerLegalLinks}
      />
    </>
  );
}
