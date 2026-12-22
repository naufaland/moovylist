"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { safeNextPath, safePostLoginPath } from "@/lib/auth/safe-next";
import type { AuthState } from "@/lib/auth/types";
import {
  resetRequestSchema,
  signInSchema,
  signUpSchema,
  updatePasswordSchema,
} from "@/lib/validation/auth";
import { getOnboardingPath } from "@/lib/auth/profile";

function str(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

async function getOrigin(): Promise<string> {
  const h = await headers();
  return (
    h.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000"
  );
}

export async function signIn(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const values = { email: str(formData.get("email")) };
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) {
    const needsConfirmation = error?.code === "email_not_confirmed";
    return {
      error: needsConfirmation
        ? "Please confirm your email before signing in."
        : "Invalid email or password.",
      needsConfirmation,
      values,
    };
  }

  const nextPath = safePostLoginPath(str(formData.get("next")));
  const onboardingPath = await getOnboardingPath(
    supabase,
    data.user.id,
    nextPath,
  );

  revalidatePath("/", "layout");
  redirect(onboardingPath ?? nextPath);
}

export async function signUp(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const values = { email: str(formData.get("email")) };
  const parsed = signUpSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    terms: formData.get("terms"),
  });
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const supabase = await createClient();
  const origin = await getOrigin();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { emailRedirectTo: `${origin}/auth/callback` },
  });

  if (error) {
    return {
      error:
        error.code === "weak_password"
          ? "Password is too weak. Try a longer or less common one."
          : error.code === "over_email_send_rate_limit"
            ? "Too many emails sent. Please wait a while and try again."
            : "Could not create the account. Try signing in instead.",
      values,
    };
  }

  if (data.session) {
    revalidatePath("/", "layout");
    redirect("/create-profile");
  }

  redirect(`/verify-email?email=${encodeURIComponent(parsed.data.email)}`);
}

export async function requestPasswordReset(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const values = { email: str(formData.get("email")) };
  const parsed = resetRequestSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const supabase = await createClient();
  const origin = await getOrigin();
  const { error } = await supabase.auth.resetPasswordForEmail(
    parsed.data.email,
    {
      redirectTo: `${origin}/auth/callback?next=/reset-password`,
    },
  );

  if (
    error?.code === "over_email_send_rate_limit" ||
    error?.code === "over_request_rate_limit"
  ) {
    return {
      error: "Too many requests. Please wait a while and try again.",
      values,
    };
  }

  if (error) {
    console.error("requestPasswordReset:", error.code, error.message);
  }

  return {
    message: "If that email has an account, a reset link is on its way.",
    values,
  };
}

export async function updatePassword(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = updatePasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Your reset link has expired. Request a new one." };
  }

  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });
  if (error) {
    return { error: "Could not update the password. Try a different one." };
  }

  await supabase.auth.signOut({ scope: "others" });

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}

export async function resendConfirmation(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const parsed = resetRequestSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { error: "Enter a valid email address." };
  }

  const supabase = await createClient();
  const origin = await getOrigin();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email: parsed.data.email,
    options: { emailRedirectTo: `${origin}/auth/callback` },
  });

  if (error) {
    return {
      error:
        error.code === "over_email_send_rate_limit"
          ? "Please wait a while before requesting another email."
          : "Could not resend the email. Try again later.",
    };
  }

  return {
    message: "If that account needs confirmation, a new link is on its way.",
  };
}
