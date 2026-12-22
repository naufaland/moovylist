import { io } from "next/cache";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/modules/auth/components/auth-shell";
import { safePostLoginPath } from "@/modules/auth/safe-next";
import { createClient } from "@/lib/supabase/server";
import { CreateProfileForm } from "./components/create-profile-form";

async function CreateProfileContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  await io();
  const { next } = await searchParams;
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

  const today = new Date().toISOString().slice(0, 10);

  return (
    <AuthCard
      eyebrow="Your opening scene awaits"
      title="Make it yours"
      description="Choose a username and add a few details to get started."
    >
      <CreateProfileForm maxDate={today} next={nextPath} />
    </AuthCard>
  );
}

export default function CreateProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <CreateProfileContent searchParams={searchParams} />
    </Suspense>
  );
}
