import Link from "next/link";

import { InlineSecurityNotice } from "@atlasfront/core/components/auth/inline-security-notice";
import { AuthRouteLayout } from "@/components/auth/auth-route-layout";
import { appendCallbackUrl } from "@/lib/auth/safe-callback-url";

type CheckEmailViewProps = {
  email?: string;
  callbackUrl: string;
  devVerifyLink?: string;
  backHref: string;
  backLabel: string;
};

export function CheckEmailView({
  email,
  callbackUrl,
  devVerifyLink,
  backHref,
  backLabel,
}: CheckEmailViewProps) {
  return (
    <AuthRouteLayout
      routeKey="check-email"
      title="Check your email"
      description="We sent a one-time verification link. Open it on this device to continue."
    >
      <InlineSecurityNotice tone="info">
        Verification protects your account and keeps the saved site work tied to
        the right email.
      </InlineSecurityNotice>

      <p className="text-sm text-muted-foreground">
        {email
          ? `If ${email} is eligible for a new account, you’ll see a message from Daymark shortly.`
          : "If your email is eligible for a new account, you’ll see a message from Daymark shortly."}
      </p>
      <p className="text-sm text-muted-foreground">
        The link expires in 24 hours. We’ll bring you back to where you left off
        after verification.
      </p>

      {devVerifyLink ? (
        <div className="rounded-md border border-border bg-surface-muted p-3 text-left">
          <p className="text-xs font-medium text-foreground">
            Local development — verification link
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            No email provider is configured, so the link appears here instead of
            your inbox.
          </p>
          <Link
            href={devVerifyLink}
            className="mt-2 block break-all text-sm text-foreground underline-offset-4 hover:underline"
          >
            {devVerifyLink}
          </Link>
        </div>
      ) : null}

      <p className="text-sm">
        <Link
          href={appendCallbackUrl(backHref, callbackUrl)}
          className="text-foreground underline-offset-4 hover:underline"
        >
          {backLabel}
        </Link>
      </p>
    </AuthRouteLayout>
  );
}
