import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">Sign-in link is invalid or expired</h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        Please try signing in again.
      </p>
      <Link href="/login" className="rounded-md bg-neutral-900 px-4 py-2 text-white dark:bg-white dark:text-neutral-900">
        Back to sign in
      </Link>
    </main>
  );
}
