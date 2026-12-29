import type { MediaType } from "../types";

export function titleHref(mediaType: MediaType, tmdbId: number) {
  return `${mediaType === "movie" ? "/movies" : "/series"}/${tmdbId}`;
}
