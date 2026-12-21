"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset } from "@/app/(auth)/actions";
import type { AuthState } from "@/lib/auth/types";
import { Field, FormAlert, SubmitButton } from "./fields";

export function ResetRequestForm() {
  const [state, action] = useActionState<AuthState, FormData>(
    requestPasswordReset,
    {},
  );
  return (
    <form action={action} className="flex flex-col gap-4">
      <FormAlert error={state.error} message={state.message} />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        errors={state.fieldErrors?.email}
      />
      <SubmitButton>Send reset link</SubmitButton>
      <Link href="/login" className="text-sm underline">
        Back to sign in
      </Link>
    </form>
  );
}
