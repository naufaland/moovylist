"use client";

import { useEffect } from "react";

export default function MainError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[70svh] w-full max-w-xl flex-col items-center justify-center gap-4 px-6 pt-20 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="text-muted-foreground">
        We couldn’t load this page. Please try again in a moment.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Try again
      </button>
    </main>
  );
}
