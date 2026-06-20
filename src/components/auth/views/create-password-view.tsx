import Link from "next/link";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { CreatePasswordForm } from "@/components/auth/create-password-form";
import { appendCallbackUrl } from "@/lib/auth/safe-callback-url";

type CreatePasswordViewProps = {
  token: string;
  email?: string;
  callbackUrl: string;
  backHref: string;
  backLabel: string;
};

export function CreatePasswordView({
  token,
  email,
  callbackUrl,
  backHref,
  backLabel,
}: CreatePasswordViewProps) {
  return (
    <AuthPageShell
      title="Create a password"
      description={
        email
          ? `Finish setting up ${email}.`
          : "Finish setting up your Daymark account."
      }
    >
      <CreatePasswordForm token={token} callbackUrl={callbackUrl} />

      <p className="text-sm">
        <Link
          href={appendCallbackUrl(backHref, callbackUrl)}
          className="text-muted-foreground underline-offset-4 hover:underline"
        >
          {backLabel}
        </Link>
      </p>
    </AuthPageShell>
  );
}
