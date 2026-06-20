import { auth } from "@/auth";
import { ProfileSetupView } from "@/components/auth/views/profile-setup-view";
import {
  CREATE_ACCOUNT_PATH,
  CREATE_ACCOUNT_PROFILE_PATH,
} from "@/lib/auth/auth-routes";
import { appendCallbackUrl, safeCallbackUrl } from "@/lib/auth/safe-callback-url";
import { buildPageMetadata } from "@/lib/metadata";
import { redirect } from "next/navigation";

export const metadata = buildPageMetadata({
  title: "Set up your profile",
  description: "Tell Daymark a little about you before entering the app.",
  pathname: CREATE_ACCOUNT_PROFILE_PATH,
});

type CreateAccountProfilePageProps = {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
};

export default async function CreateAccountProfilePage({
  searchParams,
}: CreateAccountProfilePageProps) {
  const query = await searchParams;
  const callbackUrl = safeCallbackUrl(query.callbackUrl);
  const session = await auth();

  if (!session?.user?.id) {
    redirect(appendCallbackUrl(CREATE_ACCOUNT_PATH, callbackUrl));
  }

  return (
    <ProfileSetupView
      callbackUrl={callbackUrl}
      defaultName={session.user.name ?? ""}
    />
  );
}
