import { AuthRouteLayout } from "@/components/auth/auth-route-layout";
import { ProfileSetupForm } from "@/components/auth/profile-setup-form";

type ProfileSetupViewProps = {
  callbackUrl: string;
  defaultName: string;
};

export function ProfileSetupView({
  callbackUrl,
  defaultName,
}: ProfileSetupViewProps) {
  return (
    <AuthRouteLayout
      routeKey="profile"
      title="Set up your profile"
      description="We’ll bring you back to where you left off."
    >
      <ProfileSetupForm callbackUrl={callbackUrl} defaultName={defaultName} />
    </AuthRouteLayout>
  );
}
