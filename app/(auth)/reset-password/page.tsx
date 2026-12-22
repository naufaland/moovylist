import { io } from "next/cache";
import { Suspense } from "react";
import { AuthCard } from "@/modules/auth/components/auth-shell";
import { createClient } from "@/lib/supabase/server";
import { ResetRequestForm } from "./components/reset-request-form";
import { UpdatePasswordForm } from "./components/update-password-form";

async function ResetContent() {
  await io();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return (
      <AuthCard
        eyebrow="Account recovery"
        title="Set a new password"
        description="Choose a new password for your Moovylist account."
      >
        <UpdatePasswordForm />
      </AuthCard>
    );
  }

  return (
    <AuthCard
      eyebrow="Account recovery"
      title="Reset your password"
      description="Enter your email and we'll send reset instructions."
    >
      <ResetRequestForm />
    </AuthCard>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetContent />
    </Suspense>
  );
}
