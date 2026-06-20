import { CreatePasswordView } from "@/components/auth/views/create-password-view";
import { SIGN_IN_PATH } from "@/lib/auth/auth-routes";
import {
  appendCallbackUrl,
  safeCallbackUrl,
} from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Create a password",
  description: "Create a password for your new Daymark account.",
  pathname: "/sign-in/create-password",
});

type LegacyCreatePasswordPageProps = {
  searchParams: Promise<{
    token?: string | string[];
    callbackUrl?: string | string[];
    email?: string | string[];
  }>;
};

export default async function LegacyCreatePasswordPage({
  searchParams,
}: LegacyCreatePasswordPageProps) {
  const query = await searchParams;
  const token = Array.isArray(query.token) ? query.token[0] : query.token;
  const email = Array.isArray(query.email) ? query.email[0] : query.email;
  const callbackUrl = safeCallbackUrl(query.callbackUrl);

  if (!token) {
    redirect(appendCallbackUrl(SIGN_IN_PATH, callbackUrl));
  }

  return (
    <CreatePasswordView
      token={token}
      email={email}
      callbackUrl={callbackUrl}
      backHref={SIGN_IN_PATH}
      backLabel="Back to sign in"
    />
  );
}
