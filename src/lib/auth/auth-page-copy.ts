import {
  CREATE_ACCOUNT_PATH,
  SIGN_IN_PATH,
} from "@/lib/auth/auth-routes";

export const signInPageCopy = {
  title: "Sign in to Daymark",
  description: "Continue to your saved sites, drafts, and previews.",
  createAccountLink: {
    label: "New to Daymark? Create an account.",
    href: CREATE_ACCOUNT_PATH,
  },
  forgotPasswordLabel: "Forgot password?",
} as const;

export const createAccountPageCopy = {
  title: "Create your Daymark account",
  description:
    "Save your website setup, drafts, previews, and handoff files.",
  signInLink: {
    label: "Already have an account? Sign in.",
    href: SIGN_IN_PATH,
  },
} as const;
