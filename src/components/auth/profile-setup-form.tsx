"use client";

import { useActionState } from "react";
import { Button } from "@atlasfront/core/components/ui/button";
import { FormMessage } from "@atlasfront/core/components/ui/form-message";
import { Input } from "@atlasfront/core/components/ui/input";
import { Label } from "@atlasfront/core/components/ui/label";
import {
  submitProfileSetup,
  type EmailAuthActionState,
} from "@/app/actions/email-auth";

const initialState: EmailAuthActionState = {};

type ProfileSetupFormProps = {
  callbackUrl: string;
  defaultName?: string;
};

export function ProfileSetupForm({
  callbackUrl,
  defaultName = "",
}: ProfileSetupFormProps) {
  const [state, formAction, pending] = useActionState(
    submitProfileSetup,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state.error ? (
        <FormMessage tone="error">{state.error}</FormMessage>
      ) : null}

      <div>
        <Label htmlFor="displayName">Your name</Label>
        <Input
          id="displayName"
          name="displayName"
          defaultValue={defaultName}
          autoComplete="name"
          required
        />
      </div>

      <div>
        <Label htmlFor="workspaceName">Workspace or business name (optional)</Label>
        <Input
          id="workspaceName"
          name="workspaceName"
          autoComplete="organization"
        />
      </div>

      <div>
        <Label htmlFor="roleIntent">What are you building? (optional)</Label>
        <Input
          id="roleIntent"
          name="roleIntent"
          placeholder="Local service site, portfolio, etc."
        />
      </div>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Saving…" : "Set up your profile"}
      </Button>
    </form>
  );
}
