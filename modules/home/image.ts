const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export function posterUrl(
  path: string | null,
  size: "w185" | "w342" | "w500" = "w342",
) {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;
}

export function backdropUrl(
  path: string,
  size: "w780" | "w1280" | "original" = "original",
) {
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}
