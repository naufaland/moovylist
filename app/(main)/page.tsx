import { Suspense } from "react";
import { getNavUser } from "@/modules/auth/store/data";

import { HomeHero } from "./_components/HomeHero";
import { TitleRowSkeleton } from "@/modules/home/components/TitleRowSkeleton";
import { HomeHeroSkeleton } from "./_components/HomeHeroSkeleton";
import {
  TabbedTitleRow,
  type TitleTab,
} from "@/modules/home/components/TabbedTitleRow";
import { TitleCarousel } from "@/modules/home/components/TitleCarousel";
import { TitleRow } from "@/modules/home/components/TitleRow";
import { getTrendingThisWeek } from "@/modules/home/data/trending";
import { getHeroTitles } from "@/modules/home/data/hero";
import {
  getNowPlaying,
  getTopRatedMovies,
  getTrendingMoviesThisWeek,
  getUpcoming,
  getPopularMovies,
} from "@/modules/home/data/movies";
import {
  getTopRatedSeries,
  getTrendingSeriesThisWeek,
  getPopularSeries,
} from "@/modules/home/data/series";
import type { TitleSummary } from "@/modules/home/types";
import { safeLoad } from "@/utils/safe-load";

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

async function HomeSections() {
  const [
    user,
    trending,
    trendingMovies,
    trendingSeries,
    nowPlaying,
    topMovies,
    topSeries,
    upcoming,
    popularMovies,
    popularSeries,
  ] = await Promise.all([
    getNavUser(),
    safeLoad("trending", getTrendingThisWeek, []),
    safeLoad("trending movies", getTrendingMoviesThisWeek, []),
    safeLoad("trending series", getTrendingSeriesThisWeek, []),
    safeLoad("now playing", getNowPlaying, []),
    safeLoad("top rated movies", getTopRatedMovies, []),
    safeLoad("top rated series", getTopRatedSeries, []),
    safeLoad("upcoming", getUpcoming, []),
    safeLoad("popular movies", getPopularMovies, []),
    safeLoad("popular series", getPopularSeries, []),
  ]);

  const allFailed = [
    trending,
    trendingMovies,
    trendingSeries,
    nowPlaying,
    topMovies,
    topSeries,
    upcoming,
    popularMovies,
    popularSeries,
  ].every((titles) => titles.length === 0);

  // Nothing to show: let app/(main)/error.tsx render its "Try again" button.
  if (allFailed) throw new Error("No home sections could be loaded");

  const isSignedIn = Boolean(user);

  const topAll = [...topMovies, ...topSeries].sort(
    (a, b) => (b.voteAverage ?? 0) - (a.voteAverage ?? 0),
  );

  return (
    <>
      <TabbedTitleRow
        heading="Trending This Week"
        tabs={toTabs(
          [
            { value: "all", label: "All", titles: trending },
            {
              value: "movies",
              label: "Movies",
              titles: trendingMovies,
              seeAllHref: "/movies",
            },
            {
              value: "series",
              label: "Series",
              titles: trendingSeries,
              seeAllHref: "/series",
            },
          ],
          isSignedIn,
        )}
      />

      <TabbedTitleRow
        heading="Popular"
        tabs={toTabs(
          [
            {
              value: "movies",
              label: "Movies",
              titles: popularMovies,
              seeAllHref: "/movies",
            },
            {
              value: "series",
              label: "Series",
              titles: popularSeries,
              seeAllHref: "/series",
            },
          ],
          isSignedIn,
        )}
      />

      <TitleRow
        heading="Now Playing"
        titles={nowPlaying}
        isSignedIn={isSignedIn}
        seeAllHref="/movies"
      />

      <TabbedTitleRow
        heading="Top Rated"
        tabs={toTabs(
          [
            { value: "all", label: "All", titles: topAll },
            {
              value: "movies",
              label: "Movies",
              titles: topMovies,
              seeAllHref: "/movies",
            },
            {
              value: "series",
              label: "Series",
              titles: topSeries,
              seeAllHref: "/series",
            },
          ],
          isSignedIn,
        )}
      />

      <TitleRow
        heading="Upcoming"
        titles={upcoming}
        isSignedIn={isSignedIn}
        seeAllHref="/movies"
      />
    </>
  );
}

async function Hero() {
  const titles = await safeLoad("hero", getHeroTitles, []);
  // The navbar is fixed, so keep its height free when there is no hero.
  if (titles.length === 0) return <div aria-hidden className="h-20" />;
  return <HomeHero titles={titles} />;
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HomeHeroSkeleton />}>
        <Hero />
      </Suspense>
      <div className="mx-auto w-full space-y-12 px-6 py-10 md:px-10">
        <Suspense
          fallback={
            <>
              <TitleRowSkeleton />
              <TitleRowSkeleton />
              <TitleRowSkeleton />
            </>
          }
        >
          <HomeSections />
        </Suspense>
      </div>
    </>
  );
}
