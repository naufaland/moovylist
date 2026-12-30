"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { str } from "@/utils/form";
import { safePostLoginPath } from "@/modules/auth/safe-next";
import { createProfileSchema } from "./store/schema";
import type { ProfileState } from "./types";

export async function createProfile(
  _prev: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const rawGender = str(formData.get("gender"));
  const values = {
    username: str(formData.get("username")),
    name: str(formData.get("name")),
    birthDate: str(formData.get("birthDate")),
    gender: rawGender,
  };

  const parsed = createProfileSchema.safeParse({
    ...values,
    gender: rawGender === "female" || rawGender === "male" ? rawGender : null,
  });
  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors, values };
  }

  const nextPath = safePostLoginPath(str(formData.get("next")));
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/create-profile");

  const { data: updated, error } = await supabase
    .from("profiles")
    .update({
      username: parsed.data.username,
      display_name: parsed.data.name,
      birth_date: parsed.data.birthDate,
      gender: parsed.data.gender,
      onboarded_at: new Date().toISOString(),
    })
    .eq("id", user.id)
    // Never overwrites a profile that is already complete.
    .is("onboarded_at", null)
    .select("id")
    .maybeSingle();

  if (error) {
    if (error.code === "23505") {
      return {
        fieldErrors: { username: ["That username is already taken."] },
        values,
      };
    }
    console.error("createProfile:", error.message);
    return { error: "Could not save your profile. Please try again.", values };
  }

  if (!updated) {
    // No row changed: the profile is already complete, or it does not exist.
    const { data: existing, error: readError } = await supabase
      .from("profiles")
      .select("onboarded_at")
      .eq("id", user.id)
      .maybeSingle();

    if (readError) {
      console.error("createProfile:", readError.message);
      return {
        error: "Could not save your profile. Please try again.",
        values,
      };
    }

    if (existing?.onboarded_at) {
      revalidatePath("/", "layout");
      redirect(nextPath);
    }

    console.error("createProfile: no profile row for user", user.id);
    return {
      error: "Your profile could not be found. Please sign in again.",
      values,
    };
  }

  revalidatePath("/", "layout");
  redirect(nextPath);
}
