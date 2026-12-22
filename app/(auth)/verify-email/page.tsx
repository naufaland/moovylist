import { redirect } from "next/navigation";
import { Suspense } from "react";
import { z } from "zod";
import { AuthCard } from "@/modules/auth/components/auth-shell";
import { VerifyEmailPanel } from "./components/verify-email-panel";

async function VerifyContent({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;
  const parsed = z.email().safeParse(email);
  if (!parsed.success) redirect("/register");

  return (
    <AuthCard
      eyebrow="One quick check before the opening scene"
      title="Verify your email"
      description={
        <>
          We sent a confirmation link to{" "}
          <span className="text-link">{parsed.data}</span>. Open it to continue
          setting up your account.
        </>
      }
    >
      <VerifyEmailPanel email={parsed.data} />
    </AuthCard>
  );
}

export default function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <VerifyContent searchParams={searchParams} />
    </Suspense>
  );
}
