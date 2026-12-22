import type { SupabaseClient } from "@supabase/supabase-js";
import { safePostLoginPath } from "@/lib/auth/safe-next";

export async function getOnboardingPath(
  supabase: SupabaseClient,
  userId: string,
  next?: string | null,
) {
  const { data, error } = await supabase
    .from("profiles")
    .select("onboarded_at")
    .eq("id", userId)
    .maybeSingle();

  if (error) console.error("getOnboardingPath:", error.message);

  if (data?.onboarded_at) return null;

  const target = safePostLoginPath(next);
  return target === "/"
    ? "/create-profile"
    : `/create-profile?next=${encodeURIComponent(target)}`;
}
