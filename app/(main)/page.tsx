import { Suspense } from "react";
import { TitleRowSkeleton } from "@/modules/home/components/TitleRowSkeleton";
import { getHeroTitles } from "@/modules/home/data/hero";
import { safeLoad } from "@/utils/safe-load";
import { HomeHero } from "./_components/HomeHero";
import { HomeHeroSkeleton } from "./_components/HomeHeroSkeleton";
import {
  HomeSectionsGuard,
  NowPlayingSection,
  PopularSection,
  TopRatedSection,
  TrendingSection,
  UpcomingSection,
} from "./_components/HomeSections";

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

      {/* Each section has its own boundary, so a slow one never blocks the rest. */}
      <div className="mx-auto w-full space-y-12 px-6 py-10 md:px-10">
        <Suspense fallback={<TitleRowSkeleton />}>
          <TrendingSection />
        </Suspense>
        <Suspense fallback={<TitleRowSkeleton />}>
          <PopularSection />
        </Suspense>
        <Suspense fallback={<TitleRowSkeleton />}>
          <NowPlayingSection />
        </Suspense>
        <Suspense fallback={<TitleRowSkeleton />}>
          <TopRatedSection />
        </Suspense>
        <Suspense fallback={<TitleRowSkeleton />}>
          <UpcomingSection />
        </Suspense>
      </div>

      <Suspense fallback={null}>
        <HomeSectionsGuard />
      </Suspense>
    </>
  );
}
