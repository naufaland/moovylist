import "server-only";
import { cacheLife } from "next/cache";
import type { HeroTitle, MediaType, TitleSummary } from "./types";

const TMDB_API = "https://api.themoviedb.org/3";

type TmdbItem = {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
};

async function tmdbJson<T>(path: string): Promise<T> {
  const res = await fetch(`${TMDB_API}${path}`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}`,
      accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`TMDB ${path} failed: ${res.status}`);
  return (await res.json()) as T;
}

async function tmdb(path: string): Promise<TmdbItem[]> {
  const data = await tmdbJson<{ results: TmdbItem[] }>(path);
  return data.results;
}

function toSummary(item: TmdbItem, fallback: MediaType): TitleSummary {
  const mediaType: MediaType =
    item.media_type === "tv" || item.media_type === "movie"
      ? item.media_type
      : fallback;
  const date = item.release_date || item.first_air_date;
  return {
    tmdbId: item.id,
    mediaType,
    title: item.title ?? item.name ?? "Untitled",
    releaseYear: date ? Number(date.slice(0, 4)) : null,
    posterPath: item.poster_path,
  };
}

export async function getTrendingThisWeek(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("hours");
  const items = await tmdb("/trending/all/week");
  return items
    .filter((i) => i.media_type === "movie" || i.media_type === "tv")
    .map((i) => toSummary(i, "movie"));
}

export async function getNowPlaying(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("hours");
  return (await tmdb("/movie/now_playing")).map((i) => toSummary(i, "movie"));
}

export async function getTopRatedMovies(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("days");
  return (await tmdb("/movie/top_rated")).map((i) => toSummary(i, "movie"));
}

export async function getTopRatedSeries(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("days");
  return (await tmdb("/tv/top_rated")).map((i) => toSummary(i, "tv"));
}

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
  cacheLife("hours");

  const trending = (await tmdb("/trending/all/week"))
    .filter(
      (i) =>
        (i.media_type === "movie" || i.media_type === "tv") && i.backdrop_path,
    )
    .slice(0, 6);

  return Promise.all(
    trending.map(async (item) => {
      const base = toSummary(item, "movie");
      const d = await tmdbJson<TmdbDetail>(
        `/${base.mediaType}/${base.tmdbId}?append_to_response=videos`,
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
        year: base.releaseYear,
        durationLabel: durationLabel(base.mediaType, d),
        genres: d.genres.map((g) => g.name).slice(0, 3),
        backdropPath: item.backdrop_path as string,
        trailerKey: trailer?.key ?? null,
      } satisfies HeroTitle;
    }),
  );
}
