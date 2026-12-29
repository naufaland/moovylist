import "server-only";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safePostLoginPath } from "@/modules/auth/safe-next";

export async function requireProfileSetup(next?: string) {
  await io();
  const nextPath = safePostLoginPath(next);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/create-profile");

  const { data: profile } = await supabase
    .from("profiles")
    .select("onboarded_at")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.onboarded_at) redirect(nextPath);

  return {
    nextPath,
    today: new Date().toISOString().slice(0, 10),
  };
}
