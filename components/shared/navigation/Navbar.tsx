import Image from "next/image";
import Link from "next/link";
import { NavLinks } from "@/components/shared/navigation/NavLinks";
import { SearchToggle } from "@/components/shared/SearchToggle";
import { NavbarShell } from "./NavbarShell";

type NavbarProps = {
  actions?: React.ReactNode;
};

export function Navbar({ actions }: NavbarProps) {
  return (
    <NavbarShell>
      <div className="mx-auto grid h-20 w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-6 px-6 md:px-10">
        <Link href="/" className="flex items-center gap-4 justify-self-start">
          <Image
            src="/logo.png"
            alt=""
            width={128}
            height={128}
            priority
            className="size-10 object-contain"
          />
          <span className="text-3xl font-bold tracking-tight">Moovylist</span>
        </Link>

        <NavLinks />

        <div className="justify-self-end">
          <SearchToggle>{actions}</SearchToggle>
        </div>
      </div>
    </NavbarShell>
  );
}
