"use client";

import { useActionState } from "react";
import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";
import {
  submitCreatePassword,
  type EmailAuthActionState,
} from "@/app/actions/email-auth";
import { PasswordRequirementsChecklist } from "@atlasfront/core/components/auth/password-requirements-checklist";
import { PASSWORD_REQUIREMENTS } from "@/lib/auth/password-policy";

const initialState: EmailAuthActionState = {};
const passwordRequirementsId = "password-requirements";

type CreatePasswordFormProps = {
  token: string;
  callbackUrl: string;
};

export function CreatePasswordForm({
  token,
  callbackUrl,
}: CreatePasswordFormProps) {
  const [state, formAction, pending] = useActionState(
    submitCreatePassword,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state.error ? (
        <FormMessage tone="error">{state.error}</FormMessage>
      ) : null}

      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          aria-describedby={passwordRequirementsId}
        />
        <div className="mt-2">
          <PasswordRequirementsChecklist
            id={passwordRequirementsId}
            items={PASSWORD_REQUIREMENTS}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Saving…" : "Create a password"}
      </Button>
    </form>
  );
}
