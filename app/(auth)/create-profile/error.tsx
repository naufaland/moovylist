"use client";

import { useEffect } from "react";
import { SignOutButton } from "@/components/shared/button/SignOutButton";
import { TextButton } from "@/components/shared/button/TextButton";
import { AuthCard } from "@/modules/auth/components/AuthShell";

export default function CreateProfileError({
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
    <AuthCard
      eyebrow="A short intermission"
      title="We couldn’t load your profile"
      description="Your details are safe. Please try again in a moment."
    >
      <TextButton variant="primary" className="w-full" onClick={() => retry()}>
        Try again
      </TextButton>
      <div className="text-center text-muted-foreground">
        <SignOutButton />
      </div>
    </AuthCard>
  );
}
