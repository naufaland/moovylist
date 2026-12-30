import "server-only";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safePostLoginPath } from "@/modules/auth/safe-next";

export async function requireProfileSetup(next?: string) {
  await io();
  const nextPath = safePostLoginPath(next);

  const supabase = await createClient();
  // Same check as proxy.ts, so the two never redirect back and forth.
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) redirect("/login?next=/create-profile");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("onboarded_at")
    .eq("id", userId)
    .maybeSingle();

  // Shows error.tsx instead of an empty form for a profile that may be complete.
  if (error) throw new Error(`requireProfileSetup: ${error.message}`);
  if (profile?.onboarded_at) redirect(nextPath);

  return {
    nextPath,
    today: new Date().toISOString().slice(0, 10),
  };
}
