"use client";

import { useActionState } from "react";
import { Lock } from "lucide-react";
import {
  Field,
  FormAlert,
  SubmitButton,
} from "@/modules/auth/components/fields";
import type { AuthState } from "@/modules/auth/types";
import { TextLink } from "@/components/shared/navigation/TextLink";
import { updatePassword } from "../actions";

export function UpdatePasswordForm() {
  const [state, action] = useActionState<AuthState, FormData>(
    updatePassword,
    {},
  );

  return (
    <form action={action} className="flex flex-col gap-6">
      <FormAlert error={state.error} message={state.message} />

      <div className="flex flex-col gap-4">
        <Field
          label="New password"
          name="password"
          type="password"
          placeholder="Enter a new password"
          autoComplete="new-password"
          icon={<Lock />}
          hint="Use at least 8 characters."
          errors={state.fieldErrors?.password}
        />
        <Field
          label="Confirm new password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your new password"
          autoComplete="new-password"
          icon={<Lock />}
          errors={state.fieldErrors?.confirmPassword}
        />
      </div>

      <SubmitButton>Save new password</SubmitButton>

      <TextLink href="/" underline className="text-center">
        Back to home
      </TextLink>
    </form>
  );
}
