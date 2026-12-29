import "server-only";

const TMDB_API = "https://api.themoviedb.org/3";

export type TmdbItem = {
  id: number;
  media_type?: string;
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  vote_average?: number;
};

export type TmdbParams = Record<string, string | number | boolean | undefined>;

export async function tmdbJson<T>(
  path: string,
  params: TmdbParams = {},
): Promise<T> {
  const url = new URL(`${TMDB_API}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}`,
      accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`TMDB ${path} failed: ${res.status}`);
  return (await res.json()) as T;
}

export async function tmdb(
  path: string,
  params: TmdbParams = {},
): Promise<TmdbItem[]> {
  const data = await tmdbJson<{ results: TmdbItem[] }>(path, params);
  return data.results;
}
