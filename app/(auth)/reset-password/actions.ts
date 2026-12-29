"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { str } from "@/modules/auth/FormData";
import { getOrigin } from "@/modules/auth/origin";
import { resetRequestSchema } from "@/modules/auth/store/schema";
import type { AuthState } from "@/modules/auth/types";
import { updatePasswordSchema } from "./store/schema";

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
