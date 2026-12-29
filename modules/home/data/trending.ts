import { cacheLife } from "next/cache";
import { tmdb } from "@/utils/tmdb";
import { toSummary } from "./mappers";
import type { TitleSummary } from "../types";

export async function getTrendingThisWeek(): Promise<TitleSummary[]> {
  "use cache";
  cacheLife("hours");
  const items = await tmdb("/trending/all/week");
  return items
    .filter((i) => i.media_type === "movie" || i.media_type === "tv")
    .map((i) => toSummary(i, "movie"));
}
