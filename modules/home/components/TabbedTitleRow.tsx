"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type TitleTab = {
  value: string;
  label: string;
  content: React.ReactNode;
  seeAllHref?: string;
};

export function TabbedTitleRow({
  heading,
  tabs,
}: {
  heading: string;
  tabs: TitleTab[];
}) {
  const [value, setValue] = useState(tabs[0]?.value);
  // Tabs opened so far. The rest stay empty so their posters are not requested.
  const [opened, setOpened] = useState<ReadonlySet<string>>(
    () => new Set(tabs.slice(0, 1).map((t) => t.value)),
  );

  const select = (v: string) => {
    setValue(v);
    setOpened((prev) => (prev.has(v) ? prev : new Set(prev).add(v)));
  };

  if (tabs.length === 0) return null;

  const index = Math.max(
    0,
    tabs.findIndex((t) => t.value === value),
  );
  const current = tabs[index];
  const n = tabs.length;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl font-semibold tracking-tight">{heading}</h2>

        <div className="flex items-center gap-4">
          {current.seeAllHref ? (
            <Link
              href={current.seeAllHref}
              className="text-sm text-link transition-colors hover:text-foreground"
            >
              See all
            </Link>
          ) : null}

          <div
            role="tablist"
            aria-label={heading}
            className="relative grid rounded-full border border-border p-0.5"
            style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}
          >
            <span
              aria-hidden
              className="absolute inset-y-0.5 left-0.5 rounded-full bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{
                width: `calc((100% - 0.25rem) / ${n})`,
                transform: `translateX(${index * 100}%)`,
              }}
            />
            {tabs.map((t) => (
              <button
                key={t.value}
                type="button"
                role="tab"
                aria-selected={t.value === current.value}
                onClick={() => select(t.value)}
                className={cn(
                  "relative z-10 w-20 rounded-full py-1 text-center text-sm font-medium transition-colors duration-300 motion-reduce:transition-none",
                  t.value === current.value
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1">
        {tabs.map((t) => {
          const active = t.value === current.value;
          return (
            <div
              key={t.value}
              role="tabpanel"
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 min-w-0 transition-opacity duration-300 ease-out motion-reduce:transition-none",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              {active || opened.has(t.value) ? t.content : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
