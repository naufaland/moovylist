import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-shell";
import { CreateProfileForm } from "@/components/auth/create-profile-form";
import { createClient } from "@/lib/supabase/server";

async function CreateProfileContent() {
  await io();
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
  if (profile?.onboarded_at) redirect("/");

  const today = new Date().toISOString().slice(0, 10);

  return (
    <AuthCard
      eyebrow="Your opening scene awaits"
      title="Make it yours"
      description="Choose a username and add a few details to get started."
    >
      <CreateProfileForm maxDate={today} />
    </AuthCard>
  );
}

export default function CreateProfilePage() {
  return (
    <Suspense fallback={null}>
      <CreateProfileContent />
    </Suspense>
  );
}
