"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { str } from "@/modules/auth/FormData";
import { getOrigin } from "@/modules/auth/origin";
import type { AuthState } from "@/modules/auth/types";
import { signUpSchema } from "./store/schema";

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
