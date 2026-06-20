"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";
import {
  submitForgotPassword,
  type EmailAuthActionState,
} from "@/app/actions/email-auth";

const initialState: EmailAuthActionState = {};

type ForgotPasswordFormProps = {
  callbackUrl: string;
  defaultEmail?: string;
};

export function ForgotPasswordForm({
  callbackUrl,
  defaultEmail = "",
}: ForgotPasswordFormProps) {
  const [state, formAction, pending] = useActionState(
    submitForgotPassword,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state.message ? (
        <FormMessage>{state.message}</FormMessage>
      ) : null}

      {state.devResetLink ? (
        <div className="rounded-md border border-border bg-surface-muted p-3 text-left">
          <p className="text-xs font-medium text-foreground">
            Local development — reset link
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            No email provider is configured, so the link appears here instead of
            your inbox.
          </p>
          <Link
            href={state.devResetLink}
            className="mt-2 block break-all text-sm text-foreground underline-offset-4 hover:underline"
          >
            {state.devResetLink}
          </Link>
        </div>
      ) : null}
      {state.error ? (
        <FormMessage tone="error">{state.error}</FormMessage>
      ) : null}

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={defaultEmail}
          autoComplete="email"
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Sending…" : "Send reset link"}
      </Button>
    </form>
  );
}
