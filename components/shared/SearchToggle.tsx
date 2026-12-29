"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

type SearchToggleProps = {
  children?: React.ReactNode;
};

export function SearchToggle({ children }: SearchToggleProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center">
      <form
        action="/search"
        role="search"
        inert={!open}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        className={cn(
          "relative overflow-hidden transition-[width,margin,opacity] duration-300 ease-out",
          open ? "mr-2 w-44 opacity-100 sm:w-52" : "mr-0 w-0 opacity-0",
        )}
      >
        <input
          type="search"
          name="q"
          className="h-9 w-full rounded-full border border-border bg-card pr-10 pl-4 text-sm outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute top-1/2 right-1 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
        >
          <Search className="size-4" />
        </button>
      </form>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close search" : "Open search"}
        aria-expanded={open}
        className="flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
      >
        {open ? <X className="size-5" /> : <Search className="size-5" />}
      </button>

      {children}
    </div>
  );
}
