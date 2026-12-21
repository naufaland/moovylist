import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { safeNextPath } from "@/lib/auth/safe-next";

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
    <>
      <h1 className="text-2xl font-semibold">Sign in to Moovylist</h1>
      <Suspense fallback={<p className="text-sm">Loading…</p>}>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
