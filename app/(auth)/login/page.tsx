import { Suspense } from "react";
import { AuthCard } from "@/modules/auth/components/auth-shell";
import { safeNextPath } from "@/modules/auth/safe-next";
import { LoginForm } from "./components/login-form";

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <LoginForm next={safeNextPath(next)} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Sign in"
      description="Pick up where your film journal left off."
    >
      <Suspense fallback={<div className="h-85" aria-hidden />}>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}
