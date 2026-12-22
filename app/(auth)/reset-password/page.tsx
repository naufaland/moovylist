import { io } from "next/cache";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-shell";
import { ResetRequestForm } from "@/components/auth/reset-request-form";
import { UpdatePasswordForm } from "@/components/auth/update-password-form";
import { createClient } from "@/lib/supabase/server";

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
