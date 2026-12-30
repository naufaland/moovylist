"use client";

import { useActionState, useState } from "react";
import { Lock, Mail } from "lucide-react";
import { resendConfirmation } from "@/modules/auth/actions";
import {
  Field,
  FormAlert,
  SubmitButton,
} from "@/modules/auth/components/fields";
import type { AuthState } from "@/modules/auth/types";
import { TextLink } from "@/components/shared/navigation/TextLink";
import { TextButton } from "@/components/shared/button/TextButton";
import { signIn } from "../actions";

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState<AuthState, FormData>(signIn, {});
  const [resendState, resendAction, resendPending] = useActionState<
    AuthState,
    FormData
  >(resendConfirmation, {});
  const [latest, setLatest] = useState<"signin" | "resend">("signin");

  const alertError = latest === "resend" ? resendState.error : state.error;
  const alertMessage = latest === "resend" ? resendState.message : undefined;

  return (
    <form
      action={(formData) => {
        setLatest("signin");
        action(formData);
      }}
      className="flex flex-col gap-6"
    >
      <input type="hidden" name="next" value={next} />
      <FormAlert error={alertError} message={alertMessage} />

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
        <div className="flex justify-end">
          <TextLink href="/reset-password">Forgot Password?</TextLink>
        </div>
      </div>

      {state.needsConfirmation ? (
        <div className="-mt-2 text-center">
          <TextButton
            variant="primary"
            type="submit"
            formAction={(formData) => {
              setLatest("resend");
              resendAction(formData);
            }}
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
