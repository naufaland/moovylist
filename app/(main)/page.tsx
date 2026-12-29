import { Suspense } from "react";
import { getNavUser } from "@/modules/auth/data";
import { TitleRow } from "@/modules/titles/components/TitleRow";
import {
  getHeroTitles,
  getNowPlaying,
  getTopRatedMovies,
  getTopRatedSeries,
  getTrendingThisWeek,
} from "@/modules/titles/tmdb";
import { HomeHero } from "./_components/HomeHero";
import { TitleRowSkeleton } from "@/modules/titles/components/TitleRowSkeleton";
import { HomeHeroSkeleton } from "./_components/HomeHeroSkeleton";

async function HomeSections() {
  const [user, trending, nowPlaying, topMovies, topSeries] = await Promise.all([
    getNavUser(),
    getTrendingThisWeek(),
    getNowPlaying(),
    getTopRatedMovies(),
    getTopRatedSeries(),
  ]);
  const isSignedIn = Boolean(user);

  return (
    <>
      <TitleRow
        heading="Trending This Week"
        titles={trending}
        isSignedIn={isSignedIn}
      />
      <TitleRow
        heading="Now Playing"
        titles={nowPlaying}
        isSignedIn={isSignedIn}
        seeAllHref="/movies"
      />
      <TitleRow
        heading="Top Rated Movies"
        titles={topMovies}
        isSignedIn={isSignedIn}
        seeAllHref="/movies"
      />
      <TitleRow
        heading="Top Rated Series"
        titles={topSeries}
        isSignedIn={isSignedIn}
        seeAllHref="/series"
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
      <div className="mx-auto w-full max-w-7xl space-y-12 px-6 py-10 md:px-10">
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
