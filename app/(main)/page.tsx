import Link from "next/link";
import { io } from "next/cache";
import { Suspense } from "react";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { createClient } from "@/lib/supabase/server";

async function SessionStatus() {
  await io();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? (
    <>
      <p className="text-sm">Signed in as {user.email}</p>
      <SignOutButton />
    </>
  ) : (
    <div className="flex gap-4 text-sm">
      <Link href="/login" className="underline">
        Sign in
      </Link>
      <Link href="/register" className="underline">
        Register
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Moovylist</h1>
      <Suspense fallback={<p className="text-sm">Loading…</p>}>
        <SessionStatus />
      </Suspense>
    </main>
  );
}
