import { CreatePasswordView } from "@/components/auth/views/create-password-view";
import { CREATE_ACCOUNT_PATH } from "@/lib/auth/auth-routes";
import { safeCallbackUrl, appendCallbackUrl } from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Create a password",
  description: "Create a password for your new Daymark account.",
  pathname: "/create-account/create-password",
});

type CreateAccountCreatePasswordPageProps = {
  searchParams: Promise<{
    token?: string | string[];
    callbackUrl?: string | string[];
    email?: string | string[];
  }>;
};

export default async function CreateAccountCreatePasswordPage({
  searchParams,
}: CreateAccountCreatePasswordPageProps) {
  const query = await searchParams;
  const token = Array.isArray(query.token) ? query.token[0] : query.token;
  const email = Array.isArray(query.email) ? query.email[0] : query.email;
  const callbackUrl = safeCallbackUrl(query.callbackUrl);

  if (!token) {
    redirect(appendCallbackUrl(CREATE_ACCOUNT_PATH, callbackUrl));
  }

  return (
    <CreatePasswordView
      token={token}
      email={email}
      callbackUrl={callbackUrl}
      backHref={CREATE_ACCOUNT_PATH}
      backLabel="Back to create account"
    />
  );
}
