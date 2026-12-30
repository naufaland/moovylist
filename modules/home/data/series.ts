import { cacheLife } from "next/cache";
import { tmdb } from "@/utils/tmdb";
import { toSummary } from "./mappers";
import type { TitleSummary } from "../types";

export async function getTrendingSeriesThisWeek(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("hours");
  return (await tmdb("/trending/tv/week")).map((i) => toSummary(i, "tv"));
}

export async function getTopRatedSeries(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("days");
  return (await tmdb("/tv/top_rated")).map((i) => toSummary(i, "tv"));
}

export async function getPopularSeries(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("days");
  return (await tmdb("/tv/popular")).map((i) => toSummary(i, "tv"));
}
