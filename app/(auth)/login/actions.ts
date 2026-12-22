"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { str } from "@/modules/auth/form-data";
import { getOnboardingPath } from "@/modules/auth/onboarding";
import { safePostLoginPath } from "@/modules/auth/safe-next";
import type { AuthState } from "@/modules/auth/types";
import { signInSchema } from "./schema";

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
