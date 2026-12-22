import { io } from "next/cache";
import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getOnboardingPath } from "@/modules/auth/onboarding";

async function OnboardingGate({ children }: { children: ReactNode }) {
  await io();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const path = await getOnboardingPath(supabase, user.id);
    if (path) redirect(path);
  }

  return children;
}

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <OnboardingGate>{children}</OnboardingGate>
    </Suspense>
  );
}
