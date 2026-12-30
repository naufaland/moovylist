import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getNavUser } from "@/modules/auth/store/data";
import {
  TabbedTitleRow,
  type TitleTab,
} from "@/modules/home/components/TabbedTitleRow";
import { TitleCarousel } from "@/modules/home/components/TitleCarousel";
import { TitleRow } from "@/modules/home/components/TitleRow";
import {
  getNowPlaying,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMoviesThisWeek,
  getUpcoming,
} from "@/modules/home/data/movies";
import {
  getPopularSeries,
  getTopRatedSeries,
  getTrendingSeriesThisWeek,
} from "@/modules/home/data/series";
import { getTrendingThisWeek } from "@/modules/home/data/trending";
import type { TitleSummary } from "@/modules/home/types";
import { safeLoad } from "@/utils/safe-load";

/** Runs once per request, even when a section and the guard both call it. */
function sectionLoader(label: string, load: () => Promise<TitleSummary[]>) {
  return cache(() => safeLoad(label, load, []));
}

const loaders = {
  trending: sectionLoader("trending", getTrendingThisWeek),
  trendingMovies: sectionLoader("trending movies", getTrendingMoviesThisWeek),
  trendingSeries: sectionLoader("trending series", getTrendingSeriesThisWeek),
  popularMovies: sectionLoader("popular movies", getPopularMovies),
  popularSeries: sectionLoader("popular series", getPopularSeries),
  nowPlaying: sectionLoader("now playing", getNowPlaying),
  topMovies: sectionLoader("top rated movies", getTopRatedMovies),
  topSeries: sectionLoader("top rated series", getTopRatedSeries),
  upcoming: sectionLoader("upcoming", getUpcoming),
};

type TabConfig = {
  value: string;
  label: string;
  titles: TitleSummary[];
  seeAllHref?: string;
};

/** Builds tab content and drops tabs whose titles failed to load. */
function toTabs(configs: TabConfig[], isSignedIn: boolean): TitleTab[] {
  return configs
    .filter(({ titles }) => titles.length > 0)
    .map(({ titles, ...tab }) => ({
      ...tab,
      content: <TitleCarousel titles={titles} isSignedIn={isSignedIn} />,
    }));
}

export async function TrendingSection() {
  const [user, all, movies, series] = await Promise.all([
    getNavUser(),
    loaders.trending(),
    loaders.trendingMovies(),
    loaders.trendingSeries(),
  ]);

  return (
    <TabbedTitleRow
      heading="Trending This Week"
      tabs={toTabs(
        [
          { value: "all", label: "All", titles: all },
          {
            value: "movies",
            label: "Movies",
            titles: movies,
            seeAllHref: "/movies",
          },
          {
            value: "series",
            label: "Series",
            titles: series,
            seeAllHref: "/series",
          },
        ],
        Boolean(user),
      )}
    />
  );
}

export async function PopularSection() {
  const [user, movies, series] = await Promise.all([
    getNavUser(),
    loaders.popularMovies(),
    loaders.popularSeries(),
  ]);

  return (
    <TabbedTitleRow
      heading="Popular"
      tabs={toTabs(
        [
          {
            value: "movies",
            label: "Movies",
            titles: movies,
            seeAllHref: "/movies",
          },
          {
            value: "series",
            label: "Series",
            titles: series,
            seeAllHref: "/series",
          },
        ],
        Boolean(user),
      )}
    />
  );
}

export async function NowPlayingSection() {
  const [user, titles] = await Promise.all([
    getNavUser(),
    loaders.nowPlaying(),
  ]);

  return (
    <TitleRow
      heading="Now Playing"
      titles={titles}
      isSignedIn={Boolean(user)}
      seeAllHref="/movies"
    />
  );
}

export async function TopRatedSection() {
  const [user, movies, series] = await Promise.all([
    getNavUser(),
    loaders.topMovies(),
    loaders.topSeries(),
  ]);

  const all = [...movies, ...series].sort(
    (a, b) => (b.voteAverage ?? 0) - (a.voteAverage ?? 0),
  );

  return (
    <TabbedTitleRow
      heading="Top Rated"
      tabs={toTabs(
        [
          { value: "all", label: "All", titles: all },
          {
            value: "movies",
            label: "Movies",
            titles: movies,
            seeAllHref: "/movies",
          },
          {
            value: "series",
            label: "Series",
            titles: series,
            seeAllHref: "/series",
          },
        ],
        Boolean(user),
      )}
    />
  );
}

export async function UpcomingSection() {
  const [user, titles] = await Promise.all([getNavUser(), loaders.upcoming()]);

  return (
    <TitleRow
      heading="Upcoming"
      titles={titles}
      isSignedIn={Boolean(user)}
      seeAllHref="/movies"
    />
  );
}

/** Shows app/(main)/error.tsx when every section failed. Renders nothing. */
export async function HomeSectionsGuard() {
  await connection();
  const results = await Promise.all(
    Object.values(loaders).map((load) => load()),
  );

  if (results.every((titles) => titles.length === 0)) {
    throw new Error("No home sections could be loaded");
  }

  return null;
}
