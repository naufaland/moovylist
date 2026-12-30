import { cacheLife } from "next/cache";
import { tmdb } from "@/utils/tmdb";
import { toSummary } from "./mappers";
import type { TitleSummary } from "../types";

const toISO = (d: Date) => d.toISOString().slice(0, 10);

export async function getTrendingMoviesThisWeek(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("hours");
  return (await tmdb("/trending/movie/week")).map((i) => toSummary(i, "movie"));
}

export async function getNowPlaying(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("hours");

  const today = new Date();
  const start = new Date(today);
  start.setDate(start.getDate() - 30);

  const to = toISO(today);
  const from = toISO(start);

  const results = await tmdb("/discover/movie", {
    "primary_release_date.gte": from,
    "primary_release_date.lte": to,
    sort_by: "popularity.desc",
    include_adult: false,
    with_release_type: "2|3",
  });

  return results
    .filter(
      (i) => i.release_date && i.release_date >= from && i.release_date <= to,
    )
    .map((i) => toSummary(i, "movie"));
}

export async function getTopRatedMovies(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("days");
  return (await tmdb("/movie/top_rated")).map((i) => toSummary(i, "movie"));
}

export async function getUpcoming(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("days");

  const today = new Date();
  const end = new Date(today);
  end.setMonth(end.getMonth() + 6);

  const from = toISO(today);

  const results = await tmdb("/discover/movie", {
    "primary_release_date.gte": from,
    "primary_release_date.lte": toISO(end),
    sort_by: "popularity.desc",
    include_adult: false,
    with_release_type: "2|3",
  });

  return results
    .filter((i) => i.release_date && i.release_date >= from)
    .map((i) => toSummary(i, "movie"))
    .sort((a, b) => (a.releaseDate ?? "").localeCompare(b.releaseDate ?? ""));
}

export async function getPopularMovies(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("days");
  return (await tmdb("/movie/popular")).map((i) => toSummary(i, "movie"));
}
