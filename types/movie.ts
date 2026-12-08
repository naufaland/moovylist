import type { MediaType } from "./database.types";

export interface Genre {
  id: number;
  name: string;
}

export interface MediaSummary {
  id: number;
  media_type: MediaType;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string | null;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface VideoItem {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface WatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
}

export interface ExternalRatings {
  imdbRating: string | null;
  imdbVotes: string | null;
  rottenTomatoes: string | null;
  metacritic: string | null;
  awards: string | null;
}

export interface MediaDetail extends Omit<MediaSummary, "genre_ids"> {
  tagline: string | null;
  genres: Genre[];
  runtime: number | null;
  number_of_seasons?: number | null;
  number_of_episodes?: number | null;
  status: string;
  imdb_id: string | null;
  cast: CastMember[];
  trailer: VideoItem | null;
  recommendations: MediaSummary[];
  watchProviders: WatchProvider[];
}

