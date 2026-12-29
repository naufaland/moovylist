"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ellipsis } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type TitleCardMenuProps = {
  title: string;
  detailsHref: string;
  isSignedIn: boolean;
  inWatchlist: boolean;
  onToggleWatchlistAction?: () => void | Promise<void>;
};

export function TitleCardMenu({
  title,
  detailsHref,
  isSignedIn,
  inWatchlist,
  onToggleWatchlistAction,
}: TitleCardMenuProps) {
  const pathname = usePathname();
  const loginHref = `/login?next=${encodeURIComponent(pathname)}`;
  const watchlistLabel = inWatchlist
    ? "Remove from watchlist"
    : "Add to watchlist";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label={`More actions for ${title}`}
            className="-mt-1 -mr-1.5 flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
        }
      >
        <Ellipsis className="size-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={6} className="w-48">
        {isSignedIn ? (
          <DropdownMenuItem
            disabled={!onToggleWatchlistAction}
            onClick={() => onToggleWatchlistAction?.()}
          >
            {watchlistLabel}
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            render={<Link href={loginHref} />}
            nativeButton={false}
          >
            {watchlistLabel}
          </DropdownMenuItem>
        )}

        <DropdownMenuItem
          render={<Link href={isSignedIn ? `${detailsHref}#log` : loginHref} />}
          nativeButton={false}
        >
          Review or Log
        </DropdownMenuItem>

        <DropdownMenuItem
          render={<Link href={detailsHref} />}
          nativeButton={false}
        >
          View details
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
