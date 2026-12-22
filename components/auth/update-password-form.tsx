"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { updatePassword } from "@/app/(auth)/actions";
import type { AuthState } from "@/lib/auth/types";

const initial: AuthState = {};

function PasswordField({
  id,
  label,
  placeholder,
  hint,
  error,
}: {
  id: string;
  label: string;
  placeholder: string;
  hint?: string;
  error?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-foreground">
        {label}
      </label>
      <div className="flex h-10 items-center gap-2 rounded-control border border-input bg-input-background px-3">
        <KeyRound className="size-4 text-muted-foreground" aria-hidden />
        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          autoComplete="new-password"
          placeholder={placeholder}
          aria-invalid={!!error}
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="text-muted-foreground"
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error ? (
        <p className="text-xs text-destructive">{error}</p>
      ) : hint ? (
        <p className="text-[11px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

export function UpdatePasswordForm() {
  const [state, action, pending] = useActionState(updatePassword, initial);

  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <PasswordField
        id="password"
        label="New password"
        placeholder="Enter a new password"
        hint="Use at least 8 characters."
        error={state.fieldErrors?.password?.[0]}
      />
      <PasswordField
        id="confirmPassword"
        label="Confirm new password"
        placeholder="Re-enter your new password"
        error={state.fieldErrors?.confirmPassword?.[0]}
      />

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
        {pending ? "Saving…" : "Save new password"}
      </button>

      <Link href="/login" className="text-center text-xs text-link underline">
        Back to sign in
      </Link>
    </form>
  );
}
