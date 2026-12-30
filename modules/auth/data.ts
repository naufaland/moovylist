import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/supabase/database.types";
import { createClient } from "@/lib/supabase/server";
import { safePostLoginPath } from "@/modules/auth/safe-next";
import type { NavUser } from "./types";

export const getNavUser = cache(async (): Promise<NavUser | null> => {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("username, display_name, avatar_url, onboarded_at")
    .eq("id", claims.sub)
    .maybeSingle();

  if (error) console.error("getNavUser:", error.message);

  return {
    email: typeof claims.email === "string" ? claims.email : null,
    username: profile?.username ?? null,
    displayName: profile?.display_name ?? null,
    avatarUrl: profile?.avatar_url ?? null,
    // A failed query or missing row is not proof of an incomplete profile.
    needsOnboarding: profile ? !profile.onboarded_at : false,
  };
});

export async function getOnboardingPath(
  supabase: SupabaseClient<Database>,
  userId: string,
  next?: string | null,
) {
  const { data, error } = await supabase
    .from("profiles")
    .select("onboarded_at")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    // Unknown is not incomplete. OnboardingGate checks again on the next page.
    console.error("getOnboardingPath:", error.message);
    return null;
  }

  if (data?.onboarded_at) return null;

  const target = safePostLoginPath(next);
  return target === "/"
    ? "/create-profile"
    : `/create-profile?next=${encodeURIComponent(target)}`;
}
