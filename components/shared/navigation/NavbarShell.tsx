"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function NavbarShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 w-full">
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-linear-to-b from-black/70 to-transparent transition-opacity duration-300",
          scrolled && "opacity-0",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 border-b border-border bg-background/80 backdrop-blur transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0",
        )}
      />
      {children}
    </header>
  );
}
