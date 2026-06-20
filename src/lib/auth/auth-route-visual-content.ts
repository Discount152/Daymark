import type { AuthHelperRailContent, AuthProgressStep } from "@atlasfront/core/components/auth/auth.types";

export type AuthRouteVisualKey =
  | "sign-in"
  | "create-account"
  | "check-email"
  | "create-password"
  | "profile"
  | "password-sign-in"
  | "forgot-password"
  | "reset-password";

type AuthRouteVisualContent = AuthHelperRailContent & {
  showPreview?: boolean;
  progressSteps?: readonly AuthProgressStep[];
  mobileSummary: string;
};

const savedWorkItems = [
  {
    title: "Local service site",
    description: "Draft setup and pages",
    status: "Saved",
  },
  {
    title: "Preview package",
    description: "Review-ready website preview",
    status: "Ready",
  },
  {
    title: "Handoff path",
    description: "Prepared for future export",
    status: "Owned",
  },
] as const;

export const createAccountProgressSteps: readonly AuthProgressStep[] = [
  { label: "Enter email or continue with Google." },
  { label: "Verify ownership of the address." },
  { label: "Create a password and light profile." },
  { label: "Return to where you left off." },
];

export const authRouteVisualContent: Record<
  AuthRouteVisualKey,
  AuthRouteVisualContent
> = {
  "sign-in": {
    kicker: "Saved work",
    title: "Pick up the site work you started.",
    description: "Return to your saved sites, drafts, and previews.",
    mobileSummary:
      "Your sites, drafts, and previews stay saved to your account.",
    workItems: savedWorkItems,
    showPreview: true,
  },
  "create-account": {
    kicker: "Your account",
    title: "Save your website work from the start.",
    description:
      "Create an account to keep your setup, drafts, previews, and handoff files connected to you.",
    mobileSummary:
      "Create an account to save your setup, drafts, and previews.",
    showPreview: true,
    progressSteps: createAccountProgressSteps,
  },
  "check-email": {
    kicker: "Verification",
    title: "We sent a link to your inbox.",
    description:
      "Open the verification link on this device to continue setting up your account.",
    mobileSummary: "Verify your email to keep your account protected.",
    showPreview: false,
  },
  "create-password": {
    kicker: "Account security",
    title: "Set a password you can reuse.",
    description:
      "Choose a strong password to protect your sites, drafts, and previews.",
    mobileSummary: "Use a strong password to protect your saved work.",
    showPreview: false,
  },
  profile: {
    kicker: "Almost there",
    title: "Finish setting up your profile.",
    description:
      "Add your name so Daymark knows who is continuing this website work.",
    mobileSummary:
      "Add a few details before returning to your website setup.",
    showPreview: true,
    workItems: [
      {
        title: "Your destination",
        description: "We saved where you were heading",
        status: "Held",
      },
      {
        title: "Draft workspace",
        description: "Ready after you finish setup",
        status: "Waiting",
      },
    ],
  },
  "password-sign-in": {
    kicker: "Sign in",
    title: "Sign in with the email you used before.",
    description:
      "Enter your password to return to your saved sites, drafts, and previews.",
    mobileSummary: "Sign in to continue to your saved website work.",
    showPreview: true,
    workItems: savedWorkItems.slice(0, 2),
  },
  "forgot-password": {
    kicker: "Account recovery",
    title: "Reset access without losing saved work.",
    description:
      "Enter your email and we will send a reset link if an account exists.",
    mobileSummary:
      "We'll send a reset link if an account exists for that email.",
    showPreview: false,
  },
  "reset-password": {
    kicker: "New password",
    title: "Choose a new password, then sign back in.",
    description:
      "Your new password protects your saved sites, drafts, and previews.",
    mobileSummary: "Choose a new password to protect your saved work.",
    showPreview: false,
  },
};

export function getAuthRouteVisualContent(
  key: AuthRouteVisualKey,
): AuthRouteVisualContent {
  return authRouteVisualContent[key];
}
