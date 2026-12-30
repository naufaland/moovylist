import { Suspense } from "react";
import { getNavUser } from "@/modules/auth/store/data";

import { HomeHero } from "./_components/HomeHero";
import { TitleRowSkeleton } from "@/modules/home/components/TitleRowSkeleton";
import { HomeHeroSkeleton } from "./_components/HomeHeroSkeleton";
import { TabbedTitleRow } from "@/modules/home/components/TabbedTitleRow";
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
    getTrendingThisWeek(),
    getTrendingMoviesThisWeek(),
    getTrendingSeriesThisWeek(),
    getNowPlaying(),
    getTopRatedMovies(),
    getTopRatedSeries(),
    getUpcoming(),
    getPopularMovies(),
    getPopularSeries(),
  ]);
  const isSignedIn = Boolean(user);

  const topAll = [...topMovies, ...topSeries].sort(
    (a, b) => (b.voteAverage ?? 0) - (a.voteAverage ?? 0),
  );

  return (
    <>
      <TabbedTitleRow
        heading="Trending This Week"
        tabs={[
          {
            value: "all",
            label: "All",
            content: (
              <TitleCarousel titles={trending} isSignedIn={isSignedIn} />
            ),
          },
          {
            value: "movies",
            label: "Movies",
            seeAllHref: "/movies",
            content: (
              <TitleCarousel titles={trendingMovies} isSignedIn={isSignedIn} />
            ),
          },
          {
            value: "series",
            label: "Series",
            seeAllHref: "/series",
            content: (
              <TitleCarousel titles={trendingSeries} isSignedIn={isSignedIn} />
            ),
          },
        ]}
      />

      <TabbedTitleRow
        heading="Popular"
        tabs={[
          {
            value: "movies",
            label: "Movies",
            seeAllHref: "/movies",
            content: (
              <TitleCarousel titles={popularMovies} isSignedIn={isSignedIn} />
            ),
          },
          {
            value: "series",
            label: "Series",
            seeAllHref: "/series",
            content: (
              <TitleCarousel titles={popularSeries} isSignedIn={isSignedIn} />
            ),
          },
        ]}
      />

      <TitleRow
        heading="Now Playing"
        titles={nowPlaying}
        isSignedIn={isSignedIn}
        seeAllHref="/movies"
      />

      <TabbedTitleRow
        heading="Top Rated"
        tabs={[
          {
            value: "all",
            label: "All",
            content: <TitleCarousel titles={topAll} isSignedIn={isSignedIn} />,
          },
          {
            value: "movies",
            label: "Movies",
            seeAllHref: "/movies",
            content: (
              <TitleCarousel titles={topMovies} isSignedIn={isSignedIn} />
            ),
          },
          {
            value: "series",
            label: "Series",
            seeAllHref: "/series",
            content: (
              <TitleCarousel titles={topSeries} isSignedIn={isSignedIn} />
            ),
          },
        ]}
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
  const titles = await getHeroTitles();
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
