import type { ReactNode } from "react";

import { AuthFormCard } from "@atlasfront/core/components/auth/auth-form-card";
import { AuthHelperRail } from "@atlasfront/core/components/auth/auth-helper-rail";
import { AuthSplitShell } from "@atlasfront/core/components/auth/auth-split-shell";
import type { AuthRouteSwitchLink } from "@atlasfront/core/components/auth/auth.types";

import { siteConfig } from "@/config/site.config";
import {
  getAuthRouteVisualContent,
  type AuthRouteVisualKey,
} from "@/lib/auth/auth-route-visual-content";

type AuthRouteLayoutProps = {
  routeKey: AuthRouteVisualKey;
  title: string;
  description?: string;
  routeSwitch?: AuthRouteSwitchLink;
  footer?: ReactNode;
  children: ReactNode;
};

export function AuthRouteLayout({
  routeKey,
  title,
  description,
  routeSwitch,
  footer,
  children,
}: AuthRouteLayoutProps) {
  const helper = getAuthRouteVisualContent(routeKey);

  return (
    <AuthSplitShell
      siteName={siteConfig.name}
      brandHref="/"
      routeSwitch={routeSwitch}
      helperMobileSummary={helper.mobileSummary}
      form={
        <AuthFormCard title={title} description={description}>
          {children}
        </AuthFormCard>
      }
      helper={
        <AuthHelperRail
          kicker={helper.kicker}
          title={helper.title}
          description={helper.description}
          workItems={helper.workItems}
          footnote={helper.footnote}
          showPreview={helper.showPreview ?? true}
          progressSteps={helper.progressSteps}
        />
      }
      footer={footer}
    />
  );
}
