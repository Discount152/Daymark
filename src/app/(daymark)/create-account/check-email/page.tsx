import { CheckEmailView } from "@/components/auth/views/check-email-view";
import { CREATE_ACCOUNT_PATH } from "@/lib/auth/auth-routes";
import { safeCallbackUrl } from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Check your email",
  description: "Verify your email to continue creating your Daymark account.",
  pathname: "/create-account/check-email",
});

type CreateAccountCheckEmailPageProps = {
  searchParams: Promise<{
    email?: string | string[];
    callbackUrl?: string | string[];
    devVerifyLink?: string | string[];
  }>;
};

function readQueryParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CreateAccountCheckEmailPage({
  searchParams,
}: CreateAccountCheckEmailPageProps) {
  const query = await searchParams;
  const email = readQueryParam(query.email);
  const callbackUrl = safeCallbackUrl(query.callbackUrl);
  const devVerifyLink =
    process.env.NODE_ENV === "development"
      ? readQueryParam(query.devVerifyLink)
      : undefined;

  return (
    <CheckEmailView
      email={email}
      callbackUrl={callbackUrl}
      devVerifyLink={devVerifyLink}
      backHref={CREATE_ACCOUNT_PATH}
      backLabel="Back to create account"
    />
  );
}
