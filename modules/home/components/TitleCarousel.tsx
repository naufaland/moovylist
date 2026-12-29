"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TitleSummary } from "@/modules/titles/types";
import { TitleCard } from "../../../components/shared/card/TitleCard";

type TitleCarouselProps = {
  titles: TitleSummary[];
  isSignedIn: boolean;
  limit?: number;
};

export function TitleCarousel({
  titles,
  isSignedIn,
  limit = 20,
}: TitleCarouselProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update, titles.length]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const arrow =
    "absolute top-[38%] z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur transition-opacity duration-200 hover:bg-accent md:flex";

  return (
    <div className="group/carousel relative">
      <div
        ref={ref}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {titles.slice(0, limit).map((t) => (
          <div
            key={`${t.mediaType}-${t.tmdbId}`}
            className="w-40 shrink-0 snap-start sm:w-44 md:w-52"
          >
            <TitleCard title={t} isSignedIn={isSignedIn} />
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => page(-1)}
        className={`${arrow} -left-4 ${
          edge.start
            ? "pointer-events-none opacity-0"
            : "opacity-0 group-hover/carousel:opacity-100"
        }`}
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => page(1)}
        className={`${arrow} -right-4 ${
          edge.end
            ? "pointer-events-none opacity-0"
            : "opacity-0 group-hover/carousel:opacity-100"
        }`}
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}
