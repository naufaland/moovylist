"use client";

import { useActionState } from "react";
import { createProfile } from "@/app/(auth)/create-profile/actions";
import type { ProfileState } from "@/lib/auth/types";
import { GenderField } from "./gender-field";
import { DateField } from "./date-field";
import { Field, FormAlert, SubmitButton } from "./fields";

export function CreateProfileForm({
  maxDate,
  next,
}: {
  maxDate: string;
  next: string;
}) {
  const [state, action] = useActionState<ProfileState, FormData>(
    createProfile,
    {},
  );

  return (
    <form action={action} className="flex flex-col gap-6">
      <input type="hidden" name="next" value={next} />
      <FormAlert error={state.error} />

      <Field
        label="Username"
        name="username"
        placeholder="Enter your username"
        autoComplete="username"
        defaultValue={state.values?.username}
        errors={state.fieldErrors?.username}
      />
      <Field
        label="Name"
        name="name"
        placeholder="What should we call you?"
        autoComplete="name"
        defaultValue={state.values?.name}
        errors={state.fieldErrors?.name}
        maxLength={50}
      />
      <DateField
        label="Date of Birth"
        name="birthDate"
        max={maxDate}
        defaultValue={state.values?.birthDate}
        hint="Enter your date of birth or choose it from the calendar."
        errors={state.fieldErrors?.birthDate}
      />

      <GenderField name="gender" defaultValue={state.values?.gender} />

      <SubmitButton>Let’s get started</SubmitButton>
    </form>
  );
}
