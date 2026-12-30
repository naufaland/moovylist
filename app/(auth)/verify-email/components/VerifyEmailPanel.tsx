"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { resendConfirmation } from "@/modules/auth/actions";
import { FormAlert } from "@/modules/auth/components/fields";
import type { AuthState } from "@/modules/auth/types";
import { TextButton } from "@/components/shared/button/TextButton";
import { TextLink } from "@/components/shared/navigation/TextLink";

const COOLDOWN_SECONDS = 60;

export function VerifyEmailPanel({ email }: { email: string }) {
  const [seconds, setSeconds] = useState(COOLDOWN_SECONDS);

  const [state, action, pending] = useActionState<AuthState, FormData>(
    async (prev, formData) => {
      const result = await resendConfirmation(prev, formData);
      if (result.message) setSeconds(COOLDOWN_SECONDS);
      return result;
    },
    {},
  );

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  return (
    <div className="flex flex-col gap-6">
      <FormAlert error={state.error} message={state.message} />

      <Link
        href="/login"
        className="inline-flex h-12.5 w-full items-center justify-center rounded-control bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
      >
        Continue to sign in
      </Link>

      <form
        action={action}
        className="flex flex-col items-center gap-1 text-center"
      >
        <input type="hidden" name="email" value={email} />
        <p className="text-xs leading-5 text-muted-foreground">
          Didn’t receive the email? Check your spam folder or request a new one.
        </p>
        <div className="flex items-center justify-center gap-1">
          <TextButton
            variant="primary"
            type="submit"
            underline
            disabled={seconds > 0 || pending}
            className="text-xs"
          >
            {pending ? "Sending…" : "Resend email"}
          </TextButton>
          {seconds > 0 ? (
            <>
              <span aria-hidden className="text-xs text-muted-foreground">
                ·
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">
                {seconds}s
              </span>
            </>
          ) : null}
        </div>
      </form>

      <div className="text-center">
        <TextLink href="/register" underline>
          Use a different email
        </TextLink>
      </div>
    </div>
  );
}
