import Link from "next/link";
import { AuthShell, AuthCard } from "@/modules/auth/components/auth-shell";

export default function AuthCodeErrorPage() {
  return (
    <AuthShell>
      <AuthCard
        eyebrow="Link problem"
        title="This link can’t be used"
        description="The link may have expired, already been used, or been opened in a different browser than the one you signed up with. If your email is already confirmed, you can sign in."
      >
        <div className="flex flex-col gap-3">
          <Link
            href="/login"
            className="inline-flex h-12.5 w-full items-center justify-center rounded-control bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Back to sign in
          </Link>
          <Link
            href="/register"
            className="text-center text-sm text-link underline-offset-4 hover:underline"
          >
            Create a new account
          </Link>
        </div>
      </AuthCard>
    </AuthShell>
  );
}
