import Link from "next/link";

import {
  AuthMethodDivider,
  AuthMethodStack,
} from "@atlasfront/core/components/auth/auth-method-stack";

import { EmailCreateAccountForm } from "@/components/auth/email-create-account-form";
import { EmailSignInForm } from "@/components/auth/email-sign-in-form";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { appendCallbackUrl } from "@/lib/auth/safe-callback-url";

type AuthGoogleEmailEntryProps =
  | {
      mode: "sign-in";
      callbackUrl: string;
      createAccountHref: string;
      createAccountLabel: string;
      forgotPasswordHref: string;
      forgotPasswordLabel: string;
    }
  | {
      mode: "create-account";
      callbackUrl: string;
      signInHref: string;
      signInLabel: string;
    };

export function AuthGoogleEmailEntry(props: AuthGoogleEmailEntryProps) {
  const { callbackUrl } = props;

  return (
    <AuthMethodStack>
      <GoogleSignInButton callbackUrl={callbackUrl} />
      <AuthMethodDivider />
      {props.mode === "sign-in" ? (
        <EmailSignInForm callbackUrl={callbackUrl} />
      ) : (
        <EmailCreateAccountForm callbackUrl={callbackUrl} />
      )}
      {props.mode === "sign-in" ? (
        <>
          <p className="text-center text-sm">
            <Link
              href={appendCallbackUrl(props.forgotPasswordHref, callbackUrl)}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {props.forgotPasswordLabel}
            </Link>
          </p>
          <p className="text-center text-sm">
            <Link
              href={appendCallbackUrl(props.createAccountHref, callbackUrl)}
              className="text-foreground underline-offset-4 hover:underline"
            >
              {props.createAccountLabel}
            </Link>
          </p>
        </>
      ) : (
        <p className="text-center text-sm">
          <Link
            href={appendCallbackUrl(props.signInHref, callbackUrl)}
            className="text-foreground underline-offset-4 hover:underline"
          >
            {props.signInLabel}
          </Link>
        </p>
      )}
    </AuthMethodStack>
  );
}
