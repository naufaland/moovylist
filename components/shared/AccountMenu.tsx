"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { signOut } from "@/modules/auth/actions";
import type { NavUser } from "@/modules/auth/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AccountMenuProps = {
  user: NavUser;
};

function getMenuItems(username: string | null) {
  const publicItems = username
    ? [
        { href: `/u/${username}`, label: "Profile" },
        { href: `/u/${username}/titles`, label: "Titles" },
      ]
    : [{ href: "/create-profile", label: "Complete your profile" }];

  return [
    ...publicItems,
    { href: "/diary", label: "Diary" },
    ...(username ? [{ href: `/u/${username}/reviews`, label: "Reviews" }] : []),
    { href: "/watchlist", label: "Watchlist" },
    { href: "/settings", label: "Settings" },
  ];
}

export function AccountMenu({ user }: AccountMenuProps) {
  const name =
    user.displayName?.trim() || user.username || user.email || "Account";
  const subtitle = user.username ? `@${user.username}` : (user.email ?? "");
  const initial = name.charAt(0).toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Open account menu"
            className="group flex items-center gap-3 rounded-full py-1 pr-2 pl-1 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
        }
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/60 bg-primary/15 text-sm font-semibold text-primary">
          {initial}
        </span>
        <span className="hidden text-left leading-tight md:block">
          <span className="block max-w-36 truncate text-sm font-semibold">
            {name}
          </span>
          <span className="block max-w-36 truncate text-xs text-muted-foreground">
            {subtitle}
          </span>
        </span>
        <ChevronDown className="size-4 text-muted-foreground transition-transform group-data-popup-open:rotate-180" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={10} className="w-56">
        {getMenuItems(user.username).map(({ href, label }) => (
          <DropdownMenuItem
            key={href}
            render={<Link href={href} />}
            nativeButton={false}
          >
            {label}
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        <form action={signOut}>
          <DropdownMenuItem
            render={<button type="submit" className="w-full text-left" />}
            nativeButton
            className="text-destructive focus:text-destructive"
          >
            Sign out
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
