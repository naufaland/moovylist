import type { SupabaseClient } from "@supabase/supabase-js";

export async function getOnboardingPath(
  supabase: SupabaseClient,
  userId: string,
) {
  const { data, error } = await supabase
    .from("profiles")
    .select("onboarded_at")
    .eq("id", userId)
    .maybeSingle();

  if (error) console.error("getOnboardingPath:", error.message);

  return data?.onboarded_at ? null : "/create-profile";
}
