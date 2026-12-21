import { io } from "next/cache";
import { Suspense } from "react";
import { ResetRequestForm } from "@/components/auth/reset-request-form";
import { UpdatePasswordForm } from "@/components/auth/update-password-form";
import { createClient } from "@/lib/supabase/server";

async function ResetContent() {
  await io();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? (
    <>
      <h1 className="text-2xl font-semibold">Choose a new password</h1>
      <UpdatePasswordForm />
    </>
  ) : (
    <>
      <h1 className="text-2xl font-semibold">Reset your password</h1>
      <ResetRequestForm />
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="text-sm">Loading…</p>}>
      <ResetContent />
    </Suspense>
  );
}
