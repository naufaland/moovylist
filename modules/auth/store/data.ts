import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safePostLoginPath } from "@/modules/auth/safe-next";
import { NavUser } from "../types";

export const getNavUser = cache(async (): Promise<NavUser | null> => {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("username, display_name, avatar_url")
    .eq("id", claims.sub)
    .maybeSingle();

  return {
    email: typeof claims.email === "string" ? claims.email : null,
    username: profile?.username ?? null,
    displayName: profile?.display_name ?? null,
    avatarUrl: profile?.avatar_url ?? null,
  };
});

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
