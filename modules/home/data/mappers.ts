import type { TmdbItem } from "@/utils/tmdb";
import type { MediaType, TitleSummary } from "../types";

export function toSummary(item: TmdbItem, fallback: MediaType): TitleSummary {
  const mediaType: MediaType =
    item.media_type === "tv" || item.media_type === "movie"
      ? item.media_type
      : fallback;

  return {
    tmdbId: item.id,
    mediaType,
    title: item.title ?? item.name ?? "Untitled",
    releaseDate: item.release_date || item.first_air_date || null,
    posterPath: item.poster_path,
    voteAverage: item.vote_average ?? null,
  };
}
