"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@atlasfront/core/components/ui/button";
import { appendCallbackUrl } from "@/lib/auth/safe-callback-url";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";
import {
  submitPasswordSignIn,
  type EmailAuthActionState,
} from "@/app/actions/email-auth";

const initialState: EmailAuthActionState = {};

type PasswordSignInFormProps = {
  email: string;
  callbackUrl: string;
};

export function PasswordSignInForm({
  email,
  callbackUrl,
}: PasswordSignInFormProps) {
  const [state, formAction, pending] = useActionState(
    submitPasswordSignIn,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="email" value={email} />
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state.error ? (
        <FormMessage tone="error">{state.error}</FormMessage>
      ) : null}

      <div>
        <Label htmlFor="email-display">Email</Label>
        <Input id="email-display" value={email} readOnly disabled />
      </div>

      <div>
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="password">Password</Label>
          <Link
            href={appendCallbackUrl(
              `/forgot-password?email=${encodeURIComponent(email)}`,
              callbackUrl,
            )}
            className="text-xs text-foreground underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
