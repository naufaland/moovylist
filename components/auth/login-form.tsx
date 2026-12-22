"use client";

import { useActionState } from "react";
import { Lock, Mail } from "lucide-react";
import { resendConfirmation, signIn } from "@/app/(auth)/actions";
import type { AuthState } from "@/lib/auth/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { TextLink } from "@/components/ui/text-link";
import { TextButton } from "@/components/ui/text-button";
import { Field, FormAlert, SubmitButton } from "./fields";

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState<AuthState, FormData>(signIn, {});
  const [resendState, resendAction, resendPending] = useActionState<
    AuthState,
    FormData
  >(resendConfirmation, {});

  return (
    <form action={action} className="flex flex-col gap-6">
      <input type="hidden" name="next" value={next} />
      <FormAlert
        error={resendState.error ?? state.error}
        message={resendState.message}
      />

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
          placeholder="Input your password"
          autoComplete="current-password"
          icon={<Lock />}
          errors={state.fieldErrors?.password}
        />
      </div>

      <div className="flex flex-col gap-3">
        <SubmitButton>Sign in</SubmitButton>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Checkbox
              id="remember"
              name="remember"
              className="size-[18px] rounded-[4px] border-input bg-input-background dark:bg-input-background"
            />
            <Label
              htmlFor="remember"
              className="text-sm font-semibold text-link"
            >
              Remember me
            </Label>
          </div>
          <TextLink href="/reset-password">Forgot Password?</TextLink>
        </div>
      </div>

      {state.needsConfirmation ? (
        <div className="-mt-2 text-center">
          <TextButton
            type="submit"
            formAction={resendAction}
            formNoValidate
            disabled={resendPending}
            underline
          >
            {resendPending ? "Sending…" : "Resend confirmation email"}
          </TextButton>
        </div>
      ) : null}

      <p className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
        New to Moovylist?
        <TextLink href="/register" underline>
          Create Account
        </TextLink>
      </p>
    </form>
  );
}
