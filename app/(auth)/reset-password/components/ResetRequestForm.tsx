"use client";

import { useActionState } from "react";
import { Mail } from "lucide-react";
import {
  Field,
  FormAlert,
  SubmitButton,
} from "@/modules/auth/components/fields";
import type { AuthState } from "@/modules/auth/types";
import { TextLink } from "@/components/shared/navigation/TextLink";
import { requestPasswordReset } from "../actions";

export function ResetRequestForm({ expired }: { expired: boolean }) {
  const [state, action] = useActionState<AuthState, FormData>(
    requestPasswordReset,
    expired
      ? { error: "Your session has expired. Request a new reset link." }
      : {},
  );

  return (
    <form action={action} className="flex flex-col gap-6">
      <FormAlert error={state.error} message={state.message} />

      <Field
        label="Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        icon={<Mail />}
        defaultValue={state.values?.email}
        hint="If an account exists for this email, instructions will be sent."
        errors={state.fieldErrors?.email}
      />

      <SubmitButton>Send reset link</SubmitButton>

      <TextLink href="/login" underline className="text-center">
        Back to sign in
      </TextLink>
    </form>
  );
}
