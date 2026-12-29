export type MediaType = "movie" | "tv";

export type HeroTitle = {
  tmdbId: number;
  mediaType: MediaType;
  title: string;
  tagline: string | null;
  overview: string;
  rating: number;
  year: number | null;
  durationLabel: string | null;
  genres: string[];
  backdropPath: string;
  trailerKey: string | null;
};

export type TitleSummary = {
  mediaType: MediaType;
  tmdbId: number;
  title: string;
  posterPath: string | null;
  releaseDate: string | null; // ISO "YYYY-MM-DD"
  voteAverage?: number | null;
};

export type SearchResult = {
  page: number;
  totalPages: number;
  results: TitleSummary[];
};

export type TitleUserState = {
  inWatchlist: boolean;
  /** Rating 1-10 dari diary_entries; null bila ditonton tanpa rating. */
  watched: { rating: number | null } | null;
};
