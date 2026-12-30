import { io } from "next/cache";
import { Suspense } from "react";
import { AuthCard } from "@/modules/auth/components/AuthShell";
import { createClient } from "@/lib/supabase/server";
import { ResetRequestForm } from "./components/ResetRequestForm";
import { UpdatePasswordForm } from "./components/UpdatePasswordForm";

type ResetPasswordPageProps = {
  searchParams: Promise<{ expired?: string }>;
};

async function ResetContent({ searchParams }: ResetPasswordPageProps) {
  await io();
  const { expired } = await searchParams;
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
      <ResetRequestForm expired={expired === "1"} />
    </AuthCard>
  );
}

export default function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  return (
    <Suspense fallback={null}>
      <ResetContent searchParams={searchParams} />
    </Suspense>
  );
}
