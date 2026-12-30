import { cacheLife } from "next/cache";
import { tmdb, tmdbJson } from "@/utils/tmdb";
import { yearOf } from "@/utils/format";
import { toSummary } from "./mappers";
import type { HeroTitle, MediaType } from "../types";

type TmdbDetail = {
  tagline?: string;
  overview: string;
  vote_average: number;
  runtime?: number;
  number_of_seasons?: number;
  genres: { name: string }[];
  videos: {
    results: { key: string; site: string; type: string; official: boolean }[];
  };
};

function durationLabel(mediaType: MediaType, d: TmdbDetail) {
  if (mediaType === "tv") {
    const n = d.number_of_seasons;
    return n ? `${n} Season${n > 1 ? "s" : ""}` : null;
  }
  if (!d.runtime) return null;
  return `${Math.floor(d.runtime / 60)}h ${d.runtime % 60}m`;
}

export async function getHeroTitles(): Promise<HeroTitle[]> {
  "use cache";

  const trending = (await tmdb("/trending/all/week"))
    .filter(
      (i) =>
        (i.media_type === "movie" || i.media_type === "tv") && i.backdrop_path,
    )
    .slice(0, 6);

  const settled = await Promise.allSettled(
    trending.map(async (item) => {
      const base = toSummary(item, "movie");
      const d = await tmdbJson<TmdbDetail>(
        `/${base.mediaType}/${base.tmdbId}`,
        { append_to_response: "videos" },
      );
      const trailers = d.videos.results.filter(
        (v) => v.site === "YouTube" && v.type === "Trailer",
      );
      const trailer = trailers.find((v) => v.official) ?? trailers[0];

      return {
        tmdbId: base.tmdbId,
        mediaType: base.mediaType,
        title: base.title,
        tagline: d.tagline || null,
        overview: d.overview,
        rating: Math.round(d.vote_average * 10) / 10,
        year: yearOf(base.releaseDate),
        durationLabel: durationLabel(base.mediaType, d),
        genres: d.genres.map((g) => g.name).slice(0, 3),
        backdropPath: item.backdrop_path as string,
        trailerKey: trailer?.key ?? null,
      } satisfies HeroTitle;
    }),
  );

  const titles = settled.flatMap((r) =>
    r.status === "fulfilled" ? [r.value] : [],
  );
  if (titles.length === 0) throw new Error("No hero titles could be loaded");

  // An incomplete result is cached briefly so the missing titles return soon.
  if (titles.length < trending.length) cacheLife("minutes");
  else cacheLife("hours");

  return titles;
}
