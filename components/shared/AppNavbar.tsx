import { Suspense } from "react";
import { Navbar } from "@/components/shared/navigation/Navbar";
import { AccountMenu } from "@/modules/auth/components/AccountMenu";
import { getNavUser } from "@/modules/auth/data";
import { GuestActions } from "@/components/shared/GuestActions";

async function NavbarActions() {
  const user = await getNavUser();
  return user ? <AccountMenu user={user} /> : <GuestActions />;
}

function ActionsFallback() {
  return (
    <div
      aria-hidden
      className="ml-1 size-10 animate-pulse rounded-full bg-muted"
    />
  );
}

export function AppNavbar() {
  return (
    <Navbar
      actions={
        <Suspense fallback={<ActionsFallback />}>
          <NavbarActions />
        </Suspense>
      }
    />
  );
}
