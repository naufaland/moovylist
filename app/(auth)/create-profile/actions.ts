"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import type { ProfileState } from "@/lib/auth/types";
import { safePostLoginPath } from "@/lib/auth/safe-next";

function isRealDate(v: string): boolean {
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

const createProfileSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      /^[a-z0-9_]{3,20}$/,
      "Use 3–20 characters: letters, numbers, or underscore.",
    ),
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(50, "Use 50 characters or fewer."),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose your birth date.")
    .refine(isRealDate, "Enter a valid birth date.")
    .refine(
      (v) => v >= "1900-01-01" && v <= new Date().toISOString().slice(0, 10),
      "Enter a valid birth date.",
    ),
  gender: z.enum(["female", "male"]).nullable(),
});

function str(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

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
    console.error("createProfile: no profile row for user", user.id);
    return {
      error: "Your profile could not be found. Please sign in again.",
      values,
    };
  }

  revalidatePath("/", "layout");
  redirect(safePostLoginPath(str(formData.get("next"))));
}
