"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Mail } from "lucide-react";
import { requestPasswordReset } from "@/app/(auth)/actions";
import type { AuthState } from "@/lib/auth/types";
import { TextLink } from "../ui/text-link";

const initial: AuthState = {};

export function ResetRequestForm() {
  const [state, action, pending] = useActionState(
    requestPasswordReset,
    initial,
  );

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="email"
          className="text-xs font-semibold text-foreground"
        >
          Email address
        </label>
        <div className="flex h-10 items-center gap-2 rounded-control border border-input bg-input-background px-3">
          <Mail className="size-4 text-muted-foreground" aria-hidden />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={state.values?.email}
            aria-invalid={!!state.fieldErrors?.email}
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        {state.fieldErrors?.email ? (
          <p className="text-xs text-destructive">
            {state.fieldErrors.email[0]}
          </p>
        ) : (
          <p className="text-[11px] text-muted-foreground">
            If an account exists for this email, instructions will be sent.
          </p>
        )}
      </div>

      {state.message && (
        <p role="status" className="text-xs text-primary">
          {state.message}
        </p>
      )}
      {state.error && (
        <p role="alert" className="text-xs text-destructive">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="h-10 rounded-control bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send reset link"}
      </button>

      <TextLink href="/login" underline className="text-center text-xs">
        Back to sign in
      </TextLink>
    </form>
  );
}
