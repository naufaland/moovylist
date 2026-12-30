import Link from "next/link";

export function GuestActions() {
  return (
    <div className="ml-1 flex items-center gap-2">
      {/*<Link
        href="/login"
        className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Sign in
      </Link>*/}
      <Link
        href="/login"
        className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Sign in
      </Link>
    </div>
  );
}
