"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Lock, Mail } from "lucide-react";
import { signUp } from "@/app/(auth)/actions";
import type { AuthState } from "@/lib/auth/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { TextLink } from "@/components/ui/text-link";
import { Field, FormAlert, SubmitButton } from "./fields";

export function RegisterForm() {
  const [state, action] = useActionState<AuthState, FormData>(signUp, {});

  return (
    <form action={action} className="flex flex-col gap-6">
      <FormAlert error={state.error} message={state.message} />

      <div className="flex flex-col gap-4">
        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          icon={<Mail />}
          defaultValue={state.values?.email}
          errors={state.fieldErrors?.email}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          placeholder="Create a password"
          autoComplete="new-password"
          icon={<Lock />}
          hint="Use at least 8 characters."
          errors={state.fieldErrors?.password}
        />
        <Field
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          icon={<Lock />}
          errors={state.fieldErrors?.confirmPassword}
        />

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <Checkbox
              id="terms"
              name="terms"
              required
              className="size-[18px] rounded-[4px] border-input bg-input-background dark:bg-input-background"
            />
            <Label
              htmlFor="terms"
              className="block text-sm font-normal leading-[21px] text-primary"
            >
              I agree to the{" "}
              <Link
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Terms of Service
              </Link>
              ...
              <Link
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </Label>
          </div>
          {state.fieldErrors?.terms ? (
            <p className="text-xs tracking-[0.4px] text-destructive">
              {state.fieldErrors.terms[0]}
            </p>
          ) : null}
        </div>
      </div>

      <SubmitButton>Create account</SubmitButton>

      <p className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
        Already have an account?
        <TextLink href="/login" underline>
          Sign in
        </TextLink>
      </p>
    </form>
  );
}
