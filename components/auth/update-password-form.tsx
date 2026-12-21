"use client";

import { useActionState } from "react";
import { updatePassword } from "@/app/(auth)/actions";
import type { AuthState } from "@/lib/auth/types";
import { Field, FormAlert, SubmitButton } from "./fields";

export function UpdatePasswordForm() {
  const [state, action] = useActionState<AuthState, FormData>(
    updatePassword,
    {},
  );
  return (
    <form action={action} className="flex flex-col gap-4">
      <FormAlert error={state.error} />
      <Field
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        errors={state.fieldErrors?.password}
      />
      <Field
        label="Confirm new password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        errors={state.fieldErrors?.confirmPassword}
      />
      <SubmitButton>Update password</SubmitButton>
    </form>
  );
}
