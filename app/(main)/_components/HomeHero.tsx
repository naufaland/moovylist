"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, Play, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { backdropUrl } from "@/modules/home/store/image";
import { titleHref } from "@/modules/home/store/paths";
import type { HeroTitle } from "@/modules/home/types";

const INTERVAL_MS = 8000;

export function HomeHero({ titles }: { titles: HeroTitle[] }) {
  const [index, setIndex] = useState(0);
  const [trailer, setTrailer] = useState<HeroTitle | null>(null);
  // Slides whose backdrop has finished loading, successfully or not.
  const [settled, setSettled] = useState<ReadonlySet<number>>(new Set());

  const markSettled = (i: number) =>
    setSettled((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));

  useEffect(() => {
    if (trailer || titles.length < 2) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % titles.length),
      INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [trailer, titles.length, index]);

  if (titles.length === 0) return null;

  const nextIndex = (index + 1) % titles.length;

  return (
    <section className="relative h-[85svh] max-h-225 min-h-140 w-full overflow-hidden">
      {titles.map((t, i) => {
        const active = i === index;
        // Load the active backdrop first, then the next one. Loaded ones stay.
        const showBackdrop =
          active || settled.has(i) || (i === nextIndex && settled.has(index));
        const meta = [t.year, t.durationLabel, t.genres.join(", ")].filter(
          Boolean,
        );

        return (
          <div
            key={`${t.mediaType}-${t.tmdbId}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {showBackdrop ? (
              <Image
                src={backdropUrl(t.backdropPath)}
                alt=""
                fill
                priority={i === 0}
                quality={90}
                sizes="100vw"
                onLoad={() => markSettled(i)}
                onError={() => markSettled(i)}
                className="object-cover object-top"
              />
            ) : null}
            <div className="absolute inset-0 bg-linear-to-r from-background via-background/60 to-transparent" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-background via-background/80 to-transparent md:h-72"
            />

            <div className="absolute inset-x-0 bottom-20 mx-auto w-full max-w-7xl px-6 md:bottom-24 md:px-10">
              <div className="max-w-2xl space-y-3">
                <span className="inline-block rounded-md bg-primary px-2.5 py-1 text-xs font-bold tracking-wide text-primary-foreground uppercase">
                  {t.mediaType === "movie" ? "Movie" : "TV Series"}
                </span>

                {t.tagline ? (
                  <p className="text-sm text-foreground/80 italic">
                    {t.tagline}
                  </p>
                ) : null}

                <h1 className="text-4xl leading-tight font-bold tracking-tight text-balance md:text-6xl">
                  {t.title}
                </h1>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1 font-semibold text-foreground">
                    <Star className="size-4 fill-yellow-400 text-yellow-400" />
                    {t.rating.toFixed(1)}
                  </span>
                  {meta.map((m, k) => (
                    <span key={k} className="flex items-center gap-3">
                      <span aria-hidden>•</span>
                      {m}
                    </span>
                  ))}
                </div>

                <p className="line-clamp-3 text-sm text-foreground/80 md:text-base">
                  {t.overview}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {t.trailerKey ? (
                    <button
                      type="button"
                      tabIndex={active ? 0 : -1}
                      onClick={() => setTrailer(t)}
                      className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <Play className="size-4 fill-current" />
                      Watch Trailer
                    </button>
                  ) : null}
                  <Link
                    href={titleHref(t.mediaType, t.tmdbId)}
                    tabIndex={active ? 0 : -1}
                    className="flex items-center gap-2 rounded-lg border border-border bg-background/40 px-5 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-accent"
                  >
                    <Info className="size-4" />
                    Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="absolute inset-x-0 bottom-8 z-10 mx-auto flex w-full max-w-7xl items-center gap-2 px-6 md:px-10">
        {titles.map((t, i) => (
          <button
            key={`${t.mediaType}-${t.tmdbId}`}
            type="button"
            aria-label={`Show ${t.title}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index
                ? "w-10 bg-primary"
                : "w-2 bg-foreground/30 hover:bg-foreground/60"
            }`}
          />
        ))}
      </div>

      <Dialog
        open={trailer !== null}
        onOpenChange={(o) => !o && setTrailer(null)}
      >
        <DialogContent className="aspect-video w-[min(92vw,64rem)] max-w-none overflow-hidden p-0 sm:max-w-5xl">
          <DialogTitle className="sr-only">
            {trailer ? `${trailer.title} trailer` : "Trailer"}
          </DialogTitle>
          {trailer?.trailerKey ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${trailer.trailerKey}?autoplay=1&rel=0`}
              title={`${trailer.title} trailer`}
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
              className="size-full"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
