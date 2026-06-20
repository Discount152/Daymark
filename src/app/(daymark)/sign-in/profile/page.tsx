import { auth } from "@/auth";
import { ProfileSetupView } from "@/components/auth/views/profile-setup-view";
import { SIGN_IN_PATH } from "@/lib/auth/auth-routes";
import { appendCallbackUrl, safeCallbackUrl } from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Set up your profile",
  description: "Tell Daymark a little about you before entering the app.",
  pathname: "/sign-in/profile",
});

type LegacyProfileSetupPageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
};

export default async function LegacyProfileSetupPage({
  searchParams,
}: LegacyProfileSetupPageProps) {
  const query = await searchParams;
  const callbackUrl = safeCallbackUrl(query.callbackUrl);
  const session = await auth();

  if (!session?.user?.id) {
    redirect(appendCallbackUrl(SIGN_IN_PATH, callbackUrl));
  }

  return (
    <ProfileSetupView
      callbackUrl={callbackUrl}
      defaultName={session.user.name ?? ""}
    />
  );
}
