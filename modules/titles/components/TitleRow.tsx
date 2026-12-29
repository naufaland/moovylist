import Link from "next/link";
import type { TitleSummary } from "@/modules/titles/types";
import { TitleCard } from "./TitleCard";

type TitleRowProps = {
  heading: string;
  titles: TitleSummary[];
  isSignedIn: boolean;
  seeAllHref?: string;
  limit?: number;
};

export function TitleRow({
  heading,
  titles,
  isSignedIn,
  seeAllHref,
  limit = 5,
}: TitleRowProps) {
  if (titles.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
        {seeAllHref ? (
          <Link
            href={seeAllHref}
            className="text-sm transition-colors hover:text-foreground text-link underline"
          >
            See all
          </Link>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {titles.slice(0, limit).map((t, i) => (
          <div
            key={`${t.mediaType}-${t.tmdbId}`}
            className={
              i >= 4
                ? "hidden lg:block"
                : i >= 3
                  ? "hidden md:block"
                  : i >= 2
                    ? "hidden sm:block"
                    : undefined
            }
          >
            <TitleCard title={t} isSignedIn={isSignedIn} />
          </div>
        ))}
      </div>
    </section>
  );
}
