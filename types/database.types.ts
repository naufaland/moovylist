export type MediaType = "movie" | "tv";
export type WatchStatus = "planned" | "watching" | "watched";

export interface Profile {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  tmdb_id: number;
  media_type: MediaType;
  title: string;
  poster_path: string | null;
  release_year: number | null;
  vote_average: number | null;
  status: WatchStatus;
  rating: number | null;
  notes: string | null;
  added_at: string;
  updated_at: string;
}

export interface WatchlistInsertInput {
  tmdb_id: number;
  media_type: MediaType;
  title: string;
  poster_path: string | null;
  release_year?: number | null;
  vote_average?: number | null;
  status?: WatchStatus;
  rating?: number | null;
  notes?: string | null;
}

export interface WatchlistUpdateInput {
  status?: WatchStatus;
  rating?: number | null;
  notes?: string | null;
}

