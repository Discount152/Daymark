"use client";

import { useActionState } from "react";
import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";
import {
  submitEmailForCreateAccount,
  type EmailAuthActionState,
} from "@/app/actions/email-auth";

const initialState: EmailAuthActionState = {};

type EmailCreateAccountFormProps = {
  callbackUrl: string;
};

export function EmailCreateAccountForm({
  callbackUrl,
}: EmailCreateAccountFormProps) {
  const [state, formAction, pending] = useActionState(
    submitEmailForCreateAccount,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state.error ? (
        <FormMessage tone="error">{state.error}</FormMessage>
      ) : null}

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
        />
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Continuing…" : "Continue with email"}
      </Button>
    </form>
  );
}
