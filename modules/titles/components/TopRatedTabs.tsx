"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Tab = "movies" | "series";

const TABS: { value: Tab; label: string; href: string }[] = [
  { value: "movies", label: "Movies", href: "/movies" },
  { value: "series", label: "Series", href: "/series" },
];

type TopRatedTabsProps = {
  movies: React.ReactNode;
  series: React.ReactNode;
};

export function TopRatedTabs({ movies, series }: TopRatedTabsProps) {
  const [tab, setTab] = useState<Tab>("movies");
  const current = TABS.find((t) => t.value === tab)!;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold tracking-tight">Top Rated</h2>

          <div
            role="tablist"
            aria-label="Top rated type"
            className="relative grid grid-cols-2 rounded-full border border-border p-0.5"
          >
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none",
                tab === "series" && "translate-x-full",
              )}
            />
            {TABS.map((t) => (
              <button
                key={t.value}
                type="button"
                role="tab"
                aria-selected={tab === t.value}
                onClick={() => setTab(t.value)}
                className={cn(
                  "relative z-10 w-20 rounded-full py-1 text-center text-sm font-medium transition-colors duration-300 motion-reduce:transition-none",
                  tab === t.value
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <Link
          href={current.href}
          className="text-sm text-link transition-colors hover:text-foreground"
        >
          See all
        </Link>
      </div>

      <div className="grid">
        {TABS.map((t) => {
          const active = tab === t.value;
          return (
            <div
              key={t.value}
              role="tabpanel"
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 transition-opacity duration-300 ease-out motion-reduce:transition-none",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              {t.value === "movies" ? movies : series}
            </div>
          );
        })}
      </div>
    </section>
  );
}
